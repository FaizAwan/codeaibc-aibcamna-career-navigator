import {useMemo, useState} from 'react';
import {Check, ArrowRight, BookOpen} from 'lucide-react';
import {INTER_STREAMS} from '../data/careerData';
import {UiStrings} from '../i18n/translations';
import {InterStream, StudentProfileState} from '../types';

interface StreamSelectorProps {
  ui: UiStrings;
  profile: StudentProfileState;
  onUpdateProfile: (patch: Partial<StudentProfileState>, xpGain?: number) => void;
  onGoToCounselor: (prefillPrompt: string) => void;
}

const SUBJECT_OPTIONS = [
  'Mathematics',
  'Computer Science',
  'Physics',
  'Biology',
  'Chemistry',
  'Accounting / Business',
  'English / Writing',
  'Arts & Design',
];

const INCLINATION_OPTIONS = [
  {id: 'tech', label: 'Software, AI & Tech'},
  {id: 'med', label: 'Medicine & Healthcare'},
  {id: 'eng', label: 'Engineering & Hardware'},
  {id: 'biz', label: 'Business, CA & FinTech'},
  {id: 'creative', label: 'Design, Law & Media'},
] as const;

export function StreamSelector({
  ui,
  profile,
  onUpdateProfile,
  onGoToCounselor,
}: StreamSelectorProps) {
  const [matricPct, setMatricPct] = useState<number>(profile.matricPct);
  const [favSubjects, setFavSubjects] = useState<string[]>(profile.favoriteSubjects);
  const [mathComfort, setMathComfort] = useState<StudentProfileState['mathComfort']>(
    profile.mathComfort,
  );
  const [inclination, setInclination] = useState<'tech' | 'med' | 'eng' | 'biz' | 'creative'>(
    'tech',
  );
  const [savedNotice, setSavedNotice] = useState(false);

  const toggleSubject = (sub: string) => {
    setFavSubjects((prev) =>
      prev.includes(sub) ? prev.filter((s) => s !== sub) : [...prev, sub],
    );
  };

  const rankedStreams = useMemo(() => {
    const scoreStream = (stream: InterStream): {stream: InterStream; score: number; reason: string} => {
      let score = 45;
      const reasons: string[] = [];

      if (stream.id === 'ics') {
        if (favSubjects.includes('Computer Science')) score += 22;
        if (favSubjects.includes('Mathematics')) score += 12;
        if (favSubjects.includes('Physics')) score += 8;
        if (inclination === 'tech') score += 20;
        if (mathComfort === 'Needs Support') {
          score -= 5;
          reasons.push('Choose ICS (Stats + Comp) to reduce Physics load while building Math step-by-step.');
        } else {
          reasons.push('Direct launchpad for BS CS, AI, Cyber Security, and FAST/NUST computing.');
        }
        if (matricPct >= 65) score += 8;
      }

      if (stream.id === 'fsc_eng') {
        if (favSubjects.includes('Mathematics')) score += 18;
        if (favSubjects.includes('Physics')) score += 16;
        if (favSubjects.includes('Chemistry')) score += 10;
        if (inclination === 'eng') score += 22;
        if (inclination === 'tech') score += 12;
        if (mathComfort === 'Strong') score += 10;
        if (mathComfort === 'Needs Support') score -= 18;
        if (matricPct >= 75) score += 8;
        reasons.push('Keeps both core Engineering (ECAT/NET) and Computer Science seats open.');
      }

      if (stream.id === 'fsc_med') {
        if (favSubjects.includes('Biology')) score += 24;
        if (favSubjects.includes('Chemistry')) score += 14;
        if (favSubjects.includes('Physics')) score += 6;
        if (inclination === 'med') score += 26;
        if (matricPct >= 82) {
          score += 10;
          reasons.push('Strong Matric percentage supports competitive MDCAT & Biotech merit.');
        } else {
          score -= 10;
          reasons.push('Public MBBS merit exceeds 90%; consider Biotech, Pharm-D, or DPT as strong paths.');
        }
      }

      if (stream.id === 'icom') {
        if (favSubjects.includes('Accounting / Business')) score += 26;
        if (favSubjects.includes('Mathematics')) score += 10;
        if (inclination === 'biz') score += 26;
        if (mathComfort === 'Needs Support') score += 4;
        reasons.push('Ideal foundation for CA (ICAP), ACCA, IBA/LUMS ACF, and FinTech.');
      }

      if (stream.id === 'fa') {
        if (favSubjects.includes('Arts & Design')) score += 24;
        if (favSubjects.includes('English / Writing')) score += 18;
        if (inclination === 'creative') score += 28;
        if (mathComfort === 'Needs Support') score += 8;
        reasons.push('Builds portfolio & communication strength for Law (LAT), UX Design, and Media.');
      }

      const clamped = Math.max(25, Math.min(98, score));
      return {stream, score: clamped, reason: reasons[0] ?? stream.futureScope};
    };

    return INTER_STREAMS.map(scoreStream).sort((a, b) => b.score - a.score);
  }, [matricPct, favSubjects, mathComfort, inclination]);

  const topPick = rankedStreams[0];

  const handleSave = () => {
    onUpdateProfile(
      {
        matricPct,
        favoriteSubjects: favSubjects,
        mathComfort,
      },
      50,
    );
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-xs font-mono text-emerald-700">{ui.stream.kicker}</p>
          <h2 className="text-2xl md:text-3xl font-display font-semibold text-slate-900 mt-1">
            {ui.stream.title}
          </h2>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">{ui.stream.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={handleSave}
          className="px-4 py-2 rounded-lg text-xs font-medium bg-slate-900 text-white hover:bg-slate-800 flex items-center gap-2 whitespace-nowrap shrink-0 self-start md:self-auto"
        >
          {savedNotice ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <BookOpen className="w-3.5 h-3.5" />}
          <span>{savedNotice ? ui.stream.savedNotice : ui.stream.saveProfile}</span>
        </button>
      </div>

      {/* Two-column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Control Panel */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="matric-pct-slider" className="text-sm font-semibold text-slate-900">
                {ui.stream.matricLabel}
              </label>
              <span className="text-sm font-mono font-semibold text-emerald-700 tabular-nums">
                {matricPct}% ({Math.round((matricPct / 100) * 1100)} / 1100)
              </span>
            </div>
            <input
              id="matric-pct-slider"
              type="range"
              min={45}
              max={99}
              value={matricPct}
              onChange={(e) => setMatricPct(Number(e.target.value))}
              className="w-full accent-emerald-700 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1">
              <span>45%</span>
              <span>70%</span>
              <span>85%</span>
              <span>99%</span>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-900 mb-2.5">
              {ui.stream.favSubjects}
            </p>
            <div className="flex flex-wrap gap-2">
              {SUBJECT_OPTIONS.map((sub) => {
                const active = favSubjects.includes(sub);
                return (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => toggleSubject(sub)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-emerald-700 text-white border-emerald-700'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {sub}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-900 mb-2.5">{ui.stream.mathComfort}</p>
            <div className="grid grid-cols-3 gap-2 p-1 bg-slate-100 rounded-lg">
              {(['Strong', 'Average', 'Needs Support'] as const).map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setMathComfort(level)}
                  className={`py-2 px-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    mathComfort === level
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-900 mb-2.5">{ui.stream.primaryInterest}</p>
            <div className="space-y-1.5">
              {INCLINATION_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setInclination(opt.id)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-medium border transition-colors flex items-center justify-between ${
                    inclination === opt.id
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <span>{opt.label}</span>
                  {inclination === opt.id && <Check className="w-3.5 h-3.5 text-emerald-400" />}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Recommendations Output */}
        <div className="lg:col-span-7 space-y-5">
          {/* Primary Recommendation */}
          <div className="bg-white border border-emerald-200 rounded-xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-mono text-emerald-700">
                  {ui.stream.topMatch} · {topPick.score}% {ui.stream.fitScore}
                </p>
                <h3 className="text-2xl font-display font-semibold text-slate-900 mt-1">
                  {topPick.stream.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() =>
                  onGoToCounselor(
                    profile.languageMode === 'urdu'
                      ? `میرے میٹرک میں ${matricPct}% نمبر ہیں، ریاضی کی سطح "${mathComfort}" ہے، اور مجھے ${favSubjects.join(', ')} پسند ہیں۔ مجھے ${topPick.stream.name} تجویز ہوا ہے — کیا یہ بہتر رہے گا اور اگلا قدم کیا ہونا چاہیے؟`
                      : `Mere Matric mein ${matricPct}% marks hain, math comfort "${mathComfort}" hai, aur mujhe ${favSubjects.join(', ')} pasand hain. Mujhe ${topPick.stream.name} suggest hua hai — kya yeh sahi rahega aur agla step kya hona chahiye?`,
                  )
                }
                className="px-4 py-2 rounded-lg text-xs font-medium bg-emerald-700 text-white hover:bg-emerald-800 flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <span>{ui.stream.askCounselor}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <p className="text-sm text-slate-700 mt-3 leading-relaxed">{topPick.reason}</p>
            <p className="text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-lg p-3.5 mt-4">
              <span className="font-semibold text-slate-900">{ui.stream.urduTipLabel}</span>
              {topPick.stream.romanUrduTip}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5 pt-5 border-t border-slate-200">
              <div>
                <p className="text-xs font-semibold text-slate-500">{ui.stream.coreSubjects}</p>
                <p className="text-sm text-slate-900 mt-1">{topPick.stream.subjects.join(' · ')}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500">{ui.stream.entryTests}</p>
                <p className="text-sm text-slate-900 mt-1">{topPick.stream.entryTests.join(' · ')}</p>
              </div>
            </div>

            <div className="mt-4">
              <p className="text-xs font-semibold text-slate-500">{ui.stream.degreeDoors}</p>
              <p className="text-sm text-slate-800 mt-1">{topPick.stream.degreeDoors.join(' · ')}</p>
            </div>
          </div>

          {/* All Ranked Streams Comparison */}
          <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
            <div className="px-6 py-4 flex items-center justify-between">
              <h4 className="text-sm font-semibold text-slate-900">{ui.stream.allRanked}</h4>
              <span className="text-xs font-mono text-slate-500">{ui.stream.fitScore} (0–100)</span>
            </div>
            {rankedStreams.map(({stream, score, reason}, idx) => (
              <div key={stream.id} className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1 max-w-lg">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                    <span className="font-mono text-xs text-slate-400">0{idx + 1}.</span>
                    <span>{stream.name}</span>
                  </div>
                  <p className="text-xs text-slate-600">{reason}</p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <div className="w-28 h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${idx === 0 ? 'bg-emerald-600' : 'bg-slate-500'}`}
                      style={{width: `${score}%`}}
                    />
                  </div>
                  <span className="text-sm font-mono font-semibold text-slate-900 tabular-nums w-10 text-right">
                    {score}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
