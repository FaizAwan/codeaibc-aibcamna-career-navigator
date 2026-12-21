import {useEffect, useRef, useState} from 'react';
import {Send, RotateCcw} from 'lucide-react';
import {CAREER_PROFILES} from '../data/careerData';
import {UiStrings} from '../i18n/translations';
import {LanguageMode, StudentProfileState} from '../types';

interface CounselorChatProps {
  ui: UiStrings;
  profile: StudentProfileState;
  initialDraft?: string;
  onClearDraft?: () => void;
  onChangeLanguageMode: (mode: LanguageMode) => void;
}

interface ChatMsg {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

const STARTER_PROMPTS_BY_LANG: Record<LanguageMode, string[]> = {
  english: [
    'I scored 78% in Matric and love coding, but my math is weak. What Intermediate stream and degree path should I choose?',
    'What is the difference between NUST NET and FAST NU Test, and which university is better for BS CS / AI?',
    'If I do FSc Pre-Medical and miss MBBS merit, how can I switch to Biotechnology or Computer Science?',
    'Compare Software Engineering vs Data Science in Pakistan — starting salary, growth, and AI automation risk.',
  ],
  urdu: [
    'میرے میٹرک میں 78% نمبر ہیں اور مجھے کوڈنگ پسند ہے لیکن ریاضی کمزور ہے، مجھے کیا کرنا چاہیے؟',
    'NUST NET اور FAST NU ٹیسٹ میں کیا فرق ہے اور BS CS یا AI کے لیے کون سی یونیورسٹی بہتر ہے؟',
    'FSc پری میڈیکل کے بعد اگر MBBS میں داخلہ نہ ہو تو بائیو ٹیکنالوجی یا کمپیوٹر سائنس میں کیسے جا سکتے ہیں؟',
    'پاکستان میں سافٹ ویئر انجینئرنگ بمقابلہ ڈیٹا سائنس — ابتدائی تنخواہ اور اے آئی کے خطرے کا موازنہ کریں۔',
  ],
  roman_urdu: [
    'Mere Matric mein 78% marks hain aur mujhe coding pasand hai lekin math weak hai, kya karun?',
    'NUST NET aur FAST NU test mein kya farq hai aur BS CS / AI ke liye kaunsi university behtar hai?',
    'FSc Pre-Medical ke baad agar MBBS merit na bane to Biotechnology ya Computer Science mein kaise shift karein?',
    'Software Engineering vs Data Science in Pakistan — starting salary aur AI automation risk compare karein.',
  ],
};

function getWelcomeText(name: string, mode: LanguageMode): string {
  if (mode === 'urdu') {
    return `السلام علیکم ${name}! میں آپ کا کیریئر نیویگیٹر کونسلر ہوں۔ آپ اردو، رومن اردو یا انگلش میں میٹرک/انٹر اسٹریمس، انٹری ٹیسٹس (NET, NU, MDCAT, ECAT)، پاکستانی یونیورسٹیوں یا اسکالرشپس کے بارے میں کوئی بھی سوال پوچھ سکتے ہیں۔`;
  }
  if (mode === 'roman_urdu') {
    return `Assalam-o-Alaikum ${name}! Main aapka Career Navigator Counselor hoon. Aap Roman Urdu, Urdu ya English mein Matric/Inter streams, entry tests (NET, NU, MDCAT, ECAT), Pakistani universities, ya scholarships ke baare mein kuch bhi pooch sakte hain.`;
  }
  return `Assalam-o-Alaikum ${name}! I am your Career Navigator Counselor. Ask anything about Pakistani Matric/Inter streams, entry tests (NET, NU, MDCAT, ECAT), university merit, or global scholarships.`;
}

export function CounselorChat({
  ui,
  profile,
  initialDraft,
  onClearDraft,
  onChangeLanguageMode,
}: CounselorChatProps) {
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: getWelcomeText(profile.name, profile.languageMode),
    },
  ]);
  const [input, setInput] = useState(initialDraft ?? '');
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (initialDraft) {
      setInput(initialDraft);
      onClearDraft?.();
    }
  }, [initialDraft, onClearDraft]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({behavior: 'smooth'});
  }, [messages, sending]);

  const sendMessage = async (textToSend?: string) => {
    const trimmed = (textToSend ?? input).trim();
    if (!trimmed || sending) return;

    const userMsg: ChatMsg = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    if (!textToSend) setInput('');
    setSending(true);
    setErrorMsg(null);

    const targetCareer =
      CAREER_PROFILES.find((c) => c.id === profile.targetCareerId)?.title ?? 'Software Engineering';

    try {
      const res = await fetch('/api/ai/counselor', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          languageMode: profile.languageMode,
          messages: nextHistory.map((m) => ({role: m.role, text: m.text})),
          studentContext: {
            name: profile.name,
            currentGrade: profile.currentGrade,
            matricPct: profile.matricPct,
            interPct: profile.interPct,
            entryTestPct: profile.entryTestPct,
            mathComfort: profile.mathComfort,
            favoriteSubjects: profile.favoriteSubjects,
            riasecScores: profile.riasecScores,
            targetCareer,
            pendingMilestones: profile.milestones.filter((m) => !m.completed).map((m) => m.title),
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'AI Counselor could not respond.');
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: data.reply,
        },
      ]);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to reach AI Counselor.');
    } finally {
      setSending(false);
    }
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: `welcome-reset-${Date.now()}`,
        role: 'assistant',
        text: getWelcomeText(profile.name, profile.languageMode),
      },
    ]);
    setErrorMsg(null);
  };

  const starterPrompts =
    STARTER_PROMPTS_BY_LANG[profile.languageMode] ?? STARTER_PROMPTS_BY_LANG.english;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-xs font-mono text-emerald-700">{ui.counselor.kicker}</p>
          <h2 className="text-2xl md:text-3xl font-display font-semibold text-slate-900 mt-1">
            {ui.counselor.title}
          </h2>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">{ui.counselor.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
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
                onClick={() => onChangeLanguageMode(lang.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  profile.languageMode === lang.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleResetChat}
            className="px-3 py-2 rounded-lg text-xs font-medium border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{ui.counselor.newChat}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Starter Prompts & Context */}
        <div className="lg:col-span-4 space-y-5">
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <h3 className="text-sm font-semibold text-slate-900">{ui.counselor.sampleQuestions}</h3>
            <div className="space-y-2">
              {starterPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="w-full text-start p-3 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs text-slate-800 leading-relaxed transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2 text-xs">
            <p className="font-semibold text-slate-900">{ui.counselor.sharedContext}</p>
            <p className="text-slate-600">{profile.currentGrade}</p>
            <p className="text-slate-600 font-mono tabular-nums">
              {ui.toolbar.matric}: {profile.matricPct}% · {ui.toolbar.inter}: {profile.interPct}% ·{' '}
              Test: {profile.entryTestPct}%
            </p>
            <p className="text-slate-600">Math: {profile.mathComfort}</p>
          </div>
        </div>

        {/* Right: Chat Window */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl flex flex-col h-[560px]">
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                    m.role === 'user'
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-50 border border-slate-200 text-slate-800'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {sending && (
              <div className="flex justify-start">
                <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-500">
                  {ui.counselor.thinking}
                </div>
              </div>
            )}

            {errorMsg && (
              <div className="p-3.5 rounded-lg border border-amber-300 bg-amber-50 text-xs text-amber-950">
                {errorMsg}
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-4 border-t border-slate-200 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={ui.counselor.inputPlaceholder}
              className="flex-1 px-4 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-600"
            />
            <button
              type="submit"
              disabled={sending || !input.trim()}
              className="px-4 py-2.5 rounded-lg text-xs font-medium bg-emerald-700 text-white hover:bg-emerald-800 disabled:opacity-50 flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{ui.counselor.send}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
