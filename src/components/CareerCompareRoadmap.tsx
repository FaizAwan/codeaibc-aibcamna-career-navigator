import {useState} from 'react';
import {CheckSquare, Square, Plus, Sparkles, Trash2} from 'lucide-react';
import {CAREER_PROFILES} from '../data/careerData';
import {UiStrings} from '../i18n/translations';
import {MilestoneItem, StudentProfileState} from '../types';

interface CareerCompareRoadmapProps {
  ui: UiStrings;
  profile: StudentProfileState;
  onSelectCareer: (careerId: string) => void;
  onToggleMilestone: (id: string) => void;
  onAddMilestone: (item: Omit<MilestoneItem, 'id' | 'completed'>) => void;
  onDeleteMilestone: (id: string) => void;
  onNavigateSalary?: () => void;
  onNavigateInternships?: () => void;
}

interface AiRoadmapResult {
  roadmapTitle: string;
  strategyNote: string;
  steps: Array<{
    stepNumber: number;
    title: string;
    timeframe: string;
    category: string;
    actionDetail: string;
    resourceHint: string;
  }>;
}

export function CareerCompareRoadmap({
  ui,
  profile,
  onSelectCareer,
  onToggleMilestone,
  onAddMilestone,
  onDeleteMilestone,
  onNavigateSalary,
  onNavigateInternships,
}: CareerCompareRoadmapProps) {
  const [compareIds, setCompareIds] = useState<string[]>([
    profile.targetCareerId || 'software-eng',
    'data-science',
    'fintech-ca',
  ]);
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'completed'>('all');
  const [newTitle, setNewTitle] = useState('');
  const [newDue, setNewDue] = useState('Next 2 weeks');
  const [newCategory, setNewCategory] = useState<MilestoneItem['category']>('Skills');

  // AI Custom Roadmap state
  const [strengths, setStrengths] = useState(profile.favoriteSubjects.join(', ') || 'Problem Solving');
  const [weaknesses, setWeaknesses] = useState(
    profile.mathComfort === 'Needs Support' ? 'Calculus & fast mental math' : 'Portfolio projects',
  );
  const [aiRoadmap, setAiRoadmap] = useState<AiRoadmapResult | null>(null);
  const [loadingRoadmap, setLoadingRoadmap] = useState(false);
  const [roadmapError, setRoadmapError] = useState<string | null>(null);

  const comparedCareers = compareIds
    .map((id) => CAREER_PROFILES.find((c) => c.id === id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const activeCareer =
    CAREER_PROFILES.find((c) => c.id === profile.targetCareerId) ?? CAREER_PROFILES[0];

  const handleToggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.length > 2 ? prev.filter((x) => x !== id) : prev;
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const handleCreateMilestone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddMilestone({
      title: newTitle.trim(),
      dueLabel: newDue.trim() || 'Flexible',
      category: newCategory,
      xpReward: 100,
    });
    setNewTitle('');
  };

  const handleGenerateAiRoadmap = async () => {
    setLoadingRoadmap(true);
    setRoadmapError(null);
    try {
      const res = await fetch('/api/ai/roadmap', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          targetCareer: activeCareer.title,
          currentStage: profile.currentGrade,
          strengths,
          weaknesses,
          languageMode: profile.languageMode,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not generate AI roadmap.');
      }
      setAiRoadmap(data as AiRoadmapResult);
    } catch (err) {
      setRoadmapError(err instanceof Error ? err.message : 'Roadmap generation failed.');
    } finally {
      setLoadingRoadmap(false);
    }
  };

  const visibleMilestones = profile.milestones.filter((m) => {
    if (filterStatus === 'pending') return !m.completed;
    if (filterStatus === 'completed') return m.completed;
    return true;
  });

  const completedCount = profile.milestones.filter((m) => m.completed).length;

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-emerald-700">{ui.compare.kicker}</p>
          <h2 className="text-2xl md:text-3xl font-display font-semibold text-slate-900 mt-1">
            {ui.compare.title}
          </h2>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">{ui.compare.subtitle}</p>
        </div>
        {(onNavigateSalary || onNavigateInternships) && (
          <div className="flex items-center gap-2 shrink-0 self-start md:self-auto">
            {onNavigateSalary && (
              <button
                type="button"
                onClick={onNavigateSalary}
                className="px-4 py-2 rounded-lg text-xs font-medium border border-slate-300 text-slate-700 bg-white hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                {ui.nav.salary}
              </button>
            )}
            {onNavigateInternships && (
              <button
                type="button"
                onClick={onNavigateInternships}
                className="px-4 py-2 rounded-lg text-xs font-medium border border-slate-300 text-slate-700 bg-white hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                {ui.nav.internships}
              </button>
            )}
          </div>
        )}
      </div>

      {/* Section 1: Side-by-Side Career Comparison */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h3 className="text-lg font-display font-semibold text-slate-900">
            {ui.compare.sec1Title}
          </h3>
          <span className="text-xs font-mono text-slate-500">{ui.compare.comparingCount}</span>
        </div>

        {/* Career Selector Bar */}
        <div className="flex flex-wrap gap-1.5">
          {CAREER_PROFILES.map((c) => {
            const active = compareIds.includes(c.id);
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => handleToggleCompare(c.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {c.title}
              </button>
            );
          })}
        </div>

        {/* High-Density Comparison Table */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="py-3.5 px-5 text-xs font-semibold text-slate-500 w-48">
                  {ui.compare.metricCol}
                </th>
                {comparedCareers.map((c) => (
                  <th key={c.id} className="py-3.5 px-5 text-sm font-display font-semibold text-slate-900">
                    {c.title}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs">
              <tr>
                <td className="py-3.5 px-5 font-medium text-slate-600">{ui.compare.degreeDuration}</td>
                {comparedCareers.map((c) => (
                  <td key={c.id} className="py-3.5 px-5 text-slate-900">
                    <span className="font-medium block">{c.degreeName}</span>
                    <span className="font-mono text-slate-500 tabular-nums">
                      {c.durationYears} {ui.galaxy.years}
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-medium text-slate-600">{ui.compare.degreeCost}</td>
                {comparedCareers.map((c) => (
                  <td key={c.id} className="py-3.5 px-5 font-mono tabular-nums text-slate-900">
                    <span className="block">Public: {c.costPublicPKR}</span>
                    <span className="block text-slate-500 mt-0.5">Private: {c.costPrivatePKR}</span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-medium text-slate-600">{ui.compare.startPk}</td>
                {comparedCareers.map((c) => (
                  <td key={c.id} className="py-3.5 px-5 font-mono font-semibold text-emerald-700 tabular-nums">
                    {c.salaryPkStart}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-medium text-slate-600">{ui.compare.midPk}</td>
                {comparedCareers.map((c) => (
                  <td key={c.id} className="py-3.5 px-5 font-mono text-slate-900 tabular-nums">
                    {c.salaryPkMid}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-medium text-slate-600">{ui.compare.startAbroad}</td>
                {comparedCareers.map((c) => (
                  <td key={c.id} className="py-3.5 px-5 font-mono font-semibold text-slate-900 tabular-nums">
                    {c.salaryAbroadStart}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-medium text-slate-600">{ui.compare.aiSafety}</td>
                {comparedCareers.map((c) => (
                  <td key={c.id} className="py-3.5 px-5">
                    <span className="font-mono font-semibold text-slate-900 tabular-nums">
                      {c.aiSafetyScore}/100
                    </span>
                    <span className="block text-slate-600 mt-0.5">{c.aiRiskLabel}</span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-medium text-slate-600">{ui.compare.demandStress}</td>
                {comparedCareers.map((c) => (
                  <td key={c.id} className="py-3.5 px-5 text-slate-900">
                    Demand: <span className="font-semibold">{c.marketDemand}</span> · Stress:{' '}
                    <span className="font-semibold">{c.stressLevel}</span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-medium text-slate-600">{ui.compare.traits}</td>
                {comparedCareers.map((c) => (
                  <td key={c.id} className="py-3.5 px-5 text-slate-700">
                    {c.requiredTraits.join(' · ')}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 2: Milestone Tracker & AI Roadmap */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Active Career Skill Roadmap + AI Custom Generator */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-xs font-mono text-emerald-700">{ui.compare.sec2Kicker}</p>
                <h3 className="text-lg font-display font-semibold text-slate-900">
                  {activeCareer.title}
                </h3>
              </div>
              <select
                value={activeCareer.id}
                onChange={(e) => onSelectCareer(e.target.value)}
                aria-label="Target career for roadmap"
                className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-medium bg-white text-slate-900"
              >
                {CAREER_PROFILES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="divide-y divide-slate-200 border-t border-slate-200">
              {activeCareer.defaultRoadmap.map((step, i) => (
                <div key={step.id} className="py-3.5 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono">Step 0{i + 1}</span>
                      <span aria-hidden="true">·</span>
                      <span>{step.timeframe}</span>
                      <span aria-hidden="true">·</span>
                      <span>{step.category}</span>
                    </div>
                    <p className="text-sm font-semibold text-slate-900">{step.title}</p>
                    <p className="text-xs text-slate-600">{step.detail}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onAddMilestone({
                        title: step.title,
                        dueLabel: step.timeframe,
                        category:
                          step.category === 'Entry Test'
                            ? 'Entry Test'
                            : step.category === 'Academics'
                              ? 'Academics'
                              : 'Skills',
                        xpReward: 100,
                      })
                    }
                    className="px-2.5 py-1.5 rounded-md border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Track</span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Gemini AI Custom Roadmap Generator */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div>
              <p className="text-xs font-mono text-emerald-700">{ui.compare.aiRoadmapKicker}</p>
              <h4 className="text-base font-display font-semibold text-slate-900 mt-0.5">
                {ui.compare.aiRoadmapTitle}
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {ui.compare.strengthsLabel}
                </label>
                <input
                  type="text"
                  value={strengths}
                  onChange={(e) => setStrengths(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-600"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {ui.compare.weaknessesLabel}
                </label>
                <input
                  type="text"
                  value={weaknesses}
                  onChange={(e) => setWeaknesses(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>

            <button
              type="button"
              disabled={loadingRoadmap}
              onClick={handleGenerateAiRoadmap}
              className="px-4 py-2.5 rounded-lg text-xs font-medium bg-emerald-700 text-white hover:bg-emerald-800 disabled:opacity-60 flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-4 h-4" />
              <span>
                {loadingRoadmap
                  ? ui.compare.buildingRoadmap
                  : `${ui.compare.buildAiRoadmap} (${activeCareer.title})`}
              </span>
            </button>

            {roadmapError && (
              <p className="text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-lg p-3">
                {roadmapError}
              </p>
            )}

            {aiRoadmap && (
              <div className="pt-4 border-t border-slate-200 space-y-3">
                <p className="text-sm font-semibold text-slate-900">{aiRoadmap.roadmapTitle}</p>
                <p className="text-xs text-slate-600">{aiRoadmap.strategyNote}</p>
                <div className="divide-y divide-slate-100">
                  {aiRoadmap.steps?.map((s) => (
                    <div key={s.stepNumber} className="py-2.5 flex items-start justify-between gap-3">
                      <div className="space-y-0.5">
                        <p className="text-xs font-semibold text-slate-900">
                          0{s.stepNumber}. {s.title}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {s.timeframe} · {s.resourceHint}
                        </p>
                        <p className="text-xs text-slate-600">{s.actionDetail}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onAddMilestone({
                            title: s.title,
                            dueLabel: s.timeframe,
                            category: 'Skills',
                            xpReward: 110,
                          })
                        }
                        className="px-2.5 py-1 rounded border border-slate-200 text-[11px] font-medium text-slate-700 hover:bg-slate-50 shrink-0"
                      >
                        + Track
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Student Milestone Progress Tracker */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs font-mono text-emerald-700">{ui.compare.sec3Kicker}</p>
              <h3 className="text-lg font-display font-semibold text-slate-900">
                {ui.compare.checklistTitle}
              </h3>
            </div>
            <span className="text-xs font-mono font-semibold text-slate-900 tabular-nums">
              {completedCount}/{profile.milestones.length} {ui.compare.completedLabel}
            </span>
          </div>

          {/* Add Custom Milestone Form */}
          <form onSubmit={handleCreateMilestone} className="grid grid-cols-1 sm:grid-cols-12 gap-2">
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Add milestone (e.g. Register for FAST NU Test)..."
              className="sm:col-span-6 px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-600"
            />
            <input
              type="text"
              value={newDue}
              onChange={(e) => setNewDue(e.target.value)}
              placeholder="Due (e.g. 10 days)"
              className="sm:col-span-3 px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-600"
            />
            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value as MilestoneItem['category'])}
              aria-label="Milestone category"
              className="sm:col-span-3 px-2.5 py-2 text-xs border border-slate-200 rounded-lg bg-white"
            >
              <option value="Entry Test">Entry Test</option>
              <option value="Skills">Skills</option>
              <option value="Scholarship">Scholarship</option>
              <option value="Academics">Academics</option>
            </select>
            <button
              type="submit"
              className="sm:col-span-12 py-2 px-4 rounded-lg text-xs font-medium bg-slate-900 text-white hover:bg-slate-800 flex items-center justify-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{ui.compare.addMilestoneBtn}</span>
            </button>
          </form>

          {/* Filter Tabs */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit">
            {(['all', 'pending', 'completed'] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setFilterStatus(status)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium capitalize transition-colors whitespace-nowrap shrink-0 ${
                  filterStatus === status
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          {/* Checklist Items */}
          <div className="divide-y divide-slate-200 border-t border-slate-200">
            {visibleMilestones.length === 0 ? (
              <p className="py-8 text-center text-xs text-slate-500">
                No milestones in this filter yet. Add one above or from the Roadmap & Scholarships
                tabs.
              </p>
            ) : (
              visibleMilestones.map((item) => (
                <div key={item.id} className="py-3.5 flex items-start justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onToggleMilestone(item.id)}
                    className="flex items-start gap-3 text-left flex-1 group"
                  >
                    {item.completed ? (
                      <CheckSquare className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" />
                    ) : (
                      <Square className="w-4 h-4 text-slate-400 group-hover:text-slate-700 mt-0.5 shrink-0" />
                    )}
                    <div>
                      <p
                        className={`text-sm font-medium ${
                          item.completed ? 'line-through text-slate-400' : 'text-slate-900'
                        }`}
                      >
                        {item.title}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {item.category} · {item.dueLabel} ·{' '}
                        <span className="font-mono text-emerald-700">+{item.xpReward} XP</span>
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onDeleteMilestone(item.id)}
                    aria-label="Delete milestone"
                    className="p-1.5 text-slate-400 hover:text-rose-600 rounded"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
