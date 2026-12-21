import {useMemo, useState} from 'react';
import {CheckCircle2, Sparkles, RotateCcw, ArrowRight} from 'lucide-react';
import {APTITUDE_QUESTIONS} from '../data/careerData';
import {UiStrings} from '../i18n/translations';
import {AiPsychometricReport, RiasecKey, RiasecScores, StudentProfileState} from '../types';
import {SkillAvatar3D} from './SkillAvatar3D';

interface AptitudeEngineProps {
  ui: UiStrings;
  profile: StudentProfileState;
  level: number;
  onUpdateProfile: (patch: Partial<StudentProfileState>, xpGain?: number) => void;
  onNavigateCompare: () => void;
}

const RIASEC_LABELS: Record<RiasecKey, {name: string; desc: string}> = {
  R: {name: 'Realistic (Builder)', desc: 'Hardware, labs, robotics & practical systems'},
  I: {name: 'Investigative (Analyst)', desc: 'Research, coding, diagnostics & problem-solving'},
  A: {name: 'Artistic (Creator)', desc: 'UX design, storytelling, visual & architectural craft'},
  S: {name: 'Social (Mentor)', desc: 'Teaching, clinical care, counseling & teamwork'},
  E: {name: 'Enterprising (Leader)', desc: 'Startups, pitching, management & growth'},
  C: {name: 'Conventional (Organizer)', desc: 'Finance, audit, precision data & structured ops'},
};

