import {PAKISTANI_UNIVERSITIES} from './careerData';

export interface UniExtraFeeProfile {
  uniId: string;
  admissionOneTimePKR: number;
  hostelMonthlyPKR: number;
  transportMonthlyPKR: number;
  annualMiscPKR: number;
  aidSummary: string;
}

export const UNI_EXTRA_FEE_PROFILES: Record<string, UniExtraFeeProfile> = {
  nust: {
    uniId: 'nust',
    admissionOneTimePKR: 45000,
    hostelMonthlyPKR: 28000,
    transportMonthlyPKR: 11000,
    annualMiscPKR: 32000,
    aidSummary: 'NUST Need-Based Aid, HEC Need-Based, PEEF & Honhaar eligible',
  },
  fast: {
    uniId: 'fast',
    admissionOneTimePKR: 30000,
    hostelMonthlyPKR: 32000,
    transportMonthlyPKR: 12000,
    annualMiscPKR: 30000,
    aidSummary: 'OSAF Interest-Free Study Loan, HEC Aid & Top-3 Merit Fee Waiver',
  },
  comsats: {
    uniId: 'comsats',
    admissionOneTimePKR: 25000,
    hostelMonthlyPKR: 27000,
    transportMonthlyPKR: 10000,
    annualMiscPKR: 26000,
    aidSummary: 'HEC Need-Based, Kinship Concession & Merit Scholarships',
  },
  uet: {
    uniId: 'uet',
    admissionOneTimePKR: 22000,
    hostelMonthlyPKR: 20000,
    transportMonthlyPKR: 8500,
    annualMiscPKR: 24000,
    aidSummary: 'Punjab Honhaar 100% Tuition Scholarship & PEEF Merit Aid',
  },
  giki: {
    uniId: 'giki',
    admissionOneTimePKR: 75000,
    hostelMonthlyPKR: 42000,
    transportMonthlyPKR: 0,
    annualMiscPKR: 36000,
    aidSummary: 'GIKI Need-Based Financial Assistance, KP & Punjab Merit Grants',
  },
  kemu: {
    uniId: 'kemu',
    admissionOneTimePKR: 18000,
    hostelMonthlyPKR: 22000,
    transportMonthlyPKR: 9000,
    annualMiscPKR: 35000,
    aidSummary: 'Subsidized Public Medical Tuition + Honhaar / PEEF / Bait-ul-Mal',
  },
  iba: {
    uniId: 'iba',
    admissionOneTimePKR: 55000,
    hostelMonthlyPKR: 36000,
    transportMonthlyPKR: 13000,
    annualMiscPKR: 34000,
    aidSummary: 'IBA NTHP (National Talent Hunt) 100% Need Scholarship + Financial Aid',
  },
  lums: {
    uniId: 'lums',
    admissionOneTimePKR: 145000,
    hostelMonthlyPKR: 52000,
    transportMonthlyPKR: 14000,
    annualMiscPKR: 42000,
    aidSummary: 'LUMS NOP (100% Tuition + Hostel) & Sliding-Scale Financial Aid',
  },
};

export type LivingMode = 'tuition_only' | 'day_scholar' | 'hostel';

export interface YearlyFeeBreakdown {
  year: number;
  tuitionNetPKR: number;
  livingAndMiscPKR: number;
  annualTotalPKR: number;
}

export interface FeeEstimateResult {
  firstSemesterChallanPKR: number;
  netPerSemesterTuitionPKR: number;
  totalTuitionNetPKR: number;
  totalLivingAndMiscPKR: number;
  grandTotalPKR: number;
  monthlyBudgetEquivalentPKR: number;
  durationYears: number;
  semestersCount: number;
  isAnnualBilled: boolean;
  yearlyRows: YearlyFeeBreakdown[];
}

