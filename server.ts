import 'dotenv/config';
import express from 'express';
import path from 'path';
import {fileURLToPath} from 'url';
import {GoogleGenAI, Type} from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({limit: '1mb'}));

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

app.get('/api/health', (_req, res) => {
  res.json({ok: true});
});

interface CounselorMessage {
  role: 'user' | 'assistant';
  text: string;
}

app.post('/api/ai/counselor', async (req, res) => {
  const ai = getGeminiClient();
  if (!ai) {
    return res.status(503).json({
      error: 'GEMINI_API_KEY is not configured. Please add your API key in Settings > Secrets.',
    });
  }

  try {
    const {messages, languageMode, studentContext} = req.body as {
      messages: CounselorMessage[];
      languageMode?: 'urdu' | 'roman_urdu' | 'english';
      studentContext?: Record<string, unknown>;
    };

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({error: 'Messages array is required.'});
    }

    const langInstruction =
      languageMode === 'urdu'
        ? 'Reply naturally in clear, respectful Urdu script (اردو). You may keep standard English degree/university acronyms (like BS CS, NUST, FAST, MDCAT, NET, HEC) inline where natural for Pakistani students.'
        : languageMode === 'roman_urdu'
          ? 'Reply naturally in clear, friendly Roman Urdu (Pakistani conversational style, e.g., "Assalam-o-Alaikum", "bilkul", "mashwara").'
          : 'Reply in clear, encouraging, practical English tailored to Pakistani & global higher education (and if the user writes in Urdu or Roman Urdu, address their query naturally in their chosen style).';

    const systemInstruction = `You are a senior Pakistani & International Academic & Career Counselor on the Career Navigator platform.
Your job is to give realistic, actionable, empathetic, and data-grounded guidance to 9th/10th Matric students, FSc/ICS/A-Level students, university applicants, and fresh graduates.

Language style:
${langInstruction}

Domain knowledge you apply accurately:
- Pakistani Intermediate streams: FSc Pre-Medical, FSc Pre-Engineering, ICS (Physics/Stats/Econ), I.Com, FA, O/A-Levels equivalence (IBCC).
- Pakistani Universities & Entry Tests: NUST (NET), FAST-NUCES (NU Test), LUMS (LCAT/SAT), IBA Karachi, GIKI, UET Lahore (ECAT), COMSATS (NTS NAT), AKU, KEMU/UHS (MDCAT), QAU, Bahria, Air University.
- Scholarships: HEC Need-Based & Indigenous, Punjab Honhaar / PEEF, Fulbright Pakistan, Chevening UK, Erasmus Mundus, DAAD Germany, Australia Awards.
- Practical trade-offs: e.g., if a student has 78% in Matric, loves coding, and is weak in math, suggest ICS (Stats/Computer or Physics) or BS Software Engineering / IT / UI-UX / Cyber Security tracks at universities with lower math barrier (like COMSATS/Bahria/UCP/VU) while giving a concrete 6-week bridge plan for discrete math & algebra rather than discouraging them.

Student Profile Context (JSON):
${JSON.stringify(studentContext ?? {})}

Formatting rules:
- Keep answers crisp, structured with short bullet points when listing steps or universities, and realistic about PKR costs, merit cutoffs, and AI-era job market demand.
- Never fabricate exact live deadlines as guaranteed; remind students to verify official admission portals while giving typical admission windows.`;

    const contents = messages.map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{text: m.text}],
    }));

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents,
      config: {
        systemInstruction,
      },
    });

    return res.json({reply: response.text ?? 'Sorry, I could not generate a response.'});
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to contact AI counselor.';
    return res.status(500).json({error: message});
  }
});

