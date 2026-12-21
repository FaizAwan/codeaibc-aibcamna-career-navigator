import {useEffect, useRef, useState} from 'react';
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {ChevronDown, ChevronUp, RotateCcw, Layers, ArrowRight} from 'lucide-react';
import {CAREER_DOMAINS, CAREER_PROFILES} from '../data/careerData';
import {UiStrings} from '../i18n/translations';
import {CareerDomain, CareerProfile} from '../types';

interface CareerGalaxy3DProps {
  ui: UiStrings;
  selectedCareerId: string;
  onSelectCareer: (careerId: string) => void;
  onNavigateModule: (tab: 'salary' | 'internships' | 'compare' | 'merit' | 'counselor') => void;
}

interface ProjectedLabel {
  id: string;
  label: string;
  sub: string;
  x: number;
  y: number;
  visible: boolean;
  isBranch: boolean;
  isActive: boolean;
  color: string;
}

const _vec3 = new THREE.Vector3();
const _projVec = new THREE.Vector3();
const _targetCamPos = new THREE.Vector3();
const _targetLookAt = new THREE.Vector3();
const _dummyObj = new THREE.Object3D();

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function CareerGalaxy3D({
  ui,
  selectedCareerId,
  onSelectCareer,
  onNavigateModule,
}: CareerGalaxy3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activeDomainId, setActiveDomainId] = useState<string>('cs');
  const [expandAll, setExpandAll] = useState<boolean>(false);
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(false);
  const [contextLost, setContextLost] = useState<boolean>(false);
  const [labels, setLabels] = useState<ProjectedLabel[]>([]);
  const [resetNonce, setResetNonce] = useState<number>(0);

  const activeDomainRef = useRef<string>(activeDomainId);
  const expandAllRef = useRef<boolean>(expandAll);
  const selectedCareerRef = useRef<string>(selectedCareerId);
  const onSelectCareerRef = useRef(onSelectCareer);
  const camTransitionRef = useRef<{active: boolean; pos: THREE.Vector3; look: THREE.Vector3}>({
    active: false,
    pos: new THREE.Vector3(0, 4.2, 9.2),
    look: new THREE.Vector3(0, 0.2, 0),
  });

  useEffect(() => {
    activeDomainRef.current = activeDomainId;
  }, [activeDomainId]);

  useEffect(() => {
    expandAllRef.current = expandAll;
  }, [expandAll]);

  useEffect(() => {
    selectedCareerRef.current = selectedCareerId;
  }, [selectedCareerId]);

  useEffect(() => {
    onSelectCareerRef.current = onSelectCareer;
  }, [onSelectCareer]);

  // Focus camera smoothly whenever active domain or resetNonce changes
  useEffect(() => {
    const domain = CAREER_DOMAINS.find((d) => d.id === activeDomainId);
    if (expandAll || !domain) {
      camTransitionRef.current = {
        active: true,
        pos: new THREE.Vector3(0, 5.2, 10.6),
        look: new THREE.Vector3(0, 0.2, 0),
      };
    } else {
      const [dx, dy, dz] = domain.position;
      const dir = new THREE.Vector3(dx, 0, dz).normalize();
      if (dir.lengthSq() < 0.01) dir.set(0, 0, 1);
      camTransitionRef.current = {
        active: true,
        pos: new THREE.Vector3(dx + dir.x * 4.5 + 1.4, dy + 2.4, dz + dir.z * 4.5 + 2.2),
        look: new THREE.Vector3(dx * 0.85, dy, dz * 0.85),
      };
    }
  }, [activeDomainId, expandAll, resetNonce]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 320);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#090E1A');
    scene.fog = new THREE.FogExp2('#090E1A', 0.042);

    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 120);
    camera.position.set(0, 4.4, 9.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => {
      setContextLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 4;
    controls.maxDistance = 17;
    controls.maxPolarAngle = Math.PI * 0.65;
    controls.minPolarAngle = Math.PI * 0.12;
    controls.addEventListener('start', () => {
      camTransitionRef.current.active = false;
    });

    // 3-point + hemisphere studio rig
    const hemiLight = new THREE.HemisphereLight('#93C5FD', '#0F172A', 0.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#FFF7ED', 2.1);
    keyLight.position.set(6, 10, 7);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#38BDF8', 1.2);
    rimLight.position.set(-7, 4, -8);
    scene.add(rimLight);

    // Orbital reference rings on ground plane
    const gridGroup = new THREE.Group();
    gridGroup.position.y = -1.6;
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#1E293B',
      transparent: true,
      opacity: 0.65,
      side: THREE.DoubleSide,
    });
    const ringRadii = [2.2, 4.2, 6.4];
    const disposableGeos: THREE.BufferGeometry[] = [];
    const disposableMats: THREE.Material[] = [ringMat];

    ringRadii.forEach((r) => {
      const rg = new THREE.RingGeometry(r - 0.018, r + 0.018, 96);
      rg.rotateX(-Math.PI / 2);
      disposableGeos.push(rg);
      gridGroup.add(new THREE.Mesh(rg, ringMat));
    });
    scene.add(gridGroup);

    // Instanced starfield
    const starCount = 320;
    const starGeo = new THREE.OctahedronGeometry(0.035, 0);
    const starMat = new THREE.MeshBasicMaterial({color: '#94A3B8', transparent: true, opacity: 0.7});
    disposableGeos.push(starGeo);
    disposableMats.push(starMat);
    const starField = new THREE.InstancedMesh(starGeo, starMat, starCount);
    for (let i = 0; i < starCount; i++) {
      const radius = 8 + (i % 13) * 1.1;
      const theta = i * 2.39996;
      const phi = ((i * 7) % 100) / 100 * Math.PI - Math.PI / 2;
      _dummyObj.position.set(
        Math.cos(theta) * Math.cos(phi) * radius,
        Math.sin(phi) * radius * 0.55 + 1.0,
        Math.sin(theta) * Math.cos(phi) * radius,
      );
      const s = 0.5 + (i % 5) * 0.25;
      _dummyObj.scale.setScalar(s);
      _dummyObj.updateMatrix();
      starField.setMatrixAt(i, _dummyObj.matrix);
    }
    starField.instanceMatrix.needsUpdate = true;
    starField.computeBoundingSphere();
    scene.add(starField);

    // Central Navigator Beacon (composite 5-part THREE.Group)
    const hubGroup = new THREE.Group();
    const hubCoreGeo = new THREE.IcosahedronGeometry(0.46, 0);
    const hubCoreMat = new THREE.MeshPhysicalMaterial({
      color: '#10B981',
      emissive: '#047857',
      emissiveIntensity: 0.45,
      roughness: 0.15,
      metalness: 0.25,
      clearcoat: 1.0,
    });
    const hubRingGeo1 = new THREE.TorusGeometry(0.74, 0.025, 16, 64);
    const hubRingGeo2 = new THREE.TorusGeometry(0.92, 0.018, 16, 64);
    const hubMetalMat = new THREE.MeshStandardMaterial({
      color: '#CBD5E1',
      roughness: 0.22,
      metalness: 0.88,
    });
    const hubPedestalGeo = new THREE.CylinderGeometry(0.32, 0.48, 0.22, 24);
    const hubPedestalMat = new THREE.MeshStandardMaterial({
      color: '#1E293B',
      roughness: 0.65,
      metalness: 0.4,
    });
    disposableGeos.push(hubCoreGeo, hubRingGeo1, hubRingGeo2, hubPedestalGeo);
    disposableMats.push(hubCoreMat, hubMetalMat, hubPedestalMat);

    const hubCore = new THREE.Mesh(hubCoreGeo, hubCoreMat);
    const hubRing1 = new THREE.Mesh(hubRingGeo1, hubMetalMat);
    hubRing1.rotation.x = Math.PI / 3;
    const hubRing2 = new THREE.Mesh(hubRingGeo2, hubMetalMat);
    hubRing2.rotation.y = Math.PI / 4;
    const hubPedestal = new THREE.Mesh(hubPedestalGeo, hubPedestalMat);
    hubPedestal.position.y = -0.82;
    hubGroup.add(hubCore, hubRing1, hubRing2, hubPedestal);
    scene.add(hubGroup);

    // Clickable meshes for raycasting
    const clickableMeshes: THREE.Object3D[] = [];

    interface BranchNodeRecord {
      career: CareerProfile;
      domain: CareerDomain;
      group: THREE.Group;
      coreMesh: THREE.Mesh;
      haloMesh: THREE.Mesh;
      filamentMesh: THREE.Mesh;
      targetOffset: THREE.Vector3;
      currentScale: number;
    }

    interface DomainNodeRecord {
      domain: CareerDomain;
      group: THREE.Group;
      coreMesh: THREE.Mesh;
      orbitalRing: THREE.Mesh;
      moonMesh: THREE.Mesh;
      branches: BranchNodeRecord[];
    }

    const domainRecords: DomainNodeRecord[] = [];
    const branchNodeGeo = new THREE.OctahedronGeometry(0.24, 0);
    const branchHaloGeo = new THREE.TorusGeometry(0.34, 0.018, 12, 40);
    const domainCoreGeo = new THREE.IcosahedronGeometry(0.42, 1);
    const domainRingGeo = new THREE.TorusGeometry(0.68, 0.025, 16, 48);
    const domainMoonGeo = new THREE.SphereGeometry(0.085, 16, 16);
    const domainStemGeo = new THREE.CylinderGeometry(0.02, 0.02, 1.0, 12);
    disposableGeos.push(
      branchNodeGeo,
      branchHaloGeo,
      domainCoreGeo,
      domainRingGeo,
      domainMoonGeo,
      domainStemGeo,
    );

    CAREER_DOMAINS.forEach((domain) => {
      const domainGroup = new THREE.Group();
      domainGroup.position.set(...domain.position);

      // Curved filament from central hub to domain node
      const hubConnectCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(domain.position[0] * 0.5, domain.position[1] * 0.5 + 0.35, domain.position[2] * 0.5),
        new THREE.Vector3(...domain.position),
      ]);
      const hubTubeGeo = new THREE.TubeGeometry(hubConnectCurve, 28, 0.016, 8, false);
      const hubTubeMat = new THREE.MeshBasicMaterial({
        color: domain.colorHex,
        transparent: true,
        opacity: 0.38,
      });
      disposableGeos.push(hubTubeGeo);
      disposableMats.push(hubTubeMat);
      scene.add(new THREE.Mesh(hubTubeGeo, hubTubeMat));

      const coreMat = new THREE.MeshPhysicalMaterial({
        color: domain.colorHex,
        emissive: domain.emissiveHex,
        emissiveIntensity: 0.35,
        roughness: 0.2,
        metalness: 0.35,
        clearcoat: 0.9,
      });
      const ringMatLocal = new THREE.MeshStandardMaterial({
        color: '#E2E8F0',
        roughness: 0.25,
        metalness: 0.85,
      });
      const stemMat = new THREE.MeshStandardMaterial({
        color: '#334155',
        roughness: 0.65,
        metalness: 0.35,
      });
      disposableMats.push(coreMat, ringMatLocal, stemMat);

      const coreMesh = new THREE.Mesh(domainCoreGeo, coreMat);
      coreMesh.userData = {kind: 'domain', domainId: domain.id};
      coreMesh.layers.set(1);
      clickableMeshes.push(coreMesh);

      const orbitalRing = new THREE.Mesh(domainRingGeo, ringMatLocal);
      orbitalRing.rotation.x = Math.PI * 0.36;

      const moonMesh = new THREE.Mesh(domainMoonGeo, coreMat);
      moonMesh.position.set(0.68, 0, 0);
      orbitalRing.add(moonMesh);

      const stemHeight = Math.max(0.4, domain.position[1] + 1.6);
      const stemMesh = new THREE.Mesh(domainStemGeo, stemMat);
      stemMesh.scale.y = stemHeight;
      stemMesh.position.y = -stemHeight / 2 - 0.35;

      domainGroup.add(coreMesh, orbitalRing, stemMesh);
      scene.add(domainGroup);

      // Sub-branches for this domain
      const domainCareers = CAREER_PROFILES.filter((c) => c.domainId === domain.id);
      const branches: BranchNodeRecord[] = domainCareers.map((career, idx) => {
        const angle = (idx / Math.max(1, domainCareers.length)) * Math.PI * 2 + 0.45;
        const radius = 1.65;
        const offset = new THREE.Vector3(
          Math.cos(angle) * radius,
          0.55 + (idx % 2 === 0 ? 0.35 : -0.25),
          Math.sin(angle) * radius,
        );

        const branchGroup = new THREE.Group();
        const bCoreMat = new THREE.MeshPhysicalMaterial({
          color: domain.colorHex,
          emissive: domain.emissiveHex,
          emissiveIntensity: 0.25,
          roughness: 0.18,
          metalness: 0.3,
          clearcoat: 1.0,
        });
        const bHaloMat = new THREE.MeshStandardMaterial({
          color: '#F8FAFC',
          roughness: 0.2,
          metalness: 0.85,
        });
        disposableMats.push(bCoreMat, bHaloMat);

        const bCore = new THREE.Mesh(branchNodeGeo, bCoreMat);
        bCore.userData = {kind: 'career', careerId: career.id, domainId: domain.id};
        bCore.layers.set(1);
        clickableMeshes.push(bCore);

        const bHalo = new THREE.Mesh(branchHaloGeo, bHaloMat);
        bHalo.rotation.x = Math.PI / 2.4;

        branchGroup.add(bCore, bHalo);
        branchGroup.scale.setScalar(0.001);
        domainGroup.add(branchGroup);

        const branchCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(0, 0, 0),
          new THREE.Vector3(offset.x * 0.5, offset.y * 0.6 + 0.25, offset.z * 0.5),
          offset.clone(),
        ]);
        const filGeo = new THREE.TubeGeometry(branchCurve, 18, 0.014, 6, false);
        const filMat = new THREE.MeshBasicMaterial({
          color: domain.colorHex,
          transparent: true,
          opacity: 0.65,
        });
        disposableGeos.push(filGeo);
        disposableMats.push(filMat);
        const filamentMesh = new THREE.Mesh(filGeo, filMat);
        filamentMesh.scale.setScalar(0.001);
        domainGroup.add(filamentMesh);

        return {
          career,
          domain,
          group: branchGroup,
          coreMesh: bCore,
          haloMesh: bHalo,
          filamentMesh,
          targetOffset: offset,
          currentScale: 0.001,
        };
      });

      domainRecords.push({
        domain,
        group: domainGroup,
        coreMesh,
        orbitalRing,
        moonMesh,
        branches,
      });
    });

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycaster on dedicated layer 1
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    const pointer = new THREE.Vector2();
    let pointerDownPos = {x: 0, y: 0};

    const onPointerDown = (e: PointerEvent) => {
      pointerDownPos = {x: e.clientX, y: e.clientY};
    };

    const onPointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (dist > 6) return; // Ignore drags
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        const hitData = hits[0].object.userData;
        if (hitData.kind === 'domain') {
          setExpandAll(false);
          setActiveDomainId(hitData.domainId);
          const firstCareer = CAREER_PROFILES.find((c) => c.domainId === hitData.domainId);
          if (firstCareer) onSelectCareerRef.current(firstCareer.id);
        } else if (hitData.kind === 'career') {
          setActiveDomainId(hitData.domainId);
          onSelectCareerRef.current(hitData.careerId);
        }
      }
    };

    let lastMoveTime = 0;
    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastMoveTime < 60) return;
      lastMoveTime = now;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointermove', onPointerMove);

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 320);
      const h = Math.max(container.clientHeight, 320);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();
    let labelTimer = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function updateProjectedLabels() {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      const nextLabels: ProjectedLabel[] = [];

      domainRecords.forEach((rec) => {
        const isExpanded = expandAllRef.current || activeDomainRef.current === rec.domain.id;
        rec.group.getWorldPosition(_vec3);
        _vec3.y += 0.72;
        _projVec.copy(_vec3).project(camera);
        const inFront = _projVec.z < 1 && _projVec.z > -1;
        const sx = ((_projVec.x + 1) / 2) * w;
        const sy = ((-_projVec.y + 1) / 2) * h;

        nextLabels.push({
          id: `dom-${rec.domain.id}`,
          label: rec.domain.shortName,
          sub: rec.domain.romanUrduSub,
          x: sx,
          y: sy,
          visible: inFront && sx > 30 && sx < w - 30 && sy > 20 && sy < h - 75,
          isBranch: false,
          isActive: activeDomainRef.current === rec.domain.id,
          color: rec.domain.colorHex,
        });

        if (isExpanded) {
          rec.branches.forEach((br) => {
            if (br.currentScale < 0.45) return;
            br.group.getWorldPosition(_vec3);
            _vec3.y += 0.42;
            _projVec.copy(_vec3).project(camera);
            const brFront = _projVec.z < 1 && _projVec.z > -1;
            const bx = ((_projVec.x + 1) / 2) * w;
            const by = ((-_projVec.y + 1) / 2) * h;
            nextLabels.push({
              id: `br-${br.career.id}`,
              label: br.career.title,
              sub: br.career.salaryPkStart,
              x: bx,
              y: by,
              visible: brFront && bx > 40 && bx < w - 40 && by > 24 && by < h - 80,
              isBranch: true,
              isActive: selectedCareerRef.current === br.career.id,
              color: rec.domain.colorHex,
            });
          });
        }
      });

      setLabels(nextLabels);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.08);
      const elapsed = clock.elapsedTime;

      // Animate central hub gyroscope
      hubCore.rotation.y += delta * 0.45;
      hubRing1.rotation.z += delta * 0.55;
      hubRing2.rotation.x += delta * 0.38;

      // Smoothly transition camera if active
      if (camTransitionRef.current.active) {
        _targetCamPos.copy(camTransitionRef.current.pos);
        _targetLookAt.copy(camTransitionRef.current.look);
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetCamPos.x, 4.2, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetCamPos.y, 4.2, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetCamPos.z, 4.2, delta);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetLookAt.x, 4.8, delta);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetLookAt.y, 4.8, delta);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetLookAt.z, 4.8, delta);

        if (camera.position.distanceTo(_targetCamPos) < 0.08) {
          camTransitionRef.current.active = false;
        }
      }

      // Animate domains & spring-expand sub-branches
      domainRecords.forEach((rec, i) => {
        const isActiveDomain = activeDomainRef.current === rec.domain.id;
        const shouldExpand = expandAllRef.current || isActiveDomain;

        rec.coreMesh.rotation.y += delta * 0.35;
        rec.orbitalRing.rotation.z += delta * (isActiveDomain ? 0.9 : 0.32);
        rec.group.position.y = rec.domain.position[1] + Math.sin(elapsed * 1.1 + i) * 0.08;

        const targetDomainScale = isActiveDomain ? 1.18 : 0.95;
        const nextDomScale = THREE.MathUtils.damp(rec.coreMesh.scale.x, targetDomainScale, 6, delta);
        rec.coreMesh.scale.setScalar(nextDomScale);

        rec.branches.forEach((br, bIdx) => {
          const targetS = shouldExpand ? 1.0 : 0.001;
          br.currentScale = THREE.MathUtils.damp(br.currentScale, targetS, 6.5, delta);
          const isSelectedBranch = selectedCareerRef.current === br.career.id;

          br.group.position.set(
            br.targetOffset.x * br.currentScale,
            br.targetOffset.y * br.currentScale + Math.sin(elapsed * 1.4 + bIdx) * 0.04 * br.currentScale,
            br.targetOffset.z * br.currentScale,
          );
          const branchVisualScale = br.currentScale * (isSelectedBranch ? 1.28 : 1.0);
          br.group.scale.setScalar(Math.max(0.001, branchVisualScale));
          br.filamentMesh.scale.setScalar(Math.max(0.001, br.currentScale));
          br.group.visible = br.currentScale > 0.03;
          br.filamentMesh.visible = br.currentScale > 0.03;

          br.coreMesh.rotation.y += delta * 0.65;
          br.haloMesh.rotation.z -= delta * 0.85;
          const bMat = br.coreMesh.material as THREE.MeshPhysicalMaterial;
          bMat.emissiveIntensity = isSelectedBranch ? 0.95 : 0.28;
        });
      });

      controls.update();
      renderer.render(scene, camera);

      labelTimer += delta;
      if (labelTimer >= 0.05) {
        labelTimer = 0;
        updateProjectedLabels();
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      controls.dispose();
      envTexture.dispose();
      disposableGeos.forEach((g) => g.dispose());
      disposableMats.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const selectedCareer =
    CAREER_PROFILES.find((c) => c.id === selectedCareerId) ?? CAREER_PROFILES[0];
  const selectedDomain =
    CAREER_DOMAINS.find((d) => d.id === selectedCareer.domainId) ?? CAREER_DOMAINS[0];

  const handleDomainButtonClick = (domainId: string) => {
    setExpandAll(false);
    setActiveDomainId(domainId);
    const first = CAREER_PROFILES.find((c) => c.domainId === domainId);
    if (first) onSelectCareer(first.id);
  };

  return (
    <div className="space-y-6">
      {/* Full-width unobstructed 3D Galaxy Viewport (keep dir="ltr" for WebGL coordinates) */}
      <div
        dir="ltr"
        className="relative w-full h-[520px] md:h-[580px] rounded-xl overflow-hidden border border-slate-800 bg-[#090E1A]"
      >
        {/* Isolated Three.js Canvas Mount */}
        <div ref={mountRef} className="w-full h-full" />

        {/* Fallback overlay if WebGL context lost */}
        {contextLost && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#090E1A] text-slate-200 p-6 text-center">
            <div>
              <p className="font-display text-lg font-semibold">3D Viewport Paused</p>
              <p className="text-sm text-slate-400 mt-1">
                WebGL context was interrupted. Select any career node below to inspect paths.
              </p>
            </div>
          </div>
        )}

        {/* Minimal Top-Left Scene Title (never blocks center) */}
        <div className="pointer-events-none absolute top-4 left-4 z-10">
          <p className="text-xs font-mono text-emerald-400">{ui.galaxy.kicker}</p>
          <h2 className="text-base md:text-lg font-display font-semibold text-white">
            {ui.galaxy.headline}
          </h2>
        </div>

        {/* Projected Interactive Node Labels */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden z-10">
          {labels.map(
            (lbl) =>
              lbl.visible && (
                <button
                  key={lbl.id}
                  type="button"
                  onClick={() => {
                    if (lbl.isBranch) {
                      const careerId = lbl.id.replace('br-', '');
                      const c = CAREER_PROFILES.find((x) => x.id === careerId);
                      if (c) {
                        setActiveDomainId(c.domainId);
                        onSelectCareer(c.id);
                      }
                    } else {
                      handleDomainButtonClick(lbl.id.replace('dom-', ''));
                    }
                  }}
                  style={{
                    transform: `translate(${lbl.x}px, ${lbl.y}px) translate(-50%, -100%)`,
                  }}
                  className={`pointer-events-auto absolute top-0 left-0 px-2.5 py-1 rounded-md text-left transition-colors whitespace-nowrap ${
                    lbl.isBranch
                      ? lbl.isActive
                        ? 'bg-emerald-600 text-white border border-emerald-300'
                        : 'bg-slate-900/90 text-slate-100 border border-slate-700 hover:border-slate-500'
                      : lbl.isActive
                        ? 'bg-slate-950/95 text-white border border-emerald-400'
                        : 'bg-slate-950/85 text-slate-200 border border-slate-700/80 hover:border-slate-500'
                  }`}
                >
                  <span className="block text-xs font-semibold leading-tight">{lbl.label}</span>
                  {lbl.isBranch && (
                    <span className="block text-[10px] font-mono text-slate-300 leading-tight mt-0.5">
                      {lbl.sub}
                    </span>
                  )}
                </button>
              ),
          )}
        </div>

        {/* Collapsible Bottom Control Dock (no backdrop-blur over WebGL!) */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center max-w-[94vw]">
          <button
            type="button"
            onClick={() => setDockCollapsed((v) => !v)}
            className="mb-1.5 px-3 py-1 rounded-t-md bg-slate-900/95 border border-slate-700 text-[11px] font-medium text-slate-200 hover:text-white flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            {dockCollapsed ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            <span>{dockCollapsed ? ui.galaxy.showControls : ui.galaxy.hideControls}</span>
          </button>

          {!dockCollapsed && (
            <div className="bg-slate-950/95 border border-slate-800 rounded-lg p-1.5 flex items-center gap-1.5 overflow-x-auto max-w-full">
              {CAREER_DOMAINS.map((d) => {
                const active = !expandAll && activeDomainId === d.id;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => handleDomainButtonClick(d.id)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-emerald-600 text-white'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    {d.shortName}
                  </button>
                );
              })}

              <div className="h-4 w-px bg-slate-800 mx-0.5 shrink-0" />

              <button
                type="button"
                onClick={() => setExpandAll((v) => !v)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                  expandAll
                    ? 'bg-slate-800 text-emerald-300 border border-emerald-500/40'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>{expandAll ? ui.galaxy.singleFocus : ui.galaxy.expandAll}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setExpandAll(false);
                  setResetNonce((n) => n + 1);
                }}
                className="px-2.5 py-1.5 rounded-md text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white flex items-center gap-1 whitespace-nowrap shrink-0"
                title={ui.galaxy.reset}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{ui.galaxy.reset}</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Selected Career Node Breakdown Panel (Clean below-stage architectural strip) */}
      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-medium text-emerald-700">{selectedDomain.name}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedCareer.degreeName}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {selectedCareer.durationYears} {ui.galaxy.years}
              </span>
            </div>
            <h3 className="text-2xl font-display font-semibold text-slate-900">
              {selectedCareer.title}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">{selectedCareer.summary}</p>
            <p className="text-xs text-slate-500">
              {ui.galaxy.topUnis}: {selectedCareer.topPakistaniUnis.join(' · ')}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 lg:min-w-[440px] border-t lg:border-t-0 lg:border-l border-slate-200 pt-4 lg:pt-0 lg:pl-6">
            <div>
              <p className="text-xs text-slate-500">{ui.galaxy.pkStarting}</p>
              <p className="text-sm font-mono font-semibold text-slate-900 tabular-nums mt-1">
                {selectedCareer.salaryPkStart}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">{ui.galaxy.abroadStart}</p>
              <p className="text-sm font-mono font-semibold text-slate-900 tabular-nums mt-1">
                {selectedCareer.salaryAbroadStart}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">{ui.galaxy.aiSafety}</p>
              <p className="text-sm font-mono font-semibold text-emerald-700 tabular-nums mt-1">
                {selectedCareer.aiSafetyScore}/100
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">{ui.galaxy.publicCost}</p>
              <p className="text-sm font-mono font-semibold text-slate-900 tabular-nums mt-1">
                {selectedCareer.costPublicPKR}
              </p>
            </div>
          </div>
        </div>

        {/* Quick Career Switcher + Actions */}
        <div className="mt-6 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {CAREER_PROFILES.filter((c) => c.domainId === selectedDomain.id).map((branch) => (
              <button
                key={branch.id}
                type="button"
                onClick={() => onSelectCareer(branch.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  branch.id === selectedCareer.id
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {branch.title}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onNavigateModule('merit')}
              className="px-4 py-2 rounded-lg text-xs font-medium border border-slate-300 text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              {ui.galaxy.checkMerit}
            </button>
            <button
              type="button"
              onClick={() => onNavigateModule('salary')}
              className="px-4 py-2 rounded-lg text-xs font-medium border border-slate-300 text-slate-900 hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              {ui.nav.salary}
            </button>
            <button
              type="button"
              onClick={() => onNavigateModule('internships')}
              className="px-4 py-2 rounded-lg text-xs font-medium border border-slate-300 text-slate-900 hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              {ui.nav.internships}
            </button>
            <button
              type="button"
              onClick={() => onNavigateModule('compare')}
              className="px-4 py-2 rounded-lg text-xs font-medium bg-emerald-700 text-white hover:bg-emerald-800 flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <span>{ui.galaxy.compareRoadmap}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
