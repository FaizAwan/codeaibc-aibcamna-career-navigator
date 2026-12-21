export type ModuleTab =
  | 'galaxy'
  | 'stream'
  | 'aptitude'
  | 'merit'
  | 'salary'
  | 'internships'
  | 'interview'
  | 'compare'
  | 'counselor';

export type LanguageMode = 'english' | 'urdu' | 'roman_urdu';

export type InterviewTrack = 'admission' | 'scholarship' | 'internship' | 'job';

export type InterviewFocus = 'mixed' | 'behavioral' | 'technical';

export interface InterviewPromptItem {
  id: string;
  track: InterviewTrack;
  focus: 'behavioral' | 'technical';
  targetLabel: string;
  questionEn: string;
  questionUr: string;
  panelLookingFor: string;
}

export interface InternshipOpportunity {
  id: string;
  title: string;
  organization: string;
  domainId: string;
  careerIds: string[];
  location: string;
  workMode: 'On-Site' | 'Hybrid' | 'Remote';
  region: 'Pakistan' | 'Global Remote';
  stipendLabel: string;
  paid: boolean;
  eligibilityStage: 'Inter / Early Undergrad' | 'University (5th–8th Sem)' | 'Fresh Graduate';
  duration: string;
  intakeWindow: string;
  requiredSkills: string[];
  deliverableTip: string;
}

export type SalaryMarket = 'pk_local' | 'pk_remote' | 'gcc' | 'global';

export type DegreeTier = 'tier1_uni' | 'standard_uni' | 'skills_first';

export interface SalaryStageBand {
  stageLabel: string;
  yearsRange: string;
  roleTitle: string;
  pkLocalMin: number; // PKR / month in thousands (k)
  pkLocalMax: number;
  pkRemoteMin: number; // PKR / month in thousands (k)
  pkRemoteMax: number;
  gccAnnualUsdMin: number; // USD / year in thousands (k)
  gccAnnualUsdMax: number;
  globalAnnualUsdMin: number; // USD / year in thousands (k)
  globalAnnualUsdMax: number;
  unlockRequirement: string;
}

export interface CareerGrowthTrack {
  specialization: string;
  salaryLiftPct: number;
  demandOutlook: 'Surging' | 'High' | 'Steady';
  description: string;
}

export interface CareerSalaryModel {
  careerId: string;
  cagrPct: number; // 5-year estimated growth rate %
  remoteReadinessScore: number; // 0-100
  tuitionPaybackMonthsPublic: number;
  tuitionPaybackMonthsPrivate: number;
  hiringSectors: string[];
  aiImpactNote: string;
  stages: SalaryStageBand[];
  growthTracks: CareerGrowthTrack[];
  recommendedBoosters: Array<{
    id: string;
    label: string;
    multiplierPct: number;
  }>;
}

export type RiasecKey = 'R' | 'I' | 'A' | 'S' | 'E' | 'C';

export interface RiasecScores {
  R: number;
  I: number;
  A: number;
  S: number;
  E: number;
  C: number;
}

export interface CareerDomain {
  id: string;
  name: string;
  shortName: string;
  romanUrduSub: string;
  colorHex: string;
  emissiveHex: string;
  position: [number, number, number];
  summary: string;
}

export interface RoadmapStep {
  id: string;
  title: string;
  timeframe: string;
  category: 'Academics' | 'Skills' | 'Entry Test' | 'Portfolio' | 'Applications';
  detail: string;
}

export interface CareerProfile {
  id: string;
  domainId: string;
  title: string;
  romanUrduTag: string;
  degreeName: string;
  durationYears: number;
  costPublicPKR: string;
  costPrivatePKR: string;
  salaryPkStart: string;
  salaryPkMid: string;
  salaryAbroadStart: string;
  aiSafetyScore: number; // 0-100 where 100 = highest future safety against automation
  aiRiskLabel: string;
  marketDemand: 'Very High' | 'High' | 'Steady';
  stressLevel: 'Low' | 'Moderate' | 'High';
  riasecCodes: RiasecKey[];
  requiredTraits: string[];
  coreSkills: string[];
  topPakistaniUnis: string[];
  summary: string;
  defaultRoadmap: RoadmapStep[];
}

export interface InterStream {
  id: 'fsc_med' | 'fsc_eng' | 'ics' | 'icom' | 'fa';
  name: string;
  shortName: string;
  subjects: string[];
  minRecommendedMatric: number;
  entryTests: string[];
  degreeDoors: string[];
  futureScope: string;
  romanUrduTip: string;
}

export interface AptitudeQuestion {
  id: string;
  type: 'riasec' | 'logic';
  dimension?: RiasecKey;
  promptEn: string;
  promptUr: string;
  options?: string[];
  correctIndex?: number;
}

export interface UniversityProgram {
  name: string;
  cutoff: number;
  duration: string;
  perSemesterPKR: string;
}

export interface PakistaniUniversity {
  id: string;
  name: string;
  shortName: string;
  city: string;
  sector: 'Public' | 'Private' | 'Semi-Govt';
  entryTestName: string;
  entryTestMax: number;
  weights: {
    matric: number;
    inter: number;
    test: number;
  };
  formulaLabel: string;
  programs: UniversityProgram[];
  scholarshipNote: string;
}

export interface ScholarshipItem {
  id: string;
  title: string;
  provider: string;
  region: 'Pakistan' | 'International';
  level: 'Bachelors' | 'Masters / PhD' | 'Inter / Bachelors';
  coverage: string;
  minPercentage: number;
  deadlineWindow: string;
  eligibilitySummary: string;
}

export interface MilestoneItem {
  id: string;
  title: string;
  dueLabel: string;
  category: 'Entry Test' | 'Skills' | 'Scholarship' | 'Academics';
  completed: boolean;
  xpReward: number;
}

export interface AiPsychometricReport {
  archetypeTitle: string;
  hollandCode: string;
  executiveSummary: string;
  romanUrduSummary: string;
  topCareers: Array<{
    title: string;
    matchScore: number;
    whyItFits: string;
    recommendedDegree: string;
    topPakistaniUnis: string[];
    immediateAction: string;
  }>;
}

export interface StudentProfileState {
  name: string;
  currentGrade: '9th / 10th Matric' | '11th / 12th Inter' | 'O / A-Levels' | 'University Student' | 'Graduate';
  matricPct: number;
  interPct: number;
  entryTestPct: number;
  favoriteSubjects: string[];
  mathComfort: 'Strong' | 'Average' | 'Needs Support';
  riasecScores: RiasecScores;
  logicalScore: number;
  aptitudeCompleted: boolean;
  aiReport: AiPsychometricReport | null;
  targetCareerId: string;
  milestones: MilestoneItem[];
  xp: number;
  languageMode: LanguageMode;
}