app.post('/api/ai/psychometric-report', async (req, res) => {
  const ai = getGeminiClient();
  if (!ai) {
    return res.status(503).json({
      error: 'GEMINI_API_KEY is not configured. Please add your API key in Settings > Secrets.',
    });
  }

  try {
    const {riasecScores, logicalScore, academicProfile, languageMode} = req.body as {
      riasecScores: Record<string, number>;
      logicalScore: number;
      academicProfile: Record<string, unknown>;
      languageMode?: 'urdu' | 'roman_urdu' | 'english';
    };

    const langNote =
      languageMode === 'urdu'
        ? 'Write executiveSummary, whyItFits, immediateAction, and romanUrduSummary in clear Urdu script (اردو), keeping standard English career titles and university names.'
        : languageMode === 'roman_urdu'
          ? 'Write explanations in clear, encouraging Roman Urdu with standard English career/degree names.'
          : 'Write explanations in crisp English with a brief Roman Urdu takeaway sentence in romanUrduSummary.';

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Analyze this student's RIASEC psychometric scores (0-100 scale), logical reasoning score (${logicalScore}%), and academic profile:
RIASEC: ${JSON.stringify(riasecScores)}
Academic Profile: ${JSON.stringify(academicProfile)}

Return the top 5 personalized career paths tailored to Pakistan's economy and remote/global opportunities. ${langNote}`,
      config: {
        systemInstruction:
          'You are an expert career psychologist and Pakistani higher-education advisor. Provide grounded, realistic career recommendations based on RIASEC scores and academic marks.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            archetypeTitle: {type: Type.STRING},
            hollandCode: {type: Type.STRING},
            executiveSummary: {type: Type.STRING},
            romanUrduSummary: {type: Type.STRING},
            topCareers: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: {type: Type.STRING},
                  matchScore: {type: Type.INTEGER},
                  whyItFits: {type: Type.STRING},
                  recommendedDegree: {type: Type.STRING},
                  topPakistaniUnis: {
                    type: Type.ARRAY,
                    items: {type: Type.STRING},
                  },
                  immediateAction: {type: Type.STRING},
                },
              },
            },
          },
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{}').trim());
    return res.json(parsed);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to generate psychometric report.';
    return res.status(500).json({error: message});
  }
});

