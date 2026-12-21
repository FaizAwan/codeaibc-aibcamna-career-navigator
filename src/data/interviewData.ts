import {InterviewPromptItem} from '../types';

export const INTERVIEW_QUESTION_BANK: InterviewPromptItem[] = [
  // University Admissions (IBA, LUMS, AKU, NUST/GIKI)
  {
    id: 'adm-1',
    track: 'admission',
    focus: 'behavioral',
    targetLabel: 'LUMS / IBA / AKU Admission Panel',
    questionEn:
      'Why do you want to pursue this degree at our university instead of other top Pakistani institutions, and how will you contribute to campus life?',
    questionUr:
      'Aap yeh degree hamari university se kyun karna chahte hain, aur campus community mein aap kya positive contribution dein ge?',
    panelLookingFor:
      'Specific academic/faculty research fit, genuine curiosity, and clear extracurricular initiative (not generic flattery).',
  },
  {
    id: 'adm-2',
    track: 'admission',
    focus: 'behavioral',
    targetLabel: 'Aga Khan University (AKU) / Medical Ethics',
    questionEn:
      'Tell us about a time you faced an academic setback or ethical dilemma. How did you handle it and what did it teach you about resilience?',
    questionUr:
      'Kisi aisi mushkil ya ethical faislay ka waqia batayein jab aap par pressure tha — aap ne kaise handle kiya aur kya seekha?',
    panelLookingFor:
      'Self-awareness, honesty without blaming others, and calm problem-solving under pressure.',
  },
  {
    id: 'adm-3',
    track: 'admission',
    focus: 'technical',
    targetLabel: 'IBA / LUMS / FAST Quantitative Screening',
    questionEn:
      'Your math grades look slightly uneven compared to your coding/interest. How do you plan to cope with rigorous first-year Calculus and Discrete Math?',
    questionUr:
      'Aapke math ke marks baqi subjects se kam hain — university ke Calculus aur Discrete Math ko aap kaise manage karein ge?',
    panelLookingFor:
      'Accountability plus a concrete bridge study plan (past papers, daily drills, tutoring) rather than excuses.',
  },

  // Scholarship Panels (Fulbright, Chevening, Erasmus, LUMS NOP)
  {
    id: 'sch-1',
    track: 'scholarship',
    focus: 'behavioral',
    targetLabel: 'Chevening / Fulbright Leadership Panel',
    questionEn:
      'Describe a specific situation where you mobilized peers or solved a local problem in Pakistan. What measurable outcome did your leadership achieve?',
    questionUr:
      'Pakistan mein apni community ya university mein kisi project ko lead karne ki misaal dein — uska kya practical result nikla?',
    panelLookingFor:
      'Concrete action, stakeholder persuasion, and quantifiable impact (Chevening & Fulbright heavily weight leadership proof).',
  },
  {
    id: 'sch-2',
    track: 'scholarship',
    focus: 'behavioral',
    targetLabel: 'Fulbright / Erasmus Return Impact',
    questionEn:
      'After completing your international degree, what concrete 5-year impact will you bring back to Pakistan’s economy, tech, or healthcare sector?',
    questionUr:
      'Bairoon-e-mulk se degree mukammal karne ke baad aap agle 5 saal mein Pakistan ke kis maslay par kaam karein ge?',
    panelLookingFor:
      'Realistic local industry linkage, named ecosystems/institutions, and clear return-home commitment.',
  },
  {
    id: 'sch-3',
    track: 'scholarship',
    focus: 'behavioral',
    targetLabel: 'LUMS NOP / IBA NTHP / Honhaar Aid',
    questionEn:
      'With limited financial resources at home, how have you kept yourself competitive academically, and what does this scholarship unlock for your family?',
    questionUr:
      'Mehdood wasail ke bawajood aap ne apni parhai ko behtar kaise rakha, aur yeh scholarship aapke future ko kaise badlay gi?',
    panelLookingFor:
      'Grit, resourcefulness, dignity, and clear post-graduation responsibility.',
  },

  // Internship Screening
  {
    id: 'int-1',
    track: 'internship',
    focus: 'technical',
    targetLabel: 'Systems Ltd / Arbisoft / 10Pearls Tech Cohort',
    questionEn:
      'Walk us through a project on your GitHub or portfolio. What was the hardest bug or architectural trade-off you solved?',
    questionUr:
      'Apne kisi project ke baare mein batayein — us mein sab se mushkil bug ya technical faisla aap ne kaise solve kiya?',
    panelLookingFor:
      'Deep ownership of code you wrote, clear explanation of why you picked a data structure/database, and debugging logic.',
  },
  {
    id: 'int-2',
    track: 'internship',
    focus: 'behavioral',
    targetLabel: 'SadaPay / Big 4 / NIC Startup Internship',
    questionEn:
      'You do not have prior corporate experience yet. Why should our team pick you for this internship over a senior-semester applicant?',
    questionUr:
      'Aap ke paas abhi corporate experience nahi hai — hamari team senior students ke bajaye aapko intern kyun select kare?',
    panelLookingFor:
      'Proof of self-learning speed, completed mini-deliverables, and willingness to take feedback fast.',
  },
  {
    id: 'int-3',
    track: 'internship',
    focus: 'technical',
    targetLabel: 'GSoC / Open-Source / Research Lab Screening',
    questionEn:
      'If you join an unfamiliar 50,000-line codebase or research repo tomorrow, what exact steps will you take in your first 48 hours?',
    questionUr:
      'Agar kal aapko aik baray naye codebase ya research repo par kaam karna ho, to pehle 48 ghanton mein aap kya karein ge?',
    panelLookingFor:
      'Structured reading: README/tests first, reproducing setup locally, tracing entry points, and asking scoped questions.',
  },

  // Graduate / Entry-Level Job
  {
    id: 'job-1',
    track: 'job',
    focus: 'behavioral',
    targetLabel: 'STAR Behavioral · Conflict & Deadlines',
    questionEn:
      'Tell me about a time you disagreed with a teammate or manager on a deadline or technical approach. How did you resolve it cleanly?',
    questionUr:
      'Jab kisi team member ya senior se kisi deadline ya tareeqay par ikhtilaf hua to aap ne usay professional tareeqay se kaise suljhaya?',
    panelLookingFor:
      'STAR structure (Situation, Task, Action, Result), data-driven reasoning instead of ego, and preserved team trust.',
  },
  {
    id: 'job-2',
    track: 'job',
    focus: 'technical',
    targetLabel: 'AI-Era Role Readiness & Problem Solving',
    questionEn:
      'In your target career field, what tasks can AI automate well today—and what high-value judgment will employers pay you for in the next 5 years?',
    questionUr:
      'Aap ki field mein AI aaj kya kaam asaani se kar sakta hai, aur woh kaunsi human skills hain jin ki wajah se companies aapko hire karein gi?',
    panelLookingFor:
      'Balanced realism: using AI for speed while owning verification, architecture, ethics, and domain trade-offs.',
  },
  {
    id: 'job-3',
    track: 'job',
    focus: 'behavioral',
    targetLabel: 'Salary & Career Growth Expectations',
    questionEn:
      'Where do you see your skills in 3 years, and what kind of engineering, clinical, or business impact do you want to own in your first 90 days?',
    questionUr:
      'Agle 3 saal mein aap khud ko kahan dekhte hain, aur job ke pehle 90 dinon mein aap kya practical impact dikhana chahte hain?',
    panelLookingFor:
      '30-60-90 day clarity (learn fast, ship reliable fixes, own a metric) paired with realistic growth ambition.',
  },
];
