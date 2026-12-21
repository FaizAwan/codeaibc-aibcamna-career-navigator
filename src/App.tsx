import {useEffect, useMemo, useState} from 'react';
import {DEFAULT_STUDENT_PROFILE} from './data/careerData';
import {getUiStrings} from './i18n/translations';
import {LanguageMode, MilestoneItem, ModuleTab, StudentProfileState} from './types';
import {CareerGalaxy3D} from './components/CareerGalaxy3D';
import {StreamSelector} from './components/StreamSelector';
import {AptitudeEngine} from './components/AptitudeEngine';
import {MeritSubView, UniMeritPortal} from './components/UniMeritPortal';
import {CareerCompareRoadmap} from './components/CareerCompareRoadmap';
import {CounselorChat} from './components/CounselorChat';
import {SalaryPredictor} from './components/SalaryPredictor';
import {InternshipHub} from './components/InternshipHub';
import {InterviewPractice} from './components/InterviewPractice';

const STORAGE_KEY = 'career_navigator_profile_v1';

export default function App() {
  const [activeTab, setActiveTab] = useState<ModuleTab>('galaxy');
  const [meritSubView, setMeritSubView] = useState<MeritSubView>('merit');
  const [counselorDraft, setCounselorDraft] = useState<string>('');
  const [profile, setProfile] = useState<StudentProfileState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        const rawLang = parsed.languageMode;
        const normalizedLang: LanguageMode =
          rawLang === 'urdu' || rawLang === 'roman_urdu' || rawLang === 'english'
            ? rawLang
            : rawLang === 'bilingual'
              ? 'roman_urdu'
              : 'english';
        return {...DEFAULT_STUDENT_PROFILE, ...parsed, languageMode: normalizedLang};
      }
    } catch {
      // ignore invalid storage
    }
    return DEFAULT_STUDENT_PROFILE;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // ignore quota errors
    }
  }, [profile]);

  const ui = useMemo(() => getUiStrings(profile.languageMode), [profile.languageMode]);
  const isRtl = profile.languageMode === 'urdu';

  const navItems = useMemo<Array<{id: ModuleTab; label: string}>>(
    () => [
      {id: 'galaxy', label: ui.nav.galaxy},
      {id: 'stream', label: ui.nav.stream},
      {id: 'aptitude', label: ui.nav.aptitude},
      {id: 'merit', label: ui.nav.merit},
      {id: 'salary', label: ui.nav.salary},
    ],
    [ui],
  );

  const studentLevel = useMemo(() => {
    return Math.min(5, Math.max(1, Math.floor(profile.xp / 200) + 1));
  }, [profile.xp]);

  const levelTitle = useMemo(() => {
    if (profile.languageMode === 'urdu') {
      const urduTitles = ['متلاشی', 'راہنما', 'منصوبہ ساز', 'اسکالر', 'نیویگیٹر'];
      return urduTitles[studentLevel - 1] ?? 'متلاشی';
    }
    const titles = ['Explorer', 'Pathfinder', 'Strategist', 'Scholar', 'Navigator'];
    return titles[studentLevel - 1] ?? 'Explorer';
  }, [studentLevel, profile.languageMode]);

  const handleUpdateProfile = (patch: Partial<StudentProfileState>, xpGain = 0) => {
    setProfile((prev) => ({
      ...prev,
      ...patch,
      xp: prev.xp + xpGain,
    }));
  };

  const handleAddMilestone = (item: Omit<MilestoneItem, 'id' | 'completed'>) => {
    setProfile((prev) => {
      const alreadyExists = prev.milestones.some(
        (m) => m.title.toLowerCase() === item.title.toLowerCase(),
      );
      if (alreadyExists) return prev;
      return {
        ...prev,
        milestones: [
          {
            ...item,
            id: `m-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            completed: false,
          },
          ...prev.milestones,
        ],
      };
    });
  };

  const handleToggleMilestone = (id: string) => {
    setProfile((prev) => {
      let xpDelta = 0;
      const updated = prev.milestones.map((m) => {
        if (m.id !== id) return m;
        const nextDone = !m.completed;
        xpDelta = nextDone ? m.xpReward : -m.xpReward;
        return {...m, completed: nextDone};
      });
      return {
        ...prev,
        milestones: updated,
        xp: Math.max(0, prev.xp + xpDelta),
      };
    });
  };

  const handleDeleteMilestone = (id: string) => {
    setProfile((prev) => ({
      ...prev,
      milestones: prev.milestones.filter((m) => m.id !== id),
    }));
  };

  const handleGoToCounselor = (prefillPrompt: string) => {
    setCounselorDraft(prefillPrompt);
    setActiveTab('counselor');
  };

  const handleChangeLanguageMode = (mode: LanguageMode) => {
    setProfile((prev) => ({...prev, languageMode: mode}));
  };

  const pendingMilestonesCount = profile.milestones.filter((m) => !m.completed).length;

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element Brand Wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('galaxy')}
            className="text-lg font-display font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {ui.brand}
          </button>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            {navItems.map((item) => {
              const active =
                activeTab === item.id ||
                (item.id === 'salary' &&
                  (activeTab === 'compare' || activeTab === 'internships'));
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`py-5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'border-emerald-700 text-slate-900 font-semibold'
                      : 'border-transparent hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary CTA button */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('counselor')}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'counselor'
                  ? 'bg-emerald-700 text-white'
                  : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              {ui.nav.counselor}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Strip */}
        <div className="md:hidden border-t border-slate-100 px-4 py-2 flex items-center gap-2 overflow-x-auto">
          {navItems.map((item) => {
            const active =
              activeTab === item.id ||
              (item.id === 'salary' &&
                (activeTab === 'compare' || activeTab === 'internships'));
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 ${
                  active ? 'bg-slate-900 text-white' : 'text-slate-600 bg-slate-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Workspace Summary Toolbar + Global Language Switcher */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-2.5 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center gap-3 text-slate-600">
            <span className="font-semibold text-slate-900">{profile.name}</span>
            <span aria-hidden="true">·</span>
            <select
              value={profile.currentGrade}
              onChange={(e) =>
                handleUpdateProfile({
                  currentGrade: e.target.value as StudentProfileState['currentGrade'],
                })
              }
              aria-label="Academic stage"
              className="bg-transparent font-medium text-slate-800 border-b border-slate-300 focus:outline-none py-0.5"
            >
              <option value="9th / 10th Matric">9th / 10th Matric</option>
              <option value="11th / 12th Inter">11th / 12th Inter</option>
              <option value="O / A-Levels">O / A-Levels</option>
              <option value="University Student">University Student</option>
              <option value="Graduate">Graduate</option>
            </select>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              {ui.toolbar.matric} {profile.matricPct}% / {ui.toolbar.inter} {profile.interPct}%
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-slate-600">
            <button
              type="button"
              onClick={() => {
                setMeritSubView('fees');
                setActiveTab('merit');
              }}
              className={`font-medium whitespace-nowrap shrink-0 transition-colors ${
                activeTab === 'merit' && meritSubView === 'fees'
                  ? 'text-emerald-700 font-semibold'
                  : 'hover:text-slate-900'
              }`}
            >
              {ui.merit.tabFees}
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setActiveTab('internships')}
              className={`font-medium whitespace-nowrap shrink-0 transition-colors ${
                activeTab === 'internships'
                  ? 'text-emerald-700 font-semibold'
                  : 'hover:text-slate-900'
              }`}
            >
              {ui.nav.internships}
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setActiveTab('interview')}
              className={`font-medium whitespace-nowrap shrink-0 transition-colors ${
                activeTab === 'interview'
                  ? 'text-emerald-700 font-semibold'
                  : 'hover:text-slate-900'
              }`}
            >
              {ui.nav.interview}
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setActiveTab('compare')}
              className="hover:text-slate-900 font-medium whitespace-nowrap shrink-0"
            >
              {ui.toolbar.pendingMilestones}:{' '}
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                {pendingMilestonesCount}
              </span>
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setActiveTab('aptitude')}
              className="hover:text-slate-900 font-medium whitespace-nowrap shrink-0"
            >
              {ui.toolbar.level} {studentLevel} {levelTitle} ·{' '}
              <span className="font-mono font-semibold text-emerald-700 tabular-nums">
                {profile.xp} XP
              </span>
            </button>
            <span aria-hidden="true">·</span>
            {/* Global English / اردو / Roman Urdu Switcher */}
            <div className="flex items-center gap-1 p-0.5 bg-slate-100 rounded-md">
              {(
                [
                  {id: 'english', label: 'English'},
                  {id: 'urdu', label: 'اردو'},
                  {id: 'roman_urdu', label: 'Roman Urdu'},
                ] as const
              ).map((lang) => (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => handleChangeLanguageMode(lang.id)}
                  className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                    profile.languageMode === lang.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Module Viewport */}
      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 md:px-8 py-8">
        {activeTab === 'galaxy' && (
          <CareerGalaxy3D
            ui={ui}
            selectedCareerId={profile.targetCareerId}
            onSelectCareer={(careerId) => handleUpdateProfile({targetCareerId: careerId})}
            onNavigateModule={(tab) => setActiveTab(tab)}
          />
        )}

        {activeTab === 'stream' && (
          <StreamSelector
            ui={ui}
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onGoToCounselor={handleGoToCounselor}
          />
        )}

        {activeTab === 'aptitude' && (
          <AptitudeEngine
            ui={ui}
            profile={profile}
            level={studentLevel}
            onUpdateProfile={handleUpdateProfile}
            onNavigateCompare={() => setActiveTab('compare')}
          />
        )}

        {activeTab === 'merit' && (
          <UniMeritPortal
            ui={ui}
            profile={profile}
            subView={meritSubView}
            onChangeSubView={setMeritSubView}
            onUpdateProfile={handleUpdateProfile}
            onAddMilestone={handleAddMilestone}
          />
        )}

        {activeTab === 'salary' && (
          <SalaryPredictor
            ui={ui}
            profile={profile}
            onSelectCareer={(id) => handleUpdateProfile({targetCareerId: id})}
            onAddMilestone={handleAddMilestone}
            onNavigateCompare={() => setActiveTab('compare')}
            onNavigateInternships={() => setActiveTab('internships')}
          />
        )}

        {activeTab === 'internships' && (
          <InternshipHub
            ui={ui}
            profile={profile}
            onAddMilestone={handleAddMilestone}
            onNavigateSalary={() => setActiveTab('salary')}
            onNavigateCompare={() => setActiveTab('compare')}
            onNavigateInterview={() => setActiveTab('interview')}
          />
        )}

        {activeTab === 'interview' && (
          <InterviewPractice
            ui={ui}
            profile={profile}
            onAwardXp={(xp) => handleUpdateProfile({}, xp)}
            onNavigateInternships={() => setActiveTab('internships')}
            onNavigateCounselor={() => setActiveTab('counselor')}
          />
        )}

        {activeTab === 'compare' && (
          <CareerCompareRoadmap
            ui={ui}
            profile={profile}
            onSelectCareer={(id) => handleUpdateProfile({targetCareerId: id})}
            onToggleMilestone={handleToggleMilestone}
            onAddMilestone={handleAddMilestone}
            onDeleteMilestone={handleDeleteMilestone}
            onNavigateSalary={() => setActiveTab('salary')}
            onNavigateInternships={() => setActiveTab('internships')}
          />
        )}

        {activeTab === 'counselor' && (
          <CounselorChat
            ui={ui}
            profile={profile}
            initialDraft={counselorDraft}
            onClearDraft={() => setCounselorDraft('')}
            onChangeLanguageMode={handleChangeLanguageMode}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white mt-auto">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>{ui.toolbar.footerTag}</span>
          <button
            type="button"
            onClick={() => {
              localStorage.removeItem(STORAGE_KEY);
              setProfile(DEFAULT_STUDENT_PROFILE);
            }}
            className="text-slate-500 hover:text-slate-800 underline-offset-2 hover:underline"
          >
            {ui.toolbar.resetProfile}
          </button>
        </div>
      </footer>
    </div>
  );
}