app.post('/api/ai/roadmap', async (req, res) => {
  const ai = getGeminiClient();
  if (!ai) {
    return res.status(503).json({
      error: 'GEMINI_API_KEY is not configured. Please add your API key in Settings > Secrets.',
    });
  }

  try {
    const {targetCareer, currentStage, strengths, weaknesses, languageMode} = req.body as {
      targetCareer: string;
      currentStage: string;
      strengths: string;
      weaknesses: string;
      languageMode?: 'urdu' | 'roman_urdu' | 'english';
    };

    const roadmapLangNote =
      languageMode === 'urdu'
        ? 'Write roadmapTitle, strategyNote, title, and actionDetail in clear Urdu script (اردو), keeping technical terms/university names readable.'
        : languageMode === 'roman_urdu'
          ? 'Write strategyNote and actionDetail in clear Roman Urdu with English technical keywords.'
          : 'Write in clear, concise English.';

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Create a 6-step practical roadmap for a Pakistani student targeting "${targetCareer}".
Current Stage: ${currentStage}
Strengths: ${strengths}
Weaknesses / Challenges: ${weaknesses}
Language preference: ${roadmapLangNote}`,
      config: {
        systemInstruction:
          'You are an academic and career roadmap architect for Pakistani students. Create 6 concrete, sequenced milestones with realistic durations, free/low-cost Pakistani & global learning resources, and entry test / portfolio tips.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            roadmapTitle: {type: Type.STRING},
            strategyNote: {type: Type.STRING},
            steps: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  stepNumber: {type: Type.INTEGER},
                  title: {type: Type.STRING},
                  timeframe: {type: Type.STRING},
                  category: {type: Type.STRING},
                  actionDetail: {type: Type.STRING},
                  resourceHint: {type: Type.STRING},
                },
              },
            },
          },
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{}').trim());
    return res.json(parsed);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to generate roadmap.';
    return res.status(500).json({error: message});
  }
});

app.post('/api/ai/salary-forecast', async (req, res) => {
  const ai = getGeminiClient();
  if (!ai) {
    return res.status(503).json({
      error: 'GEMINI_API_KEY is not configured. Please add your API key in Settings > Secrets.',
    });
  }

  try {
    const {
      careerTitle,
      marketLabel,
      experienceYears,
      degreeTier,
      activeBoosters,
      estimatedRange,
      studentProfile,
      languageMode,
    } = req.body as {
      careerTitle: string;
      marketLabel: string;
      experienceYears: number;
      degreeTier: string;
      activeBoosters: string[];
      estimatedRange: string;
      studentProfile: Record<string, unknown>;
      languageMode?: 'urdu' | 'roman_urdu' | 'english';
    };

    const langInstruction =
      languageMode === 'urdu'
        ? 'Write headlineForecast, growthCatalysts, emergingOpportunities, riskAndMitigation, and milestoneTitle in natural Urdu script (اردو), keeping standard English acronyms (e.g. AWS, USMLE, CFA, PKR, USD, AI) inline where helpful.'
        : languageMode === 'roman_urdu'
          ? 'Write headlineForecast, growthCatalysts, emergingOpportunities, riskAndMitigation, and milestoneTitle in clear conversational Roman Urdu with English career/tech keywords.'
          : 'Write in crisp, practical, data-grounded English tailored to Pakistan and global compensation markets.';

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Generate a realistic Future Salary & Growth Forecast for:
Career: ${careerTitle}
Target Market: ${marketLabel}
Experience Horizon: ${experienceYears} years
Education Tier: ${degreeTier}
Selected Skill Boosters: ${activeBoosters.join(', ') || 'Baseline track'}
Current Model Estimate: ${estimatedRange}
Student Profile: ${JSON.stringify(studentProfile ?? {})}

${langInstruction}`,
      config: {
        systemInstruction:
          'You are a compensation economist and Pakistani/global career strategist. Provide realistic salary growth drivers, emerging specializations over the next 5 years, one candid market risk with mitigation, and one concrete milestone to unlock the upper salary quartile.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            headlineForecast: {type: Type.STRING},
            growthCatalysts: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  skillOrCert: {type: Type.STRING},
                  salaryImpact: {type: Type.STRING},
                  whyItPays: {type: Type.STRING},
                },
              },
            },
            emergingOpportunities: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  nicheTitle: {type: Type.STRING},
                  demandTrend: {type: Type.STRING},
                  entryPath: {type: Type.STRING},
                },
              },
            },
            riskAndMitigation: {type: Type.STRING},
            milestoneTitle: {type: Type.STRING},
            milestoneTimeframe: {type: Type.STRING},
          },
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{}').trim());
    return res.json(parsed);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to generate salary forecast.';
    return res.status(500).json({error: message});
  }
});

