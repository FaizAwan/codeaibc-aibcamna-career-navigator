import {useMemo, useState} from 'react';
import {ArrowRight, Check, Plus, Sparkles, TrendingUp} from 'lucide-react';
import {CAREER_PROFILES} from '../data/careerData';
import {
  CAREER_SALARY_MODELS,
  computeSalaryTrajectory,
  formatSalaryValue,
} from '../data/salaryForecastData';
import {UiStrings} from '../i18n/translations';
import {DegreeTier, MilestoneItem, SalaryMarket, StudentProfileState} from '../types';

interface SalaryPredictorProps {
  ui: UiStrings;
  profile: StudentProfileState;
  onSelectCareer: (careerId: string) => void;
  onAddMilestone: (item: Omit<MilestoneItem, 'id' | 'completed'>) => void;
  onNavigateCompare: () => void;
  onNavigateInternships?: () => void;
}

interface AiSalaryForecastResult {
  headlineForecast: string;
  growthCatalysts: Array<{
    skillOrCert: string;
    salaryImpact: string;
    whyItPays: string;
  }>;
  emergingOpportunities: Array<{
    nicheTitle: string;
    demandTrend: string;
    entryPath: string;
  }>;
  riskAndMitigation: string;
  milestoneTitle: string;
  milestoneTimeframe: string;
}

