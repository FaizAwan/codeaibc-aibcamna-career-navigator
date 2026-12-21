import {useEffect, useMemo, useState} from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {CAREER_PROFILES} from '../data/careerData';
import {INTERVIEW_QUESTION_BANK} from '../data/interviewData';
import {UiStrings} from '../i18n/translations';
import {
  InterviewFocus,
  InterviewPromptItem,
  InterviewTrack,
  StudentProfileState,
} from '../types';

interface InterviewPracticeProps {
  ui: UiStrings;
  profile: StudentProfileState;
  onAwardXp: (xp: number) => void;
  onNavigateInternships: () => void;
  onNavigateCounselor: () => void;
}

interface ActiveQuestionState {
  id: string;
  targetLabel: string;
  questionText: string;
  panelLookingFor: string;
  isAiGenerated?: boolean;
  bankItem?: InterviewPromptItem;
}

interface InterviewFeedback {
  scoreOutOf10: number;
  clarityScore: number;
  relevanceScore: number;
  confidenceScore: number;
  verdictHeadline: string;
  whatWorked: string[];
  improvements: string[];
  modelSampleAnswer: string;
  followUpQuestion: string;
}

const DEFAULT_TIMER_SECONDS = 120;

export function InterviewPractice({
  ui,
  profile,
  onAwardXp,
  onNavigateInternships,
  onNavigateCounselor,
}: InterviewPracticeProps) {
  const [track, setTrack] = useState<InterviewTrack>('admission');
  const [focus, setFocus] = useState<InterviewFocus>('mixed');
  const [selectedCareerId, setSelectedCareerId] = useState<string>(profile.targetCareerId);

  const [customAiQuestion, setCustomAiQuestion] = useState<ActiveQuestionState | null>(null);
  const [selectedBankId, setSelectedBankId] = useState<string>(INTERVIEW_QUESTION_BANK[0].id);

  const [answerText, setAnswerText] = useState('');
  const [practicedCount, setPracticedCount] = useState(0);

  // 2-minute countdown timer
  const [secondsLeft, setSecondsLeft] = useState(DEFAULT_TIMER_SECONDS);
  const [timerRunning, setTimerRunning] = useState(false);

  // AI states
  const [loadingQuestion, setLoadingQuestion] = useState(false);
  const [loadingFeedback, setLoadingFeedback] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<InterviewFeedback | null>(null);

  const selectedCareer =
    CAREER_PROFILES.find((c) => c.id === selectedCareerId) ?? CAREER_PROFILES[0];

  const filteredQuestions = useMemo(() => {
    return INTERVIEW_QUESTION_BANK.filter((q) => {
      if (q.track !== track) return false;
      if (focus !== 'mixed' && q.focus !== focus) return false;
      return true;
    });
  }, [track, focus]);

  // Keep selectedBankId valid when track/focus changes
  useEffect(() => {
    if (filteredQuestions.length > 0 && !filteredQuestions.some((q) => q.id === selectedBankId)) {
      setSelectedBankId(filteredQuestions[0].id);
      setCustomAiQuestion(null);
      setFeedback(null);
      setErrorMsg(null);
    }
  }, [filteredQuestions, selectedBankId]);

  useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning]);

  const activeQuestion: ActiveQuestionState = useMemo(() => {
    if (customAiQuestion) return customAiQuestion;
    const bankItem =
      filteredQuestions.find((q) => q.id === selectedBankId) ??
      filteredQuestions[0] ??
      INTERVIEW_QUESTION_BANK[0];
    return {
      id: bankItem.id,
      targetLabel: bankItem.targetLabel,
      questionText: profile.languageMode === 'english' ? bankItem.questionEn : bankItem.questionUr,
      panelLookingFor: bankItem.panelLookingFor,
      bankItem,
    };
  }, [customAiQuestion, filteredQuestions, selectedBankId, profile.languageMode]);

  const trackOptions: Array<{id: InterviewTrack; label: string}> = [
    {id: 'admission', label: ui.interview.trackAdmission},
    {id: 'scholarship', label: ui.interview.trackScholarship},
    {id: 'internship', label: ui.interview.trackInternship},
    {id: 'job', label: ui.interview.trackJob},
  ];

  const focusOptions: Array<{id: InterviewFocus; label: string}> = [
    {id: 'mixed', label: ui.interview.focusMixed},
    {id: 'behavioral', label: ui.interview.focusBehavioral},
    {id: 'technical', label: ui.interview.focusTechnical},
  ];

  const formattedTimer = useMemo(() => {
    const mins = Math.floor(secondsLeft / 60);
    const secs = secondsLeft % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }, [secondsLeft]);

  const handleSelectBankQuestion = (item: InterviewPromptItem) => {
    setSelectedBankId(item.id);
    setCustomAiQuestion(null);
    setFeedback(null);
    setErrorMsg(null);
    setTimerRunning(false);
    setSecondsLeft(DEFAULT_TIMER_SECONDS);
  };

  const handleGenerateAiQuestion = async () => {
    setLoadingQuestion(true);
    setErrorMsg(null);
    setFeedback(null);
    try {
      const res = await fetch('/api/ai/interview-coach', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          action: 'question',
          track,
          focus,
          targetCareer: `${selectedCareer.title} (${selectedCareer.degreeName})`,
          currentStage: profile.currentGrade,
          languageMode: profile.languageMode,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not generate AI interview question.');
      }
      setCustomAiQuestion({
        id: `ai-q-${Date.now()}`,
        targetLabel: data.targetLabel || selectedCareer.title,
        questionText: data.questionText || '',
        panelLookingFor: data.panelLookingFor || '',
        isAiGenerated: true,
      });
      setAnswerText('');
      setTimerRunning(false);
      setSecondsLeft(DEFAULT_TIMER_SECONDS);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to generate question.');
    } finally {
      setLoadingQuestion(false);
    }
  };

  const handleEvaluateAnswer = async () => {
    if (!answerText.trim()) return;
    setLoadingFeedback(true);
    setErrorMsg(null);
    setTimerRunning(false);
    try {
      const res = await fetch('/api/ai/interview-coach', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          action: 'evaluate',
          track,
          focus,
          targetCareer: `${selectedCareer.title} (${selectedCareer.degreeName})`,
          currentStage: profile.currentGrade,
          questionText: activeQuestion.questionText,
          userAnswer: answerText.trim(),
          languageMode: profile.languageMode,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not evaluate answer.');
      }
      setFeedback(data as InterviewFeedback);
      setPracticedCount((prev) => prev + 1);
      onAwardXp(40);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Evaluation failed.');
    } finally {
      setLoadingFeedback(false);
    }
  };

  const handlePracticeFollowUp = () => {
    if (!feedback?.followUpQuestion) return;
    setCustomAiQuestion({
      id: `followup-${Date.now()}`,
      targetLabel: activeQuestion.targetLabel,
      questionText: feedback.followUpQuestion,
      panelLookingFor:
        'Direct follow-up proof: stay concrete, defend your reasoning calmly, and connect back to measurable results.',
      isAiGenerated: true,
    });
    setAnswerText('');
    setFeedback(null);
    setErrorMsg(null);
    setTimerRunning(false);
    setSecondsLeft(DEFAULT_TIMER_SECONDS);
  };

  const scoreBarWidth = (val: number) => `${Math.min(100, Math.max(0, (val || 0) * 10))}%`;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-emerald-700">{ui.interview.kicker}</p>
          <h2 className="text-2xl md:text-3xl font-display font-semibold text-slate-900 mt-1">
            {ui.interview.title}
          </h2>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">{ui.interview.subtitle}</p>
        </div>

        <div className="flex items-center gap-2 shrink-0 self-start md:self-auto">
          <button
            type="button"
            onClick={onNavigateInternships}
            className="px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-300 text-slate-700 bg-white hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            {ui.nav.internships}
          </button>
          <button
            type="button"
            onClick={onNavigateCounselor}
            className="px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-300 text-slate-700 bg-white hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            {ui.nav.counselor}
          </button>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Track Setup & Question Bank */}
        <aside className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          {/* Track Tabs */}
          <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-lg">
            {trackOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setTrack(opt.id)}
                className={`px-3 py-2 rounded-md text-xs font-medium transition-colors text-center whitespace-nowrap ${
                  track === opt.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Focus Filter + Target Career */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {focusOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFocus(opt.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                    focus === opt.id
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div>
              <label
                htmlFor="interview-target-career"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                {ui.interview.targetLabel}
              </label>
              <select
                id="interview-target-career"
                value={selectedCareerId}
                onChange={(e) => setSelectedCareerId(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-emerald-600"
              >
                {CAREER_PROFILES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title} ({c.degreeName})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Question Bank List */}
          <div className="pt-3 border-t border-slate-200 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-slate-800">{ui.interview.questionBankLabel}</p>
              <span className="text-[11px] font-mono text-slate-500 tabular-nums">
                {ui.interview.practicedLabel}: {practicedCount}
              </span>
            </div>

            <div className="space-y-2">
              {filteredQuestions.map((item) => {
                const isActive = !customAiQuestion && activeQuestion.id === item.id;
                const displayQ =
                  profile.languageMode === 'english' ? item.questionEn : item.questionUr;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectBankQuestion(item)}
                    className={`w-full text-start p-3.5 rounded-lg border transition-colors space-y-1.5 ${
                      isActive
                        ? 'border-emerald-700 bg-emerald-50/40'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <p className="text-[11px] font-mono text-slate-500">
                      {item.targetLabel} · {item.focus === 'technical' ? 'Technical' : 'Behavioral'}
                    </p>
                    <p className="text-xs font-medium text-slate-900 leading-relaxed line-clamp-3">
                      {displayQ}
                    </p>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              disabled={loadingQuestion}
              onClick={handleGenerateAiQuestion}
              className="w-full py-2.5 px-4 rounded-lg text-xs font-medium bg-emerald-700 text-white hover:bg-emerald-800 disabled:opacity-60 flex items-center justify-center gap-2 mt-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>
                {loadingQuestion ? ui.interview.generatingAiQ : ui.interview.generateAiQ}
              </span>
            </button>
          </div>
        </aside>

        {/* Right Column: Active Mock Stage, Timer, Answer Box & AI Rubric */}
        <section className="lg:col-span-7 space-y-6">
          {/* Active Question + Response Composer Card */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="text-xs text-slate-500">
                <span className="font-mono text-emerald-700 font-medium">
                  {activeQuestion.targetLabel}
                </span>
                {' · '}
                <span>{selectedCareer.title}</span>
              </div>

              {/* 2-Minute Countdown Timer */}
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-slate-500" />
                <span className="text-xs text-slate-500 hidden sm:inline">
                  {ui.interview.timerLabel}
                </span>
                <span
                  className={`text-sm font-mono font-semibold tabular-nums px-2 py-0.5 rounded ${
                    secondsLeft <= 20 && secondsLeft > 0
                      ? 'text-amber-700 bg-amber-50'
                      : 'text-slate-900 bg-slate-100'
                  }`}
                >
                  {formattedTimer}
                </span>
                <button
                  type="button"
                  onClick={() => setTimerRunning((prev) => !prev)}
                  aria-label={timerRunning ? 'Pause timer' : ui.interview.startTimer}
                  className="p-1.5 rounded-md border border-slate-200 text-slate-700 hover:bg-slate-50"
                >
                  {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTimerRunning(false);
                    setSecondsLeft(DEFAULT_TIMER_SECONDS);
                  }}
                  aria-label={ui.interview.resetTimer}
                  className="p-1.5 rounded-md border border-slate-200 text-slate-700 hover:bg-slate-50"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Active Question Prompt */}
            <div className="space-y-2.5">
              <h3 className="text-lg md:text-xl font-display font-semibold text-slate-900 leading-snug">
                “{activeQuestion.questionText}”
              </h3>
              {activeQuestion.panelLookingFor && (
                <p className="text-xs text-slate-600 leading-relaxed">
                  <span className="font-semibold text-slate-800">
                    {ui.interview.lookingForLabel}:
                  </span>{' '}
                  {activeQuestion.panelLookingFor}
                </p>
              )}
            </div>

            {/* Answer Composer */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="interview-answer-box" className="font-semibold text-slate-800">
                  {ui.interview.answerLabel}
                </label>
                <span className="font-mono text-slate-400 tabular-nums">
                  {answerText.trim() ? answerText.trim().split(/\s+/).length : 0} words
                </span>
              </div>

              <textarea
                id="interview-answer-box"
                rows={6}
                value={answerText}
                onChange={(e) => setAnswerText(e.target.value)}
                placeholder={ui.interview.answerPlaceholder}
                className="w-full p-3.5 text-sm text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-600 leading-relaxed"
              />

              <div className="flex items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setAnswerText('');
                    setFeedback(null);
                    setErrorMsg(null);
                  }}
                  className="text-xs text-slate-500 hover:text-slate-800"
                >
                  {ui.interview.resetTimer}
                </button>

                <button
                  type="button"
                  disabled={loadingFeedback || !answerText.trim()}
                  onClick={handleEvaluateAnswer}
                  className="px-4 py-2.5 rounded-lg text-xs font-medium bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-50 flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>
                    {loadingFeedback ? ui.interview.evaluating : ui.interview.submitFeedback}
                  </span>
                </button>
              </div>
            </div>

            {errorMsg && (
              <p className="text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-lg p-3">
                {errorMsg}
              </p>
            )}
          </div>

          {/* Loading Skeleton */}
          {loadingFeedback && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 animate-pulse">
              <div className="h-5 bg-slate-100 rounded w-1/2" />
              <div className="grid grid-cols-3 gap-3">
                <div className="h-12 bg-slate-100 rounded" />
                <div className="h-12 bg-slate-100 rounded" />
                <div className="h-12 bg-slate-100 rounded" />
              </div>
              <div className="h-20 bg-slate-100 rounded" />
            </div>
          )}

          {/* Structured Gemini AI Rubric Feedback Card */}
          {feedback && !loadingFeedback && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div>
                  <p className="text-xs font-mono text-emerald-700">{ui.interview.overallScore}</p>
                  <h4 className="text-lg font-display font-semibold text-slate-900 mt-0.5">
                    {feedback.verdictHeadline}
                  </h4>
                </div>
                <div className="shrink-0 sm:text-right">
                  <span className="text-3xl font-mono font-bold text-emerald-700 tabular-nums">
                    {feedback.scoreOutOf10}
                  </span>
                  <span className="text-sm font-mono text-slate-400">/10</span>
                </div>
              </div>

              {/* 3 Sub-Scores */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  {label: ui.interview.clarityLabel, val: feedback.clarityScore},
                  {label: ui.interview.relevanceLabel, val: feedback.relevanceScore},
                  {label: ui.interview.confidenceLabel, val: feedback.confidenceScore},
                ].map((metric) => (
                  <div key={metric.label} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-700">{metric.label}</span>
                      <span className="font-mono font-semibold text-slate-900 tabular-nums">
                        {metric.val}/10
                      </span>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-700 rounded-full transition-all duration-300"
                        style={{width: scoreBarWidth(metric.val)}}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Strengths & Improvements */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2 border-t border-slate-100">
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-emerald-700">
                    {ui.interview.whatWorkedLabel}
                  </p>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {feedback.whatWorked?.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2 leading-relaxed">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-semibold text-slate-800">
                    {ui.interview.improvementsLabel}
                  </p>
                  <ul className="space-y-1.5 text-xs text-slate-700 list-disc list-inside">
                    {feedback.improvements?.map((point, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Upgraded Model Sample Answer */}
              <div className="pt-3 border-t border-slate-100 space-y-1.5">
                <p className="text-xs font-semibold text-slate-800">
                  {ui.interview.sampleAnswerLabel}
                </p>
                <p className="text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-3.5 leading-relaxed whitespace-pre-line">
                  {feedback.modelSampleAnswer}
                </p>
              </div>

              {/* Likely Follow-Up Question */}
              {feedback.followUpQuestion && (
                <div className="pt-3 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <p className="text-xs font-semibold text-emerald-700">
                      {ui.interview.followUpLabel}
                    </p>
                    <p className="text-xs text-slate-800 leading-relaxed">
                      “{feedback.followUpQuestion}”
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handlePracticeFollowUp}
                    className="px-3.5 py-2 rounded-lg text-xs font-medium bg-emerald-700 text-white hover:bg-emerald-800 flex items-center gap-1.5 whitespace-nowrap shrink-0 self-start sm:self-auto"
                  >
                    <span>{ui.interview.practiceFollowUp}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
