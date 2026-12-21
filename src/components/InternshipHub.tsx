import {useMemo, useState} from 'react';
import {Check, Copy, Plus, Search, Sparkles} from 'lucide-react';
import {CAREER_DOMAINS, CAREER_PROFILES} from '../data/careerData';
import {INTERNSHIP_OPPORTUNITIES} from '../data/internshipData';
import {UiStrings} from '../i18n/translations';
import {MilestoneItem, StudentProfileState} from '../types';

interface InternshipHubProps {
  ui: UiStrings;
  profile: StudentProfileState;
  onAddMilestone: (item: Omit<MilestoneItem, 'id' | 'completed'>) => void;
  onNavigateSalary: () => void;
  onNavigateCompare: () => void;
  onNavigateInterview?: () => void;
}

interface AiInternshipPlan {
  readinessSummary: string;
  starterProject: {
    title: string;
    duration: string;
    whatToBuild: string;
  };
  applicationChecklist: string[];
  coldOutreachDraft: string;
  milestoneTitle: string;
  milestoneTimeframe: string;
}

export function InternshipHub({
  ui,
  profile,
  onAddMilestone,
  onNavigateSalary,
  onNavigateCompare,
  onNavigateInterview,
}: InternshipHubProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [domainFilter, setDomainFilter] = useState<string>('all');
  const [modeFilter, setModeFilter] = useState<'All' | 'Remote' | 'Hybrid' | 'On-Site'>('All');
  const [stageFilter, setStageFilter] = useState<string>('all');
  const [paidOnly, setPaidOnly] = useState<boolean>(false);
  const [trackedIds, setTrackedIds] = useState<Record<string, boolean>>({});

  // Gemini Internship Prep Planner state
  const [selectedProgramId, setSelectedProgramId] = useState<string>(
    INTERNSHIP_OPPORTUNITIES.find((i) => i.careerIds.includes(profile.targetCareerId))?.id ??
      INTERNSHIP_OPPORTUNITIES[0].id,
  );
  const [currentSkillsInput, setCurrentSkillsInput] = useState<string>(
    profile.favoriteSubjects.join(', ') || 'Python, HTML/CSS, Problem Solving',
  );
  const [aiPlan, setAiPlan] = useState<AiInternshipPlan | null>(null);
  const [loadingPlan, setLoadingPlan] = useState(false);
  const [planError, setPlanError] = useState<string | null>(null);
  const [copiedPitch, setCopiedPitch] = useState(false);
  const [trackedAiGoal, setTrackedAiGoal] = useState(false);

  const activeCareer =
    CAREER_PROFILES.find((c) => c.id === profile.targetCareerId) ?? CAREER_PROFILES[0];

  const filteredInternships = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = INTERNSHIP_OPPORTUNITIES.filter((item) => {
      if (domainFilter !== 'all' && item.domainId !== domainFilter) return false;
      if (modeFilter !== 'All' && item.workMode !== modeFilter) return false;
      if (stageFilter !== 'all' && item.eligibilityStage !== stageFilter) return false;
      if (paidOnly && !item.paid) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.organization.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.requiredSkills.some((s) => s.toLowerCase().includes(q))
      );
    });

    // Prioritize items matching student's target career
    return [...list].sort((a, b) => {
      const aMatch = a.careerIds.includes(profile.targetCareerId) ? 1 : 0;
      const bMatch = b.careerIds.includes(profile.targetCareerId) ? 1 : 0;
      return bMatch - aMatch;
    });
  }, [searchQuery, domainFilter, modeFilter, stageFilter, paidOnly, profile.targetCareerId]);

  const handleTrackInternship = (id: string, title: string, org: string, windowLabel: string) => {
    onAddMilestone({
      title: `Apply: ${title} (${org})`,
      dueLabel: windowLabel,
      category: 'Skills',
      xpReward: 110,
    });
    setTrackedIds((prev) => ({...prev, [id]: true}));
  };

  const handleGeneratePlan = async () => {
    setLoadingPlan(true);
    setPlanError(null);
    setTrackedAiGoal(false);
    setCopiedPitch(false);
    try {
      const targetProgram =
        INTERNSHIP_OPPORTUNITIES.find((i) => i.id === selectedProgramId) ??
        INTERNSHIP_OPPORTUNITIES[0];

      const res = await fetch('/api/ai/internship-plan', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          targetCareer: activeCareer.title,
          currentStage: profile.currentGrade,
          internshipTitle: `${targetProgram.title} — ${targetProgram.organization}`,
          existingSkills: currentSkillsInput,
          languageMode: profile.languageMode,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not generate internship plan.');
      }
      setAiPlan(data as AiInternshipPlan);
    } catch (err) {
      setPlanError(err instanceof Error ? err.message : 'Failed to generate plan.');
    } finally {
      setLoadingPlan(false);
    }
  };

  const handleCopyPitch = async () => {
    if (!aiPlan?.coldOutreachDraft) return;
    try {
      await navigator.clipboard.writeText(aiPlan.coldOutreachDraft);
      setCopiedPitch(true);
      window.setTimeout(() => setCopiedPitch(false), 2000);
    } catch {
      // Clipboard blocked in restricted frame; ignore silently
    }
  };

  return (
    <div className="space-y-8">
      {/* Header + Sub-Workspace Links */}
      <div className="border-b border-slate-200 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-emerald-700">{ui.internships.kicker}</p>
          <h2 className="text-2xl md:text-3xl font-display font-semibold text-slate-900 mt-1">
            {ui.internships.title}
          </h2>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">{ui.internships.subtitle}</p>
        </div>

        <div className="flex items-center gap-2 shrink-0 self-start md:self-auto">
          {onNavigateInterview && (
            <button
              type="button"
              onClick={onNavigateInterview}
              className="px-3.5 py-2 rounded-lg text-xs font-medium border border-emerald-700 text-emerald-700 bg-white hover:bg-emerald-50 whitespace-nowrap shrink-0"
            >
              {ui.nav.interview}
            </button>
          )}
          <button
            type="button"
            onClick={onNavigateSalary}
            className="px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-300 text-slate-700 bg-white hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            {ui.nav.salary}
          </button>
          <button
            type="button"
            onClick={onNavigateCompare}
            className="px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-300 text-slate-700 bg-white hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            {ui.nav.compare}
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          <div className="relative md:col-span-5">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={ui.internships.searchPlaceholder}
              className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-600"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value)}
              aria-label="Filter by academic stage"
              className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-emerald-600"
            >
              <option value="all">{ui.internships.allStages}</option>
              <option value="Inter / Early Undergrad">Inter / Early Undergrad</option>
              <option value="University (5th–8th Sem)">University (5th–8th Sem)</option>
              <option value="Fresh Graduate">Fresh Graduate</option>
            </select>
          </div>

          <div className="md:col-span-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {(['All', 'Remote', 'Hybrid', 'On-Site'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setModeFilter(mode)}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    modeFilter === mode
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {mode === 'All' ? ui.internships.allModes : mode}
                </button>
              ))}
            </div>

            <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer whitespace-nowrap">
              <input
                type="checkbox"
                checked={paidOnly}
                onChange={(e) => setPaidOnly(e.target.checked)}
                className="accent-emerald-700"
              />
              <span>{ui.internships.paidOnly}</span>
            </label>
          </div>
        </div>

        {/* Domain Filter Segmented Strip */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setDomainFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
              domainFilter === 'all'
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {ui.internships.allDomains}
          </button>
          {CAREER_DOMAINS.map((dom) => (
            <button
              key={dom.id}
              type="button"
              onClick={() => setDomainFilter(dom.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                domainFilter === dom.id
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {dom.shortName}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split: Internship Listings (7 cols) + AI Readiness Planner (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Listings Grid */}
        <div className="lg:col-span-7 space-y-4">
          {filteredInternships.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
              <p className="text-sm font-semibold text-slate-900">{ui.internships.noMatches}</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setDomainFilter('all');
                  setModeFilter('All');
                  setStageFilter('all');
                  setPaidOnly(false);
                }}
                className="px-4 py-2 rounded-lg text-xs font-medium bg-slate-900 text-white"
              >
                {ui.internships.resetFilters}
              </button>
            </div>
          ) : (
            filteredInternships.map((item) => {
              const matchesTarget = item.careerIds.includes(profile.targetCareerId);
              const tracked = trackedIds[item.id];
              return (
                <article
                  key={item.id}
                  className="bg-white border border-slate-200 rounded-xl p-6 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                    <span>
                      {item.region} · {item.workMode} · {item.duration}
                    </span>
                    <span className="font-mono text-slate-600 tabular-nums">
                      {item.intakeWindow}
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-display font-semibold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {item.organization} · {item.location}
                      </p>
                      {matchesTarget && (
                        <p className="text-xs font-medium text-emerald-700 mt-1">
                          {ui.internships.recommendedMatch} ({activeCareer.title})
                        </p>
                      )}
                    </div>

                    <div className="sm:text-right shrink-0">
                      <p className="text-sm font-mono font-semibold text-emerald-700 tabular-nums">
                        {item.stipendLabel}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5">{item.eligibilityStage}</p>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 space-y-1.5 text-xs">
                    <p className="text-slate-700">
                      <span className="font-semibold text-slate-900">
                        {ui.internships.skillsLabel}:
                      </span>{' '}
                      {item.requiredSkills.join(' · ')}
                    </p>
                    <p className="text-slate-600 leading-relaxed">
                      <span className="font-semibold text-slate-800">
                        {ui.internships.tipLabel}:
                      </span>{' '}
                      {item.deliverableTip}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProgramId(item.id)}
                      className="text-xs font-medium text-slate-700 hover:text-emerald-700 underline-offset-2 hover:underline"
                    >
                      {ui.internships.aiGenerateBtn} →
                    </button>

                    <button
                      type="button"
                      disabled={tracked}
                      onClick={() =>
                        handleTrackInternship(
                          item.id,
                          item.title,
                          item.organization,
                          item.intakeWindow,
                        )
                      }
                      className={`px-3.5 py-2 rounded-lg text-xs font-medium flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                        tracked
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-slate-900 text-white hover:bg-slate-800'
                      }`}
                    >
                      {tracked ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" />
                      )}
                      <span>{tracked ? ui.internships.trackedBtn : ui.internships.trackBtn}</span>
                    </button>
                  </div>
                </article>
              );
            })
          )}
        </div>

        {/* Right Column: Gemini AI Internship Prep & Cold Outreach Planner */}
        <aside className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5 lg:sticky lg:top-24">
          <div>
            <p className="text-xs font-mono text-emerald-700">{ui.internships.aiKicker}</p>
            <h3 className="text-lg font-display font-semibold text-slate-900 mt-0.5">
              {ui.internships.aiTitle}
            </h3>
          </div>

          <div className="space-y-3">
            <div>
              <label
                htmlFor="internship-ai-select"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                {ui.internships.aiProgramLabel}
              </label>
              <select
                id="internship-ai-select"
                value={selectedProgramId}
                onChange={(e) => setSelectedProgramId(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-emerald-600"
              >
                {INTERNSHIP_OPPORTUNITIES.map((op) => (
                  <option key={op.id} value={op.id}>
                    {op.title} ({op.organization})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="internship-skills-input"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                {ui.internships.aiSkillsLabel}
              </label>
              <input
                id="internship-skills-input"
                type="text"
                value={currentSkillsInput}
                onChange={(e) => setCurrentSkillsInput(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-600"
              />
            </div>

            <button
              type="button"
              disabled={loadingPlan}
              onClick={handleGeneratePlan}
              className="w-full py-2.5 px-4 rounded-lg text-xs font-medium bg-emerald-700 text-white hover:bg-emerald-800 disabled:opacity-60 flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>
                {loadingPlan ? ui.internships.aiGeneratingBtn : ui.internships.aiGenerateBtn}
              </span>
            </button>
          </div>

          {planError && (
            <p className="text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-lg p-3">
              {planError}
            </p>
          )}

          {loadingPlan && (
            <div className="border-t border-slate-200 pt-4 space-y-3 animate-pulse">
              <div className="h-4 bg-slate-100 rounded w-3/4" />
              <div className="h-3 bg-slate-100 rounded w-full" />
              <div className="h-3 bg-slate-100 rounded w-5/6" />
            </div>
          )}

          {aiPlan && !loadingPlan && (
            <div className="border-t border-slate-200 pt-4 space-y-4">
              <p className="text-xs text-slate-700 leading-relaxed font-medium">
                {aiPlan.readinessSummary}
              </p>

              {/* 2-Week Starter Project */}
              <div className="pt-3 border-t border-slate-100 space-y-1">
                <p className="text-xs font-semibold text-emerald-700">
                  {ui.internships.aiProjectLabel} · {aiPlan.starterProject?.duration}
                </p>
                <p className="text-sm font-semibold text-slate-900">
                  {aiPlan.starterProject?.title}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {aiPlan.starterProject?.whatToBuild}
                </p>
              </div>

              {/* Action Checklist */}
              <div className="pt-3 border-t border-slate-100 space-y-1.5">
                <p className="text-xs font-semibold text-slate-800">
                  {ui.internships.aiStepsLabel}
                </p>
                <ol className="space-y-1.5 text-xs text-slate-600 list-decimal list-inside">
                  {aiPlan.applicationChecklist?.map((step, i) => (
                    <li key={i} className="leading-relaxed">
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              {/* Cold Outreach Pitch */}
              <div className="pt-3 border-t border-slate-100 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-slate-800">
                    {ui.internships.aiPitchLabel}
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyPitch}
                    className="text-[11px] font-medium text-emerald-700 hover:text-emerald-800 flex items-center gap-1"
                  >
                    {copiedPitch ? (
                      <>
                        <Check className="w-3 h-3" />
                        <span>{ui.internships.copiedPitch}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>{ui.internships.copyPitch}</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-3 leading-relaxed whitespace-pre-line">
                  {aiPlan.coldOutreachDraft}
                </p>
              </div>

              {/* Add Milestone Button */}
              {aiPlan.milestoneTitle && (
                <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-slate-900">{aiPlan.milestoneTitle}</p>
                    <p className="text-[11px] font-mono text-slate-500">
                      {aiPlan.milestoneTimeframe}
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={trackedAiGoal}
                    onClick={() => {
                      onAddMilestone({
                        title: aiPlan.milestoneTitle,
                        dueLabel: aiPlan.milestoneTimeframe || 'Next 14 days',
                        category: 'Skills',
                        xpReward: 120,
                      });
                      setTrackedAiGoal(true);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 shrink-0 ${
                      trackedAiGoal
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : 'bg-slate-900 text-white hover:bg-slate-800'
                    }`}
                  >
                    {trackedAiGoal ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>{ui.internships.trackedBtn}</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        <span>{ui.internships.trackBtn}</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