export function SalaryPredictor({
  ui,
  profile,
  onSelectCareer,
  onAddMilestone,
  onNavigateCompare,
  onNavigateInternships,
}: SalaryPredictorProps) {
  const [careerId, setCareerId] = useState<string>(profile.targetCareerId || 'software-eng');
  const [compareCareerId, setCompareCareerId] = useState<string>('mbbs-clinical');
  const [experienceYears, setExperienceYears] = useState<number>(3);
  const [market, setMarket] = useState<SalaryMarket>('pk_local');
  const [degreeTier, setDegreeTier] = useState<DegreeTier>('tier1_uni');
  const [selectedBoosters, setSelectedBoosters] = useState<string[]>([]);

  const [aiForecast, setAiForecast] = useState<AiSalaryForecastResult | null>(null);
  const [loadingForecast, setLoadingForecast] = useState(false);
  const [forecastError, setForecastError] = useState<string | null>(null);
  const [addedAiMilestone, setAddedAiMilestone] = useState(false);

  const primaryCareer = CAREER_PROFILES.find((c) => c.id === careerId) ?? CAREER_PROFILES[0];
  const primaryModel = CAREER_SALARY_MODELS[primaryCareer.id] ?? CAREER_SALARY_MODELS['software-eng'];

  const compareCareer =
    compareCareerId && compareCareerId !== primaryCareer.id
      ? CAREER_PROFILES.find((c) => c.id === compareCareerId) ?? null
      : null;
  const compareModel = compareCareer ? CAREER_SALARY_MODELS[compareCareer.id] : null;

  const handleChangePrimaryCareer = (nextId: string) => {
    setCareerId(nextId);
    setSelectedBoosters([]);
    setAiForecast(null);
    setAddedAiMilestone(false);
    onSelectCareer(nextId);
    if (compareCareerId === nextId) {
      const fallback = CAREER_PROFILES.find((c) => c.id !== nextId)?.id ?? '';
      setCompareCareerId(fallback);
    }
  };

  const toggleBooster = (boosterId: string) => {
    setSelectedBoosters((prev) =>
      prev.includes(boosterId) ? prev.filter((b) => b !== boosterId) : [...prev, boosterId],
    );
  };

  const trajectory = useMemo(
    () =>
      computeSalaryTrajectory(
        primaryModel,
        market,
        experienceYears,
        degreeTier,
        selectedBoosters,
      ),
    [primaryModel, market, experienceYears, degreeTier, selectedBoosters],
  );

  const compareTrajectory = useMemo(() => {
    if (!compareModel) return null;
    return computeSalaryTrajectory(compareModel, market, experienceYears, degreeTier, []);
  }, [compareModel, market, experienceYears, degreeTier]);

  const unitSuffix =
    trajectory.currencyUnit === 'PKR_K_MO' ? ui.salary.perMonth : ui.salary.perYear;

  const marketLabel = useMemo(() => {
    if (market === 'pk_local') return ui.salary.marketPkLocal;
    if (market === 'pk_remote') return ui.salary.marketPkRemote;
    if (market === 'gcc') return ui.salary.marketGcc;
    return ui.salary.marketGlobal;
  }, [market, ui]);

  const handleGenerateAiForecast = async () => {
    setLoadingForecast(true);
    setForecastError(null);
    setAddedAiMilestone(false);
    try {
      const boosterLabels = primaryModel.recommendedBoosters
        .filter((b) => selectedBoosters.includes(b.id))
        .map((b) => b.label);

      const estimatedRange = `${formatSalaryValue(trajectory.min, trajectory.currencyUnit)} – ${formatSalaryValue(trajectory.max, trajectory.currencyUnit)} ${unitSuffix}`;

      const res = await fetch('/api/ai/salary-forecast', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          careerTitle: primaryCareer.title,
          marketLabel,
          experienceYears,
          degreeTier,
          activeBoosters: boosterLabels,
          estimatedRange,
          studentProfile: {
            currentGrade: profile.currentGrade,
            matricPct: profile.matricPct,
            interPct: profile.interPct,
            mathComfort: profile.mathComfort,
          },
          languageMode: profile.languageMode,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not generate AI forecast.');
      }
      setAiForecast(data as AiSalaryForecastResult);
    } catch (err) {
      setForecastError(err instanceof Error ? err.message : 'Forecast failed.');
    } finally {
      setLoadingForecast(false);
    }
  };

  // SVG chart coordinates (responsive fixed viewBox 760 x 290)
  const svgW = 760;
  const svgH = 290;
  const padL = 74;
  const padR = 26;
  const padT = 22;
  const padB = 38;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const maxChartVal = useMemo(() => {
    const primaryMax = Math.max(...trajectory.curvePoints.map((p) => p.max));
    const overlayMax = compareTrajectory
      ? Math.max(...compareTrajectory.curvePoints.map((p) => p.max))
      : 0;
    return Math.max(100, Math.ceil((Math.max(primaryMax, overlayMax) * 1.12) / 50) * 50);
  }, [trajectory, compareTrajectory]);

  const toX = (yr: number) => padL + (yr / 12) * plotW;
  const toY = (val: number) => padT + plotH - (val / maxChartVal) * plotH;

  const bandPolygonPoints = useMemo(() => {
    const upper = trajectory.curvePoints.map((p) => `${toX(p.year)},${toY(p.max)}`);
    const lower = [...trajectory.curvePoints]
      .reverse()
      .map((p) => `${toX(p.year)},${toY(p.min)}`);
    return [...upper, ...lower].join(' ');
  }, [trajectory, maxChartVal]);

  const medianPolylinePoints = useMemo(
    () => trajectory.curvePoints.map((p) => `${toX(p.year)},${toY(p.median)}`).join(' '),
    [trajectory, maxChartVal],
  );

  const comparePolylinePoints = useMemo(() => {
    if (!compareTrajectory) return '';
    return compareTrajectory.curvePoints.map((p) => `${toX(p.year)},${toY(p.median)}`).join(' ');
  }, [compareTrajectory, maxChartVal]);

  const activeStageIndex =
    experienceYears < 1.5 ? 0 : experienceYears < 4.5 ? 1 : experienceYears < 8.5 ? 2 : 3;

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((frac) => Math.round(maxChartVal * frac));

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-emerald-700">{ui.salary.kicker}</p>
          <h2 className="text-2xl md:text-3xl font-display font-semibold text-slate-900 mt-1">
            {ui.salary.title}
          </h2>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">{ui.salary.subtitle}</p>
        </div>

        <div className="flex items-center gap-2 shrink-0 self-start md:self-auto">
          {onNavigateInternships && (
            <button
              type="button"
              onClick={onNavigateInternships}
              className="px-4 py-2 rounded-lg text-xs font-medium border border-slate-300 text-slate-700 bg-white hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              {ui.nav.internships}
            </button>
          )}
          <button
            type="button"
            onClick={onNavigateCompare}
            className="px-4 py-2 rounded-lg text-xs font-medium border border-slate-300 text-slate-700 bg-white hover:bg-slate-50 flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <span>{ui.salary.openCompareBtn}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Split: Controls Left + Live Trajectory & KPIs Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Controls Column */}
        <section className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          {/* Primary Career Field */}
          <div>
            <label
              htmlFor="salary-career-select"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              {ui.salary.selectCareer}
            </label>
            <select
              id="salary-career-select"
              value={primaryCareer.id}
              onChange={(e) => handleChangePrimaryCareer(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-medium bg-white text-slate-900 focus:outline-none focus:border-emerald-600"
            >
              {CAREER_PROFILES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>

          {/* Target Market */}
          <div>
            <p className="text-xs font-semibold text-slate-700 mb-1.5">{ui.salary.workMarket}</p>
            <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-lg">
              {(
                [
                  {id: 'pk_local', label: ui.salary.marketPkLocal},
                  {id: 'pk_remote', label: ui.salary.marketPkRemote},
                  {id: 'gcc', label: ui.salary.marketGcc},
                  {id: 'global', label: ui.salary.marketGlobal},
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMarket(m.id)}
                  className={`px-2.5 py-2 rounded-md text-xs font-medium transition-colors truncate ${
                    market === m.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Years of Experience Slider */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <label htmlFor="exp-slider" className="font-semibold text-slate-700">
                {ui.salary.experienceSlider}
              </label>
              <span className="font-mono font-semibold text-emerald-700 tabular-nums">
                {experienceYears} {ui.salary.yearsSuffix}
              </span>
            </div>
            <input
              id="exp-slider"
              type="range"
              min={0}
              max={12}
              step={1}
              value={experienceYears}
              onChange={(e) => setExperienceYears(Number(e.target.value))}
              className="w-full accent-emerald-700 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1 tabular-nums">
              <span>0 yr</span>
              <span>3 yrs</span>
              <span>6 yrs</span>
              <span>9 yrs</span>
              <span>12 yrs</span>
            </div>
          </div>

          {/* University & Prep Tier */}
          <div>
            <p className="text-xs font-semibold text-slate-700 mb-1.5">{ui.salary.eduTier}</p>
            <div className="space-y-1.5">
              {(
                [
                  {id: 'tier1_uni', label: ui.salary.tier1},
                  {id: 'standard_uni', label: ui.salary.tierStandard},
                  {id: 'skills_first', label: ui.salary.tierSkills},
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setDegreeTier(t.id)}
                  className={`w-full text-start px-3 py-2 rounded-lg text-xs border transition-colors ${
                    degreeTier === t.id
                      ? 'bg-slate-900 text-white border-slate-900 font-medium'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Skill Multipliers & Boosters */}
          <div>
            <p className="text-xs font-semibold text-slate-700 mb-2">{ui.salary.boostersLabel}</p>
            <div className="space-y-2">
              {primaryModel.recommendedBoosters.map((booster) => {
                const checked = selectedBoosters.includes(booster.id);
                return (
                  <label
                    key={booster.id}
                    className={`flex items-start justify-between gap-3 p-2.5 rounded-lg border text-xs cursor-pointer transition-colors ${
                      checked
                        ? 'bg-emerald-50/70 border-emerald-300 text-slate-900'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span className="flex items-start gap-2">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleBooster(booster.id)}
                        className="mt-0.5 accent-emerald-700"
                      />
                      <span>{booster.label}</span>
                    </span>
                    <span className="font-mono font-semibold text-emerald-700 tabular-nums shrink-0">
                      +{booster.multiplierPct}%
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Optional Comparison Overlay */}
          <div className="pt-2 border-t border-slate-200">
            <label
              htmlFor="overlay-career-select"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              {ui.salary.compareOverlay}
            </label>
            <select
              id="overlay-career-select"
              value={compareCareerId}
              onChange={(e) => setCompareCareerId(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white text-slate-800 focus:outline-none focus:border-emerald-600"
            >
              <option value="">{ui.salary.noOverlay}</option>
              {CAREER_PROFILES.filter((c) => c.id !== primaryCareer.id).map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>
        </section>

        {/* Results, Chart & Experience Ladder Column */}
        <section className="lg:col-span-8 space-y-6">
          {/* 4-Column KPI Summary Strip */}
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200">
              <div>
                <p className="text-xs text-slate-500">
                  {primaryCareer.title} · {trajectory.roleTitle} ({experienceYears}{' '}
                  {ui.salary.yearsSuffix})
                </p>
                <h3 className="text-2xl md:text-3xl font-mono font-semibold text-slate-900 tabular-nums mt-1">
                  {formatSalaryValue(trajectory.min, trajectory.currencyUnit)} –{' '}
                  {formatSalaryValue(trajectory.max, trajectory.currencyUnit)}{' '}
                  <span className="text-sm font-sans font-normal text-slate-500">{unitSuffix}</span>
                </h3>
              </div>
              <div className="text-xs text-slate-600">
                <span>{marketLabel}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              <div>
                <p className="text-xs text-slate-500">{ui.salary.medianLabel}</p>
                <p className="text-base font-mono font-semibold text-emerald-700 tabular-nums mt-1">
                  {formatSalaryValue(trajectory.median, trajectory.currencyUnit)}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">{ui.salary.cagrLabel}</p>
                <p className="text-base font-mono font-semibold text-slate-900 tabular-nums mt-1">
                  +{primaryModel.cagrPct}% / yr
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">{ui.salary.remoteReadyLabel}</p>
                <p className="text-base font-mono font-semibold text-slate-900 tabular-nums mt-1">
                  {primaryModel.remoteReadinessScore}/100
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">{ui.salary.paybackLabel}</p>
                <p className="text-base font-mono font-semibold text-slate-900 tabular-nums mt-1">
                  {primaryModel.tuitionPaybackMonthsPublic} / {primaryModel.tuitionPaybackMonthsPrivate}{' '}
                  {ui.salary.monthsSuffix}
                </p>
              </div>
            </div>
          </div>

          {/* 12-Year Interactive SVG Trajectory Chart (dir="ltr" preserves coordinate axis orientation) */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-display font-semibold text-slate-900">
                  {ui.salary.chartTitle}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">{ui.salary.chartSubtitle}</p>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-emerald-700 inline-block" />
                  <span>{primaryCareer.title}</span>
                </span>
                {compareCareer && (
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-0.5 border-t-2 border-dashed border-slate-500 inline-block" />
                    <span>{compareCareer.title}</span>
                  </span>
                )}
              </div>
            </div>

            <div dir="ltr" className="w-full overflow-x-auto">
              <svg
                viewBox={`0 0 ${svgW} ${svgH}`}
                className="w-full h-auto min-w-[520px]"
                role="img"
                aria-label="12-year career salary progression chart"
              >
                {/* Horizontal gridlines & Y labels */}
                {yTicks.map((tick) => {
                  const y = toY(tick);
                  return (
                    <g key={tick}>
                      <line
                        x1={padL}
                        x2={svgW - padR}
                        y1={y}
                        y2={y}
                        stroke="#E2E8F0"
                        strokeWidth={1}
                      />
                      <text
                        x={padL - 10}
                        y={y + 4}
                        textAnchor="end"
                        fontSize={11}
                        fill="#64748B"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {formatSalaryValue(tick, trajectory.currencyUnit)}
                      </text>
                    </g>
                  );
                })}

                {/* X-axis ticks (Yr 0 .. Yr 12) */}
                {trajectory.curvePoints.map((pt) => {
                  const x = toX(pt.year);
                  return (
                    <g key={pt.year}>
                      <line
                        x1={x}
                        x2={x}
                        y1={padT}
                        y2={svgH - padB}
                        stroke="#F1F5F9"
                        strokeWidth={1}
                      />
                      <text
                        x={x}
                        y={svgH - 12}
                        textAnchor="middle"
                        fontSize={11}
                        fill="#64748B"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        Yr {pt.year}
                      </text>
                    </g>
                  );
                })}

                {/* Min-Max Shaded Confidence Band */}
                <polygon points={bandPolygonPoints} fill="#047857" fillOpacity={0.12} />

                {/* Overlay Comparison Career Dashed Curve */}
                {compareTrajectory && (
                  <polyline
                    fill="none"
                    stroke="#64748B"
                    strokeWidth={2}
                    strokeDasharray="6 4"
                    points={comparePolylinePoints}
                  />
                )}

                {/* Primary Career Median Curve */}
                <polyline
                  fill="none"
                  stroke="#047857"
                  strokeWidth={2.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={medianPolylinePoints}
                />

                {/* Data vertices */}
                {trajectory.curvePoints.map((pt) => (
                  <circle
                    key={pt.year}
                    cx={toX(pt.year)}
                    cy={toY(pt.median)}
                    r={3.5}
                    fill="#FFFFFF"
                    stroke="#047857"
                    strokeWidth={2}
                  />
                ))}

                {/* Active Experience Year Vertical Pin */}
                <line
                  x1={toX(experienceYears)}
                  x2={toX(experienceYears)}
                  y1={padT}
                  y2={svgH - padB}
                  stroke="#0F172A"
                  strokeWidth={1.5}
                  strokeDasharray="3 3"
                />
                <circle
                  cx={toX(experienceYears)}
                  cy={toY(trajectory.median)}
                  r={6}
                  fill="#047857"
                  stroke="#FFFFFF"
                  strokeWidth={2}
                />
              </svg>
            </div>
          </div>

          {/* Experience Progression Table */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
            <div className="px-6 py-4 border-b border-slate-200">
              <h3 className="text-base font-display font-semibold text-slate-900">
                {ui.salary.stagesTitle}
              </h3>
            </div>
            <table className="w-full text-start border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
                  <th className="py-3 px-5 font-semibold text-start">{ui.salary.stageCol}</th>
                  <th className="py-3 px-5 font-semibold text-start">{ui.salary.roleCol}</th>
                  <th className="py-3 px-5 font-semibold text-start">{ui.salary.bandCol}</th>
                  <th className="py-3 px-5 font-semibold text-start">{ui.salary.unlockCol}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs">
                {primaryModel.stages.map((st, idx) => {
                  const activeRow = idx === activeStageIndex;
                  const bandMin =
                    market === 'pk_local'
                      ? st.pkLocalMin
                      : market === 'pk_remote'
                        ? st.pkRemoteMin
                        : market === 'gcc'
                          ? st.gccAnnualUsdMin
                          : st.globalAnnualUsdMin;
                  const bandMax =
                    market === 'pk_local'
                      ? st.pkLocalMax
                      : market === 'pk_remote'
                        ? st.pkRemoteMax
                        : market === 'gcc'
                          ? st.gccAnnualUsdMax
                          : st.globalAnnualUsdMax;

                  return (
                    <tr
                      key={st.stageLabel}
                      className={activeRow ? 'bg-emerald-50/50' : 'hover:bg-slate-50/70'}
                    >
                      <td className="py-3.5 px-5 whitespace-nowrap">
                        <span className="font-semibold text-slate-900 block">{st.stageLabel}</span>
                        <span className="font-mono text-slate-500 tabular-nums">{st.yearsRange}</span>
                      </td>
                      <td className="py-3.5 px-5 font-medium text-slate-900">{st.roleTitle}</td>
                      <td className="py-3.5 px-5 font-mono font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                        {formatSalaryValue(bandMin, trajectory.currencyUnit)} –{' '}
                        {formatSalaryValue(bandMax, trajectory.currencyUnit)}
                      </td>
                      <td className="py-3.5 px-5 text-slate-600 leading-relaxed">
                        {st.unlockRequirement}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Growth Opportunities, AI Outlook & Gemini Personalized Forecast */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* High-Growth Specializations + AI Era Outlook */}
        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-6">
          <div>
            <h3 className="text-base font-display font-semibold text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>{ui.salary.growthTitle}</span>
            </h3>
            <div className="divide-y divide-slate-200 mt-3 border-t border-slate-200">
              {primaryModel.growthTracks.map((track) => (
                <div key={track.specialization} className="py-3.5 space-y-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="text-sm font-semibold text-slate-900">{track.specialization}</p>
                    <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums shrink-0">
                      +{track.salaryLiftPct}% {ui.salary.liftLabel} · {track.demandOutlook}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{track.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 space-y-2">
            <h4 className="text-sm font-display font-semibold text-slate-900">
              {ui.salary.aiImpactTitle}
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">{primaryModel.aiImpactNote}</p>
            <p className="text-xs text-slate-500 pt-1">
              <span className="font-semibold text-slate-700">{ui.salary.hiringSectorsLabel}:</span>{' '}
              {primaryModel.hiringSectors.join(' · ')}
            </p>
          </div>
        </section>

        {/* Gemini AI Personalized Market & Growth Strategist */}
        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs font-mono text-emerald-700">{ui.salary.aiForecastKicker}</p>
              <h3 className="text-base font-display font-semibold text-slate-900 mt-0.5">
                {primaryCareer.title} · {marketLabel}
              </h3>
            </div>
            <button
              type="button"
              disabled={loadingForecast}
              onClick={handleGenerateAiForecast}
              className="px-4 py-2 rounded-lg text-xs font-medium bg-emerald-700 text-white hover:bg-emerald-800 disabled:opacity-60 flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {loadingForecast ? ui.salary.aiForecastLoading : ui.salary.aiForecastBtn}
              </span>
            </button>
          </div>

          {forecastError && (
            <p className="text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-lg p-3">
              {forecastError}
            </p>
          )}

          {!aiForecast && !loadingForecast && (
            <div className="border-t border-slate-200 pt-4 text-xs text-slate-600 space-y-2 leading-relaxed">
              <p>
                {profile.languageMode === 'urdu'
                  ? 'جیمنی اے آئی سے اپنے تعلیمی مرحلے، تجربے اور منتخب مہارتوں کے مطابق اگلے 5 سال کا تنخواہ اور ترقی کا تفصیلی تجزیہ حاصل کریں۔'
                  : profile.languageMode === 'roman_urdu'
                    ? 'Apne current grade, selected market aur skills ke mutabiq agle 5 saal ke top paying niches aur salary drivers dekhne ke liye upar button click karein.'
                    : 'Click the forecast button above to generate tailored 5-year salary catalysts, emerging market niches, and a milestone calibrated to your current academic stage.'}
              </p>
            </div>
          )}

          {loadingForecast && (
            <div className="border-t border-slate-200 pt-4 space-y-3 animate-pulse">
              <div className="h-4 bg-slate-100 rounded w-3/4" />
              <div className="h-3 bg-slate-100 rounded w-full" />
              <div className="h-3 bg-slate-100 rounded w-5/6" />
            </div>
          )}

          {aiForecast && !loadingForecast && (
            <div className="border-t border-slate-200 pt-4 space-y-5">
              <p className="text-sm text-slate-800 leading-relaxed font-medium">
                {aiForecast.headlineForecast}
              </p>

              {/* Catalysts */}
              <div>
                <p className="text-xs font-semibold text-slate-700 mb-2">
                  {ui.salary.catalystsLabel}
                </p>
                <div className="divide-y divide-slate-100 border-t border-slate-100">
                  {aiForecast.growthCatalysts?.map((cat, idx) => (
                    <div key={idx} className="py-2.5 space-y-0.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-xs font-semibold text-slate-900">
                          {cat.skillOrCert}
                        </span>
                        <span className="text-xs font-mono text-emerald-700 tabular-nums shrink-0">
                          {cat.salaryImpact}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600">{cat.whyItPays}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Emerging Niches */}
              <div>
                <p className="text-xs font-semibold text-slate-700 mb-2">
                  {ui.salary.opportunitiesLabel}
                </p>
                <div className="divide-y divide-slate-100 border-t border-slate-100">
                  {aiForecast.emergingOpportunities?.map((opp, idx) => (
                    <div key={idx} className="py-2.5 space-y-0.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-xs font-semibold text-slate-900">
                          {opp.nicheTitle}
                        </span>
                        <span className="text-[11px] font-mono text-slate-500 shrink-0">
                          {opp.demandTrend}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600">{opp.entryPath}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Risk + Actionable Milestone */}
              <div className="pt-3 border-t border-slate-200 space-y-3">
                <div>
                  <p className="text-xs font-semibold text-slate-700">{ui.salary.riskLabel}</p>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {aiForecast.riskAndMitigation}
                  </p>
                </div>

                {aiForecast.milestoneTitle && (
                  <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-100">
                    <div>
                      <p className="text-xs font-semibold text-slate-900">
                        {aiForecast.milestoneTitle}
                      </p>
                      <p className="text-[11px] font-mono text-slate-500">
                        {aiForecast.milestoneTimeframe}
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={addedAiMilestone}
                      onClick={() => {
                        onAddMilestone({
                          title: aiForecast.milestoneTitle,
                          dueLabel: aiForecast.milestoneTimeframe || 'Next 30 days',
                          category: 'Skills',
                          xpReward: 120,
                        });
                        setAddedAiMilestone(true);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 shrink-0 ${
                        addedAiMilestone
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-slate-900 text-white hover:bg-slate-800'
                      }`}
                    >
                      {addedAiMilestone ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>{ui.salary.addedGoalBtn}</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>{ui.salary.addGoalBtn}</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