app.post('/api/ai/internship-plan', async (req, res) => {
  const ai = getGeminiClient();
  if (!ai) {
    return res.status(503).json({
      error: 'GEMINI_API_KEY is not configured. Please add your API key in Settings > Secrets.',
    });
  }

  try {
    const {
      targetCareer,
      currentStage,
      internshipTitle,
      existingSkills,
      languageMode,
    } = req.body as {
      targetCareer: string;
      currentStage: string;
      internshipTitle: string;
      existingSkills: string;
      languageMode?: 'urdu' | 'roman_urdu' | 'english';
    };

    const langInstruction =
      languageMode === 'urdu'
        ? 'Write readinessSummary, starterProject, applicationChecklist, coldOutreachDraft, and milestoneTitle in natural Urdu script (اردو), keeping standard English tech/company terms readable inline.'
        : languageMode === 'roman_urdu'
          ? 'Write readinessSummary, starterProject, applicationChecklist, coldOutreachDraft, and milestoneTitle in clear friendly Roman Urdu with English professional terms.'
          : 'Write in clear, actionable English tailored to Pakistani & remote global internship hunting.';

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Build a practical Internship Readiness & Cold-Outreach Plan:
Target Career: ${targetCareer}
Student Academic Stage: ${currentStage}
Target Internship / Program: ${internshipTitle}
Current Skills / Subjects: ${existingSkills}

${langInstruction}`,
      config: {
        systemInstruction:
          'You are an early-career placement mentor for Pakistani and international students (including Matric/Inter beginners preparing early, university undergrads, and fresh graduates). Recommend a realistic 2-week portfolio mini-project, 3 concrete application steps, a short personalized cold outreach message, and one actionable milestone.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            readinessSummary: {type: Type.STRING},
            starterProject: {
              type: Type.OBJECT,
              properties: {
                title: {type: Type.STRING},
                duration: {type: Type.STRING},
                whatToBuild: {type: Type.STRING},
              },
            },
            applicationChecklist: {
              type: Type.ARRAY,
              items: {type: Type.STRING},
            },
            coldOutreachDraft: {type: Type.STRING},
            milestoneTitle: {type: Type.STRING},
            milestoneTimeframe: {type: Type.STRING},
          },
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{}').trim());
    return res.json(parsed);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to generate internship plan.';
    return res.status(500).json({error: message});
  }
});

app.post('/api/ai/interview-coach', async (req, res) => {
  const ai = getGeminiClient();
  if (!ai) {
    return res.status(503).json({
      error: 'GEMINI_API_KEY is not configured. Please add your API key in Settings > Secrets.',
    });
  }

  try {
    const {
      action,
      track,
      focus,
      targetCareer,
      currentStage,
      questionText,
      userAnswer,
      languageMode,
    } = req.body as {
      action: 'question' | 'evaluate';
      track: string;
      focus: string;
      targetCareer: string;
      currentStage: string;
      questionText?: string;
      userAnswer?: string;
      languageMode?: 'urdu' | 'roman_urdu' | 'english';
    };

    const langInstruction =
      languageMode === 'urdu'
        ? 'Write all explanations, feedback, sample answers, and questions in natural Urdu script (اردو), keeping standard English acronyms (STAR, LUMS, IBA, AKU, Fulbright, API, DSA) readable inline.'
        : languageMode === 'roman_urdu'
          ? 'Write all explanations, feedback, sample answers, and questions in clear, encouraging Roman Urdu with standard English technical/interview terms.'
          : 'Write in crisp, candid, encouraging English tailored to Pakistani & global panels.';

    if (action === 'question') {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Generate 1 realistic mock interview question for a student:
Interview Type: ${track}
Focus Area: ${focus}
Target Career / Program: ${targetCareer}
Academic Stage: ${currentStage}

${langInstruction}`,
        config: {
          systemInstruction:
            'You are a senior Pakistani & international interview panelist (LUMS/IBA/AKU admissions, Chevening/Fulbright panels, and tech/corporate hiring). Return one sharp, realistic question and what the interviewer is specifically evaluating.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              targetLabel: {type: Type.STRING},
              questionText: {type: Type.STRING},
              panelLookingFor: {type: Type.STRING},
            },
          },
        },
      });
      const parsed = JSON.parse((response.text ?? '{}').trim());
      return res.json(parsed);
    }

    if (!userAnswer || !userAnswer.trim()) {
      return res.status(400).json({error: 'Please enter an answer to evaluate.'});
    }

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Evaluate this candidate's mock interview response:
Interview Type: ${track}
Target Career / Program: ${targetCareer}
Academic Stage: ${currentStage}
Question Asked: ${questionText ?? ''}
Candidate's Answer: ${userAnswer}

${langInstruction}`,
      config: {
        systemInstruction:
          'You are a candid yet supportive interview coach. Grade honestly from 1–10 across clarity/structure, domain relevance, and confidence/STAR specificity. Never flatter weak or one-line answers; show concrete improvements and write a realistic upgraded model answer in the user’s chosen language.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            scoreOutOf10: {type: Type.INTEGER},
            clarityScore: {type: Type.INTEGER},
            relevanceScore: {type: Type.INTEGER},
            confidenceScore: {type: Type.INTEGER},
            verdictHeadline: {type: Type.STRING},
            whatWorked: {
              type: Type.ARRAY,
              items: {type: Type.STRING},
            },
            improvements: {
              type: Type.ARRAY,
              items: {type: Type.STRING},
            },
            modelSampleAnswer: {type: Type.STRING},
            followUpQuestion: {type: Type.STRING},
          },
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{}').trim());
    return res.json(parsed);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to run interview coach.';
    return res.status(500).json({error: message});
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Career Navigator server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