export function parseProgramTuitionPerYear(perSemesterStr: string): {
  perSemesterPKR: number;
  isAnnualBilled: boolean;
} {
  const digits = Number(perSemesterStr.replace(/[^0-9]/g, '')) || 150000;
  const isAnnual = /\/\s*yr/i.test(perSemesterStr);
  return {
    perSemesterPKR: isAnnual ? Math.round(digits / 2) : digits,
    isAnnualBilled: isAnnual,
  };
}

export function parseDurationYears(durationStr: string): number {
  const match = durationStr.match(/(\d+)/);
  return match ? Number(match[1]) : 4;
}

export function calculateUniversityFeeEstimate(params: {
  uniId: string;
  programIndex: number;
  livingMode: LivingMode;
  waiverPct: number;
  annualInflationPct: number;
}): FeeEstimateResult {
  const uni = PAKISTANI_UNIVERSITIES.find((u) => u.id === params.uniId) ?? PAKISTANI_UNIVERSITIES[0];
  const program = uni.programs[params.programIndex] ?? uni.programs[0];
  const extra = UNI_EXTRA_FEE_PROFILES[uni.id] ?? UNI_EXTRA_FEE_PROFILES.nust;

  const {perSemesterPKR, isAnnualBilled} = parseProgramTuitionPerYear(program.perSemesterPKR);
  const durationYears = parseDurationYears(program.duration);
  const semestersCount = durationYears * 2;
  const discountFactor = Math.max(0, 1 - params.waiverPct / 100);
  const inflationRate = params.annualInflationPct / 100;

  let totalTuitionNetPKR = 0;
  let totalLivingAndMiscPKR = 0;
  const yearlyRows: YearlyFeeBreakdown[] = [];

  for (let yr = 1; yr <= durationYears; yr++) {
    const infMult = Math.pow(1 + inflationRate, yr - 1);
    const annualTuitionRaw = perSemesterPKR * 2 * infMult;
    const tuitionNet = Math.round(annualTuitionRaw * discountFactor);

    const livingBase =
      params.livingMode === 'hostel'
        ? extra.hostelMonthlyPKR * 10 + extra.annualMiscPKR
        : params.livingMode === 'day_scholar'
          ? extra.transportMonthlyPKR * 10 + extra.annualMiscPKR
          : 0;

    const livingWithInf = Math.round(livingBase * infMult);
    const admissionThisYear = yr === 1 ? extra.admissionOneTimePKR : 0;
    const annualTotal = tuitionNet + livingWithInf + admissionThisYear;

    totalTuitionNetPKR += tuitionNet;
    totalLivingAndMiscPKR += livingWithInf;

    yearlyRows.push({
      year: yr,
      tuitionNetPKR: tuitionNet + admissionThisYear,
      livingAndMiscPKR: livingWithInf,
      annualTotalPKR: annualTotal,
    });
  }

  const grandTotalPKR = totalTuitionNetPKR + totalLivingAndMiscPKR + extra.admissionOneTimePKR;
  const netSem1Tuition = Math.round(perSemesterPKR * discountFactor);
  const sem1Living =
    params.livingMode === 'hostel'
      ? extra.hostelMonthlyPKR * 5
      : params.livingMode === 'day_scholar'
        ? extra.transportMonthlyPKR * 5
        : 0;

  const firstSemesterChallanPKR = extra.admissionOneTimePKR + netSem1Tuition + sem1Living;
  const monthlyBudgetEquivalentPKR = Math.round(grandTotalPKR / (durationYears * 12));

  return {
    firstSemesterChallanPKR,
    netPerSemesterTuitionPKR: netSem1Tuition,
    totalTuitionNetPKR,
    totalLivingAndMiscPKR,
    grandTotalPKR,
    monthlyBudgetEquivalentPKR,
    durationYears,
    semestersCount,
    isAnnualBilled,
    yearlyRows,
  };
}

export function formatPKR(amount: number): string {
  if (amount >= 1_000_000) {
    return `PKR ${(amount / 1_000_000).toFixed(2)}M`;
  }
  return `PKR ${amount.toLocaleString('en-US')}`;
}