export function AptitudeEngine({
  ui,
  profile,
  level,
  onUpdateProfile,
  onNavigateCompare,
}: AptitudeEngineProps) {
  const riasecQuestions = useMemo(
    () => APTITUDE_QUESTIONS.filter((q) => q.type === 'riasec'),
    [],
  );
  const logicQuestions = useMemo(
    () => APTITUDE_QUESTIONS.filter((q) => q.type === 'logic'),
    [],
  );

  const [riasecAnswers, setRiasecAnswers] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    riasecQuestions.forEach((q) => {
      initial[q.id] = 3;
    });
    return initial;
  });
  const [logicAnswers, setLogicAnswers] = useState<Record<string, number>>({});
  const [showUrduPrompts, setShowUrduPrompts] = useState<boolean>(true);
  const [loadingAi, setLoadingAi] = useState<boolean>(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [submittedOnce, setSubmittedOnce] = useState<boolean>(profile.aptitudeCompleted);

  const computedRiasec = useMemo<RiasecScores>(() => {
    const sums: Record<RiasecKey, number> = {R: 0, I: 0, A: 0, S: 0, E: 0, C: 0};
    const counts: Record<RiasecKey, number> = {R: 0, I: 0, A: 0, S: 0, E: 0, C: 0};
    riasecQuestions.forEach((q) => {
      if (q.dimension) {
        sums[q.dimension] += riasecAnswers[q.id] ?? 3;
        counts[q.dimension] += 1;
      }
    });
    return {
      R: Math.round(((sums.R / Math.max(1, counts.R)) / 5) * 100),
      I: Math.round(((sums.I / Math.max(1, counts.I)) / 5) * 100),
      A: Math.round(((sums.A / Math.max(1, counts.A)) / 5) * 100),
      S: Math.round(((sums.S / Math.max(1, counts.S)) / 5) * 100),
      E: Math.round(((sums.E / Math.max(1, counts.E)) / 5) * 100),
      C: Math.round(((sums.C / Math.max(1, counts.C)) / 5) * 100),
    };
  }, [riasecAnswers, riasecQuestions]);

  const computedLogicScore = useMemo(() => {
    let correct = 0;
    logicQuestions.forEach((q) => {
      if (logicAnswers[q.id] === q.correctIndex) correct += 1;
    });
    return Math.round((correct / logicQuestions.length) * 100);
  }, [logicAnswers, logicQuestions]);

  const sortedHolland = useMemo(() => {
    return (Object.keys(computedRiasec) as RiasecKey[])
      .map((k) => ({key: k, val: computedRiasec[k]}))
      .sort((a, b) => b.val - a.val);
  }, [computedRiasec]);

  const hollandCode = sortedHolland
    .slice(0, 3)
    .map((x) => x.key)
    .join('');

  const handleSaveAndAnalyze = async (withAi: boolean) => {
    setSubmittedOnce(true);
    setAiError(null);

    const xpBonus = profile.aptitudeCompleted ? 40 : 200;
    onUpdateProfile(
      {
        riasecScores: computedRiasec,
        logicalScore: computedLogicScore,
        aptitudeCompleted: true,
      },
      xpBonus,
    );

    if (!withAi) return;

    setLoadingAi(true);
    try {
      const res = await fetch('/api/ai/psychometric-report', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          riasecScores: computedRiasec,
          logicalScore: computedLogicScore,
          languageMode: profile.languageMode,
          academicProfile: {
            grade: profile.currentGrade,
            matricPct: profile.matricPct,
            interPct: profile.interPct,
            favoriteSubjects: profile.favoriteSubjects,
            mathComfort: profile.mathComfort,
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Unable to generate AI psychometric report.');
      }
      onUpdateProfile({
        riasecScores: computedRiasec,
        logicalScore: computedLogicScore,
        aptitudeCompleted: true,
        aiReport: data as AiPsychometricReport,
      });
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'Failed to generate AI report.');
    } finally {
      setLoadingAi(false);
    }
  };

  const handleReset = () => {
    const resetMap: Record<string, number> = {};
    riasecQuestions.forEach((q) => {
      resetMap[q.id] = 3;
    });
    setRiasecAnswers(resetMap);
    setLogicAnswers({});
    setSubmittedOnce(false);
    setAiError(null);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-xs font-mono text-emerald-700">{ui.aptitude.kicker}</p>
          <h2 className="text-2xl md:text-3xl font-display font-semibold text-slate-900 mt-1">
            {ui.aptitude.title}
          </h2>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">{ui.aptitude.subtitle}</p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowUrduPrompts((v) => !v)}
            className="px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            {showUrduPrompts ? ui.aptitude.hideCaptions : ui.aptitude.showCaptions}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{ui.aptitude.reset}</span>
          </button>
        </div>
      </div>

      {/* Main Split: Assessment + Live 3D Skill Avatar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: RIASEC & Logical Questions */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
            <div className="px-6 py-4 flex items-center justify-between">
              <div>
                <h3 className="text-base font-display font-semibold text-slate-900">
                  {ui.aptitude.partA}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">{ui.aptitude.partADesc}</p>
              </div>
              <span className="text-xs font-mono text-emerald-700">{ui.aptitude.liveSynced}</span>
            </div>

            {riasecQuestions.map((q, idx) => {
              const val = riasecAnswers[q.id] ?? 3;
              return (
                <div key={q.id} className="px-6 py-4 space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-slate-900">
                        <span className="font-mono text-xs text-slate-400 mr-2">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        {q.promptEn}
                      </p>
                      {showUrduPrompts && (
                        <p className="text-xs text-slate-500 pl-6">{q.promptUr}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 pl-6">
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <button
                        key={rating}
                        type="button"
                        onClick={() => setRiasecAnswers((prev) => ({...prev, [q.id]: rating}))}
                        className={`w-10 h-9 rounded-md text-xs font-mono font-semibold border transition-colors ${
                          val === rating
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {rating}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Part B: Logical & Quantitative Puzzles */}
          <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
            <div className="px-6 py-4 flex items-center justify-between">
              <div>
                <h3 className="text-base font-display font-semibold text-slate-900">
                  {ui.aptitude.partB}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">{ui.aptitude.partBDesc}</p>
              </div>
              {submittedOnce && (
                <span className="text-xs font-mono font-semibold text-emerald-700 tabular-nums">
                  {ui.aptitude.score}: {computedLogicScore}%
                </span>
              )}
            </div>

            {logicQuestions.map((q, idx) => {
              const selected = logicAnswers[q.id];
              return (
                <div key={q.id} className="px-6 py-4 space-y-3">
                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      <span className="font-mono text-xs text-slate-400 mr-2">L{idx + 1}.</span>
                      {q.promptEn}
                    </p>
                    {showUrduPrompts && <p className="text-xs text-slate-500 mt-1">{q.promptUr}</p>}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options?.map((opt, optIdx) => {
                      const isPicked = selected === optIdx;
                      const isCorrect = q.correctIndex === optIdx;
                      let stateCls =
                        'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100';
                      if (submittedOnce) {
                        if (isCorrect) {
                          stateCls = 'bg-emerald-50 text-emerald-900 border-emerald-400';
                        } else if (isPicked && !isCorrect) {
                          stateCls = 'bg-rose-50 text-rose-900 border-rose-300';
                        }
                      } else if (isPicked) {
                        stateCls = 'bg-slate-900 text-white border-slate-900';
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setLogicAnswers((prev) => ({...prev, [q.id]: optIdx}))}
                          className={`px-3.5 py-2.5 rounded-lg text-xs font-medium border text-left transition-colors ${stateCls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Submit Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => handleSaveAndAnalyze(false)}
              className="px-4 py-2.5 rounded-lg text-xs font-medium border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              <span>{ui.aptitude.saveScores}</span>
            </button>

            <button
              type="button"
              disabled={loadingAi}
              onClick={() => handleSaveAndAnalyze(true)}
              className="px-5 py-2.5 rounded-lg text-xs font-medium bg-emerald-700 text-white hover:bg-emerald-800 disabled:opacity-60 flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-4 h-4" />
              <span>
                {loadingAi ? ui.aptitude.generatingReport : ui.aptitude.generateReport}
              </span>
            </button>
          </div>

          {aiError && (
            <div className="p-4 rounded-xl border border-amber-300 bg-amber-50 text-amber-950 text-xs">
              <p className="font-semibold">AI Report Unavailable</p>
              <p className="mt-1">{aiError}</p>
            </div>
          )}
        </div>

        {/* Right: 3D Skill Avatar & Live RIASEC Readout + AI Report */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-mono text-emerald-700">
                  {ui.aptitude.hollandCode}: {hollandCode} · {ui.toolbar.level} {level}
                </p>
                <h3 className="text-lg font-display font-semibold text-slate-900">
                  {ui.aptitude.radarTitle}
                </h3>
              </div>
              <span className="text-xs font-mono text-slate-500 tabular-nums">{profile.xp} XP</span>
            </div>

            <div dir="ltr" className="h-[260px] w-full">
              <SkillAvatar3D scores={computedRiasec} level={level} />
            </div>

            <div className="space-y-2.5">
              {sortedHolland.map((item) => (
                <div key={item.key} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-800">
                      {RIASEC_LABELS[item.key].name}
                    </span>
                    <span className="font-mono font-semibold text-slate-900 tabular-nums">
                      {item.val}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-600 rounded-full transition-all"
                      style={{width: `${item.val}%`}}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Gemini AI Psychometric Report */}
          {profile.aiReport && (
            <div className="bg-white border border-emerald-200 rounded-xl p-6 space-y-5">
              <div>
                <p className="text-xs font-mono text-emerald-700">
                  AI Archetype · {profile.aiReport.hollandCode}
                </p>
                <h3 className="text-xl font-display font-semibold text-slate-900 mt-1">
                  {profile.aiReport.archetypeTitle}
                </h3>
                <p className="text-sm text-slate-700 mt-2 leading-relaxed">
                  {profile.aiReport.executiveSummary}
                </p>
                {profile.aiReport.romanUrduSummary && (
                  <p className="text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-lg p-3 mt-3">
                    <span className="font-semibold">Roman Urdu Summary: </span>
                    {profile.aiReport.romanUrduSummary}
                  </p>
                )}
              </div>

              <div className="divide-y divide-slate-200 border-t border-slate-200">
                {profile.aiReport.topCareers?.map((c, idx) => (
                  <div key={`${c.title}-${idx}`} className="py-4 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-sm font-semibold text-slate-900">
                        0{idx + 1}. {c.title}
                      </h4>
                      <span className="text-xs font-mono font-semibold text-emerald-700 tabular-nums">
                        {c.matchScore}% Match
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">{c.whyItFits}</p>
                    <p className="text-xs text-slate-500">
                      {c.recommendedDegree} · {c.topPakistaniUnis?.join(', ')}
                    </p>
                    <p className="text-xs font-medium text-slate-800">Next: {c.immediateAction}</p>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={onNavigateCompare}
                className="w-full py-2.5 px-4 rounded-lg text-xs font-medium bg-slate-900 text-white hover:bg-slate-800 flex items-center justify-center gap-2"
              >
                <span>{ui.aptitude.compareBuild}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
