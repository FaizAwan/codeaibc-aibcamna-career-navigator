import {useEffect, useRef} from 'react';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RiasecScores} from '../types';

interface SkillAvatar3DProps {
  scores: RiasecScores;
  level: number;
}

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

export function SkillAvatar3D({scores, level}: SkillAvatar3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const scoresRef = useRef(scores);
  const levelRef = useRef(level);

  useEffect(() => {
    scoresRef.current = scores;
  }, [scores]);

  useEffect(() => {
    levelRef.current = level;
  }, [level]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = Math.max(container.clientWidth, 180);
    const height = Math.max(container.clientHeight, 180);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0F172A');

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 50);
    camera.position.set(0, 1.5, 4.1);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    container.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    const hemi = new THREE.HemisphereLight('#E0F2FE', '#0F172A', 0.8);
    scene.add(hemi);
    const key = new THREE.DirectionalLight('#FFFFFF', 1.8);
    key.position.set(3, 5, 4);
    scene.add(key);

    // Composite 3D Radar Crystal + Level Rings
    const avatarGroup = new THREE.Group();
    scene.add(avatarGroup);

    // Hexagonal Radar Prism (custom BufferGeometry updated smoothly from RIASEC scores)
    const radarGeo = new THREE.BufferGeometry();
    const numAxes = 6;
    // 6 perimeter vertices + top apex + bottom apex = 8 vertices
    const positions = new Float32Array(12 * 3 * 3); // 12 triangles (6 top, 6 bottom)
    radarGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const radarMat = new THREE.MeshPhysicalMaterial({
      color: '#10B981',
      emissive: '#047857',
      emissiveIntensity: 0.35,
      roughness: 0.18,
      metalness: 0.25,
      clearcoat: 1.0,
      flatShading: true,
    });
    const radarMesh = new THREE.Mesh(radarGeo, radarMat);
    avatarGroup.add(radarMesh);

    const wireMat = new THREE.MeshBasicMaterial({
      color: '#6EE7B7',
      wireframe: true,
      transparent: true,
      opacity: 0.4,
    });
    const wireMesh = new THREE.Mesh(radarGeo, wireMat);
    wireMesh.scale.setScalar(1.02);
    avatarGroup.add(wireMesh);

    // Base hexagon reference grid
    const baseRingGeo = new THREE.RingGeometry(1.08, 1.11, 6);
    baseRingGeo.rotateX(-Math.PI / 2);
    const baseRingMat = new THREE.MeshBasicMaterial({
      color: '#334155',
      side: THREE.DoubleSide,
    });
    const baseRing = new THREE.Mesh(baseRingGeo, baseRingMat);
    avatarGroup.add(baseRing);

    // Unlockable Level Orbital Rings
    const ringGeo1 = new THREE.TorusGeometry(1.32, 0.022, 12, 48);
    const ringGeo2 = new THREE.TorusGeometry(1.48, 0.02, 12, 48);
    const ringGeo3 = new THREE.TorusGeometry(1.64, 0.018, 12, 48);
    const ringMatGold = new THREE.MeshStandardMaterial({
      color: '#F59E0B',
      roughness: 0.2,
      metalness: 0.9,
    });
    const ringMatCyan = new THREE.MeshStandardMaterial({
      color: '#38BDF8',
      roughness: 0.22,
      metalness: 0.85,
    });

    const lvlRing1 = new THREE.Mesh(ringGeo1, ringMatCyan);
    lvlRing1.rotation.x = Math.PI / 3;
    const lvlRing2 = new THREE.Mesh(ringGeo2, ringMatGold);
    lvlRing2.rotation.y = Math.PI / 3;
    const lvlRing3 = new THREE.Mesh(ringGeo3, ringMatGold);
    lvlRing3.rotation.x = -Math.PI / 4;
    avatarGroup.add(lvlRing1, lvlRing2, lvlRing3);

    const currentRadii = [0.6, 0.8, 0.6, 0.6, 0.7, 0.6];

    function rebuildRadarVertices() {
      const s = scoresRef.current;
      const targets = [s.R, s.I, s.A, s.S, s.E, s.C].map((v) => 0.38 + (v / 100) * 0.78);
      for (let i = 0; i < numAxes; i++) {
        currentRadii[i] = THREE.MathUtils.lerp(currentRadii[i], targets[i], 0.12);
      }

      const attr = radarGeo.attributes.position as THREE.BufferAttribute;
      const arr = attr.array as Float32Array;
      let ptr = 0;
      const apexTop = [0, 0.72, 0];
      const apexBot = [0, -0.72, 0];

      for (let i = 0; i < numAxes; i++) {
        const next = (i + 1) % numAxes;
        const a1 = (i / numAxes) * Math.PI * 2;
        const a2 = (next / numAxes) * Math.PI * 2;
        const x1 = Math.cos(a1) * currentRadii[i];
        const z1 = Math.sin(a1) * currentRadii[i];
        const x2 = Math.cos(a2) * currentRadii[next];
        const z2 = Math.sin(a2) * currentRadii[next];

        // Top face
        arr[ptr++] = apexTop[0]; arr[ptr++] = apexTop[1]; arr[ptr++] = apexTop[2];
        arr[ptr++] = x2; arr[ptr++] = 0; arr[ptr++] = z2;
        arr[ptr++] = x1; arr[ptr++] = 0; arr[ptr++] = z1;

        // Bottom face
        arr[ptr++] = apexBot[0]; arr[ptr++] = apexBot[1]; arr[ptr++] = apexBot[2];
        arr[ptr++] = x1; arr[ptr++] = 0; arr[ptr++] = z1;
        arr[ptr++] = x2; arr[ptr++] = 0; arr[ptr++] = z2;
      }

      attr.needsUpdate = true;
      radarGeo.computeVertexNormals();
    }

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 180);
      const h = Math.max(container.clientHeight, 180);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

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

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.08);
      rebuildRadarVertices();

      avatarGroup.rotation.y += delta * 0.42;
      const lvl = levelRef.current;
      lvlRing1.visible = lvl >= 1;
      lvlRing2.visible = lvl >= 2;
      lvlRing3.visible = lvl >= 3;
      lvlRing1.rotation.z += delta * 0.6;
      lvlRing2.rotation.x += delta * 0.5;
      lvlRing3.rotation.y -= delta * 0.7;

      renderer.render(scene, camera);
      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      ro.disconnect();
      envTex.dispose();
      radarGeo.dispose();
      baseRingGeo.dispose();
      ringGeo1.dispose();
      ringGeo2.dispose();
      ringGeo3.dispose();
      radarMat.dispose();
      wireMat.dispose();
      baseRingMat.dispose();
      ringMatGold.dispose();
      ringMatCyan.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full rounded-lg overflow-hidden bg-[#0F172A]" />;
}
