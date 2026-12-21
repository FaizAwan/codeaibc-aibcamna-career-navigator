import {LanguageMode} from '../types';

export interface UiStrings {
  brand: string;
  nav: {
    galaxy: string;
    stream: string;
    aptitude: string;
    merit: string;
    salary: string;
    internships: string;
    interview: string;
    compare: string;
    counselor: string;
  };
  toolbar: {
    matric: string;
    inter: string;
    pendingMilestones: string;
    level: string;
    languageLabel: string;
    resetProfile: string;
    footerTag: string;
  };
  galaxy: {
    kicker: string;
    headline: string;
    showControls: string;
    hideControls: string;
    expandAll: string;
    singleFocus: string;
    reset: string;
    pkStarting: string;
    abroadStart: string;
    aiSafety: string;
    publicCost: string;
    topUnis: string;
    checkMerit: string;
    compareRoadmap: string;
    years: string;
  };
  stream: {
    kicker: string;
    title: string;
    subtitle: string;
    saveProfile: string;
    savedNotice: string;
    matricLabel: string;
    favSubjects: string;
    mathComfort: string;
    primaryInterest: string;
    topMatch: string;
    fitScore: string;
    askCounselor: string;
    urduTipLabel: string;
    coreSubjects: string;
    entryTests: string;
    degreeDoors: string;
    allRanked: string;
  };
  aptitude: {
    kicker: string;
    title: string;
    subtitle: string;
    showCaptions: string;
    hideCaptions: string;
    reset: string;
    partA: string;
    partADesc: string;
    liveSynced: string;
    partB: string;
    partBDesc: string;
    score: string;
    saveScores: string;
    generateReport: string;
    generatingReport: string;
    radarTitle: string;
    hollandCode: string;
    compareBuild: string;
  };
  merit: {
    kicker: string;
    title: string;
    subtitle: string;
    tabMerit: string;
    tabFees: string;
    tabScholarships: string;
    matricLabel: string;
    interLabel: string;
    testLabel: string;
    syncProfile: string;
    searchUni: string;
    searchScholarship: string;
    yourAggregate: string;
    lastCutoff: string;
    likelySafe: string;
    targetMatch: string;
    reach: string;
    trackEntryTest: string;
    estimateFeeBtn: string;
    trackDeadline: string;
    addedMilestones: string;
    marksEligible: string;
    needsScore: string;
    fees: {
      selectUni: string;
      selectProgram: string;
      livingMode: string;
      tuitionOnly: string;
      dayScholar: string;
      hostelMess: string;
      waiverSlider: string;
      inflationSlider: string;
      firstSemChallan: string;
      netPerSem: string;
      totalDegreeCost: string;
      monthlyEquivalent: string;
      breakdownTitle: string;
      yearCol: string;
      tuitionCol: string;
      livingCol: string;
      totalCol: string;
      yearLabel: string;
      admissionIncluded: string;
      aidNoteLabel: string;
      trackAidBtn: string;
      compareBenchmarkTitle: string;
    };
  };
  compare: {
    kicker: string;
    title: string;
    subtitle: string;
    sec1Title: string;
    comparingCount: string;
    metricCol: string;
    degreeDuration: string;
    degreeCost: string;
    startPk: string;
    midPk: string;
    startAbroad: string;
    aiSafety: string;
    demandStress: string;
    traits: string;
    sec2Kicker: string;
    sec3Kicker: string;
    checklistTitle: string;
    completedLabel: string;
    addMilestoneBtn: string;
    aiRoadmapKicker: string;
    aiRoadmapTitle: string;
    strengthsLabel: string;
    weaknessesLabel: string;
    buildAiRoadmap: string;
    buildingRoadmap: string;
  };
  counselor: {
    kicker: string;
    title: string;
    subtitle: string;
    newChat: string;
    sampleQuestions: string;
    sharedContext: string;
    inputPlaceholder: string;
    send: string;
    thinking: string;
  };
  salary: {
    kicker: string;
    title: string;
    subtitle: string;
    openCompareBtn: string;
    selectCareer: string;
    compareOverlay: string;
    noOverlay: string;
    experienceSlider: string;
    yearsSuffix: string;
    workMarket: string;
    marketPkLocal: string;
    marketPkRemote: string;
    marketGcc: string;
    marketGlobal: string;
    eduTier: string;
    tier1: string;
    tierStandard: string;
    tierSkills: string;
    boostersLabel: string;
    estimatedSalary: string;
    medianLabel: string;
    cagrLabel: string;
    remoteReadyLabel: string;
    paybackLabel: string;
    monthsSuffix: string;
    chartTitle: string;
    chartSubtitle: string;
    perMonth: string;
    perYear: string;
    stagesTitle: string;
    stageCol: string;
    roleCol: string;
    bandCol: string;
    unlockCol: string;
    growthTitle: string;
    liftLabel: string;
    aiImpactTitle: string;
    hiringSectorsLabel: string;
    aiForecastBtn: string;
    aiForecastLoading: string;
    aiForecastKicker: string;
    catalystsLabel: string;
    opportunitiesLabel: string;
    riskLabel: string;
    addGoalBtn: string;
    addedGoalBtn: string;
  };
  internships: {
    kicker: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allDomains: string;
    allModes: string;
    allStages: string;
    paidOnly: string;
    recommendedMatch: string;
    skillsLabel: string;
    tipLabel: string;
    trackBtn: string;
    trackedBtn: string;
    noMatches: string;
    resetFilters: string;
    aiKicker: string;
    aiTitle: string;
    aiProgramLabel: string;
    aiSkillsLabel: string;
    aiGenerateBtn: string;
    aiGeneratingBtn: string;
    aiProjectLabel: string;
    aiStepsLabel: string;
    aiPitchLabel: string;
    copyPitch: string;
    copiedPitch: string;
  };
  interview: {
    kicker: string;
    title: string;
    subtitle: string;
    trackAdmission: string;
    trackScholarship: string;
    trackInternship: string;
    trackJob: string;
    focusMixed: string;
    focusBehavioral: string;
    focusTechnical: string;
    targetLabel: string;
    questionBankLabel: string;
    generateAiQ: string;
    generatingAiQ: string;
    lookingForLabel: string;
    timerLabel: string;
    startTimer: string;
    resetTimer: string;
    answerLabel: string;
    answerPlaceholder: string;
    submitFeedback: string;
    evaluating: string;
    practicedLabel: string;
    overallScore: string;
    clarityLabel: string;
    relevanceLabel: string;
    confidenceLabel: string;
    whatWorkedLabel: string;
    improvementsLabel: string;
    sampleAnswerLabel: string;
    followUpLabel: string;
    practiceFollowUp: string;
  };
}

const ENGLISH_STRINGS: UiStrings = {
  brand: 'Career Navigator',
  nav: {
    galaxy: '3D Galaxy',
    stream: 'Streams',
    aptitude: 'Aptitude',
    merit: 'Uni & Merit',
    salary: 'Salary Predictor',
    internships: 'Internships',
    interview: 'Interview Practice',
    compare: 'Compare & Roadmap',
    counselor: 'AI Counselor',
  },
  toolbar: {
    matric: 'Matric',
    inter: 'Inter',
    pendingMilestones: 'Pending Milestones',
    level: 'Level',
    languageLabel: 'Language',
    resetProfile: 'Reset Local Student Profile',
    footerTag: 'Career Navigator · Pakistan & Global Student Guidance',
  },
  galaxy: {
    kicker: '3D Career Galaxy',
    headline: 'Click any domain node to expand career branches',
    showControls: 'Show Galaxy Controls',
    hideControls: 'Hide Controls',
    expandAll: 'Expand All',
    singleFocus: 'Single Focus',
    reset: 'Reset',
    pkStarting: 'PK Starting',
    abroadStart: 'Abroad Start',
    aiSafety: 'AI Safety',
    publicCost: 'Public Cost',
    topUnis: 'Top Pakistani Universities',
    checkMerit: 'Check Uni Merit',
    compareRoadmap: 'Compare & Roadmap',
    years: 'Years',
  },
  stream: {
    kicker: 'Product 1 · Foundation Tool',
    title: 'Matric-to-Inter Stream Selector',
    subtitle:
      'For 9th & 10th class students deciding between FSc Pre-Med, FSc Pre-Eng, ICS, I.Com, or FA — calibrated to Pakistani entry test eligibility and future job scope.',
    saveProfile: 'Save Academic Profile',
    savedNotice: 'Saved to Profile (+50 XP)',
    matricLabel: 'Matric Marks Percentage',
    favSubjects: 'Favorite / Strong Subjects',
    mathComfort: 'Mathematics Comfort Level',
    primaryInterest: 'Primary Career Interest',
    topMatch: 'Top Match',
    fitScore: 'Fit Score',
    askCounselor: 'Ask AI Counselor About This',
    urduTipLabel: 'Counselor Tip: ',
    coreSubjects: 'Core Subjects',
    entryTests: 'Entry Tests Unlocked',
    degreeDoors: 'University Degree Doors',
    allRanked: 'All 5 Intermediate Streams Ranked',
  },
  aptitude: {
    kicker: 'Product 2 · Assessment Suite',
    title: 'AI Psychometric & Aptitude Engine',
    subtitle:
      'Rate your RIASEC preferences and solve 4 analytical puzzles to evolve your 3D Skill Avatar and unlock AI-matched Top 5 career paths.',
    showCaptions: 'Show Urdu / Roman Captions',
    hideCaptions: 'Hide Urdu / Roman Captions',
    reset: 'Reset',
    partA: 'Part A · RIASEC Personality Inventory',
    partADesc: '1 = Strongly Disagree · 3 = Neutral · 5 = Strongly Agree',
    liveSynced: 'Live Radar Synced',
    partB: 'Part B · Logical & Quantitative Reasoning',
    partBDesc: 'Tests pattern detection, merit math, and deductive logic',
    score: 'Score',
    saveScores: 'Save Scores & Level Up Avatar',
    generateReport: 'Generate AI Top 5 Career Report',
    generatingReport: 'Analyzing with Gemini AI...',
    radarTitle: '3D Skill Crystal & Radar',
    hollandCode: 'Holland Code',
    compareBuild: 'Compare Fields & Build Roadmap',
  },
  merit: {
    kicker: 'Product 3 · Higher Ed Portal',
    title: 'Pakistani Uni Merit & Scholarship Matchmaker',
    subtitle:
      'Calculate your exact weighted aggregate for NUST, FAST, COMSATS, UET, GIKI, KEMU, IBA & LUMS, and match with local and global scholarships.',
    tabMerit: 'University Merit',
    tabFees: 'Fee Estimator',
    tabScholarships: 'Scholarships',
    matricLabel: 'Matric / O-Levels %',
    interLabel: 'Inter / FSc / A-Level %',
    testLabel: 'Entry Test Target %',
    syncProfile: 'Sync to My Profile',
    searchUni: 'Search university, city, or degree (e.g. NUST, CS, MBBS)...',
    searchScholarship: 'Search scholarships (e.g. Fulbright, HEC, Germany)...',
    yourAggregate: 'Your Aggregate',
    lastCutoff: 'Last Cutoff',
    likelySafe: 'Likely Safe',
    targetMatch: 'Target Match',
    reach: 'Reach',
    trackEntryTest: 'Track Entry Test',
    estimateFeeBtn: 'Estimate Fee',
    trackDeadline: 'Track Deadline',
    addedMilestones: 'Added to Milestones',
    marksEligible: 'Marks Eligible',
    needsScore: 'Needs Higher Score',
    fees: {
      selectUni: 'Select University',
      selectProgram: 'Select Degree Program',
      livingMode: 'Living & Commute Option',
      tuitionOnly: 'Tuition Only',
      dayScholar: 'Day Scholar (Transport + Misc)',
      hostelMess: 'Hostel + Mess (10 mo/yr)',
      waiverSlider: 'Scholarship / Fee Waiver',
      inflationSlider: 'Annual Fee Increase Estimate',
      firstSemChallan: '1st Semester Challan (incl. Admission)',
      netPerSem: 'Net Per-Semester Tuition',
      totalDegreeCost: 'Total Estimated Degree Cost',
      monthlyEquivalent: 'Monthly Budget Equivalent',
      breakdownTitle: 'Year-by-Year Degree Cost Schedule',
      yearCol: 'Academic Year',
      tuitionCol: 'Tuition & Admission (Net)',
      livingCol: 'Hostel / Transport & Misc',
      totalCol: 'Annual Total (PKR)',
      yearLabel: 'Year',
      admissionIncluded: 'Includes one-time admission/security',
      aidNoteLabel: 'Financial Aid & Scholarship Options',
      trackAidBtn: 'Track Financial Aid Deadline',
      compareBenchmarkTitle: 'Cross-University 4-Year Benchmark (Tuition Only)',
    },
  },
  compare: {
    kicker: 'Product 4 · Pro Dashboard',
    title: 'Side-by-Side Career Compare & Roadmap Tracker',
    subtitle:
      'Compare up to 3 careers across degree cost, Pakistan vs. abroad salary, and AI automation safety, then execute your personalized milestone roadmap.',
    sec1Title: '01. Side-by-Side Career Comparison (Select 2–3 Fields)',
    comparingCount: 'Comparing 3 max',
    metricCol: 'Comparison Metric',
    degreeDuration: 'Degree & Duration',
    degreeCost: 'Degree Cost (PKR)',
    startPk: 'Starting Salary (Pakistan)',
    midPk: 'Mid-Career (Pakistan)',
    startAbroad: 'Starting Salary (Abroad)',
    aiSafety: 'AI Automation Safety',
    demandStress: 'Market Demand & Stress',
    traits: 'Required Traits',
    sec2Kicker: '02. Skill Roadmap',
    sec3Kicker: '03. Progress Tracker',
    checklistTitle: 'Student Milestone Checklist',
    completedLabel: 'Completed',
    addMilestoneBtn: 'Add Milestone (+100 XP on completion)',
    aiRoadmapKicker: 'Gemini Roadmap Architect',
    aiRoadmapTitle: 'Generate Custom Bridge Roadmap',
    strengthsLabel: 'Strengths',
    weaknessesLabel: 'Weaknesses / Constraints',
    buildAiRoadmap: 'Build AI Roadmap',
    buildingRoadmap: 'Building Custom Roadmap...',
  },
  counselor: {
    kicker: 'Bilingual Advisor · Urdu, Roman Urdu & English',
    title: 'AI Career Counselor',
    subtitle:
      'Ask practical questions in English, Urdu (اردو), or Roman Urdu about Pakistani streams, weak subjects, merit chances, or scholarships.',
    newChat: 'New Chat',
    sampleQuestions: 'Sample Student Questions',
    sharedContext: 'Shared Student Context',
    inputPlaceholder: 'Ask in English, اردو, or Roman Urdu...',
    send: 'Send',
    thinking: 'Counselor is thinking...',
  },
  salary: {
    kicker: 'Product 5 · Future Earnings & Growth Lab',
    title: 'Future Salary & Career Growth Predictor',
    subtitle:
      'Estimate 0–12+ year compensation across Pakistan, remote USD roles, GCC, and global markets — plus high-lift specializations and AI-era demand outlook.',
    openCompareBtn: 'Compare & Roadmap',
    selectCareer: 'Primary Career Field',
    compareOverlay: 'Overlay Comparison Career',
    noOverlay: 'None (Single Career)',
    experienceSlider: 'Years of Experience',
    yearsSuffix: 'yrs exp',
    workMarket: 'Target Work Market',
    marketPkLocal: 'Pakistan Local',
    marketPkRemote: 'Remote (from PK)',
    marketGcc: 'GCC / Middle East',
    marketGlobal: 'US / EU Global',
    eduTier: 'University & Prep Tier',
    tier1: 'Tier-1 Uni (NUST, FAST, LUMS, KEMU)',
    tierStandard: 'Recognized HEC University',
    tierSkills: 'Skills-First / Self-Taught',
    boostersLabel: 'Salary Multipliers & Certifications',
    estimatedSalary: 'Estimated Band',
    medianLabel: 'Median Benchmark',
    cagrLabel: '5-Yr Annual Growth',
    remoteReadyLabel: 'Remote Portability',
    paybackLabel: 'Public / Private ROI Payback',
    monthsSuffix: 'mo',
    chartTitle: '12-Year Compensation Trajectory',
    chartSubtitle: 'Shaded band shows 25th–75th percentile; dashed curve overlays comparison career',
    perMonth: '/ month',
    perYear: '/ year',
    stagesTitle: 'Experience Ladder & Promotion Unlocks',
    stageCol: 'Experience',
    roleCol: 'Typical Role',
    bandCol: 'Estimated Band',
    unlockCol: 'What Unlocks This Tier',
    growthTitle: 'High-Growth Specializations & Future Opportunities',
    liftLabel: 'avg lift',
    aiImpactTitle: 'AI Era Outlook & Top Hiring Sectors',
    hiringSectorsLabel: 'Top Hiring Sectors',
    aiForecastBtn: 'Generate AI Market & Growth Forecast',
    aiForecastLoading: 'Forecasting trajectory...',
    aiForecastKicker: 'Gemini Compensation & Market Strategist',
    catalystsLabel: 'Top Salary Catalysts',
    opportunitiesLabel: 'Emerging 5-Year Niches',
    riskLabel: 'Market Risk & Mitigation',
    addGoalBtn: 'Track Milestone',
    addedGoalBtn: 'Tracked',
  },
  internships: {
    kicker: 'Product 6 · Early Experience & Internships',
    title: 'Internship & Apprenticeship Opportunities',
    subtitle:
      'Curated paid Pakistani cohorts, university research labs, clinical electives, and global remote open-source internships matched to your career track.',
    searchPlaceholder: 'Search organization, role, city, or skill (e.g. PSEB, GSoC, FinTech)...',
    allDomains: 'All Domains',
    allModes: 'All Modes',
    allStages: 'All Stages',
    paidOnly: 'Paid Only',
    recommendedMatch: 'Matches Target Career',
    skillsLabel: 'Key Skills',
    tipLabel: 'Selection Tip',
    trackBtn: 'Track Intake',
    trackedBtn: 'Tracked',
    noMatches: 'No internship programs match those filters.',
    resetFilters: 'Reset Filters',
    aiKicker: 'Gemini Internship Mentor',
    aiTitle: 'Build Your Readiness & Cold-Outreach Plan',
    aiProgramLabel: 'Target Program / Track',
    aiSkillsLabel: 'Your Current Skills or Subjects',
    aiGenerateBtn: 'Generate Internship Prep Plan',
    aiGeneratingBtn: 'Preparing custom plan...',
    aiProjectLabel: '2-Week Portfolio Starter Project',
    aiStepsLabel: 'Application Action Steps',
    aiPitchLabel: 'Cold Outreach Message Draft',
    copyPitch: 'Copy Message',
    copiedPitch: 'Copied',
  },
  interview: {
    kicker: 'Product 7 · Mock Panel & Confidence Lab',
    title: 'AI Interview Practice & Feedback Studio',
    subtitle:
      'Practice university admission, scholarship panel, internship screening, and job interviews with timed drills and real-time Gemini rubric grading.',
    trackAdmission: 'Uni Admission',
    trackScholarship: 'Scholarship Panel',
    trackInternship: 'Internship',
    trackJob: 'Entry-Level Job',
    focusMixed: 'Mixed Panel',
    focusBehavioral: 'Behavioral / STAR',
    focusTechnical: 'Technical / Domain',
    targetLabel: 'Target Career / Panel Focus',
    questionBankLabel: 'Question Bank (Click to Practice)',
    generateAiQ: 'New AI Panel Question',
    generatingAiQ: 'Generating question...',
    lookingForLabel: 'What Panelists Evaluate',
    timerLabel: '2-Minute Timer',
    startTimer: 'Start Timer',
    resetTimer: 'Reset',
    answerLabel: 'Your Spoken / Written Response',
    answerPlaceholder:
      'Type your answer in English, Urdu (اردو), or Roman Urdu as if speaking directly to the interviewer...',
    submitFeedback: 'Evaluate My Answer (+40 XP)',
    evaluating: 'Grading response...',
    practicedLabel: 'Answered',
    overallScore: 'Panel Score',
    clarityLabel: 'Clarity & Structure',
    relevanceLabel: 'Domain Depth',
    confidenceLabel: 'STAR / Specificity',
    whatWorkedLabel: 'What Worked Well',
    improvementsLabel: 'Key Improvements',
    sampleAnswerLabel: 'Upgraded Model Answer',
    followUpLabel: 'Likely Follow-Up Question',
    practiceFollowUp: 'Answer Follow-Up',
  },
};

const URDU_STRINGS: UiStrings = {
  brand: 'کیریئر نیویگیٹر',
  nav: {
    galaxy: 'تھری ڈی گیلیکسی',
    stream: 'اسٹریمز',
    aptitude: 'ایپٹیٹیوڈ ٹیسٹ',
    merit: 'یونیورسٹی و میرٹ',
    salary: 'تنخواہ و ترقی',
    internships: 'انٹرن شپس',
    interview: 'انٹرویو پریکٹس',
    compare: 'موازنہ و روڈ میپ',
    counselor: 'اے آئی کونسلر',
  },
  toolbar: {
    matric: 'میٹرک',
    inter: 'انٹر',
    pendingMilestones: 'باقی اہداف',
    level: 'لیول',
    languageLabel: 'زبان',
    resetProfile: 'پروفائل ری سیٹ کریں',
    footerTag: 'کیریئر نیویگیٹر · پاکستانی اور عالمی طلبہ کے لیے رہنمائی',
  },
  galaxy: {
    kicker: 'تھری ڈی کیریئر گیلیکسی',
    headline: 'کیریئر کی شاخیں دیکھنے کے لیے کسی بھی شعبے پر کلک کریں',
    showControls: 'کنٹرولز دکھائیں',
    hideControls: 'کنٹرولز چھپائیں',
    expandAll: 'سب کھولیں',
    singleFocus: 'ایک شعبہ',
    reset: 'ری سیٹ',
    pkStarting: 'پاکستان ابتدائی تنخواہ',
    abroadStart: 'بیرون ملک تنخواہ',
    aiSafety: 'اے آئی تحفظ',
    publicCost: 'سرکاری فیس',
    topUnis: 'نمایاں پاکستانی یونیورسٹیاں',
    checkMerit: 'میرٹ چیک کریں',
    compareRoadmap: 'موازنہ اور روڈ میپ',
    years: 'سال',
  },
  stream: {
    kicker: 'پروڈکٹ 1 · بنیادی انتخاب',
    title: 'میٹرک کے بعد انٹر اسٹریم سلیکٹر',
    subtitle:
      'نہُم اور دہم کے طلبہ کے لیے FSc پری میڈیکل، پری انجینئرنگ، ICS، I.Com یا FA میں سے بہترین انتخاب اور مستقبل کا اسکوپ۔',
    saveProfile: 'تعلیمی پروفائل محفوظ کریں',
    savedNotice: 'پروفائل محفوظ ہو گئی (+50 XP)',
    matricLabel: 'میٹرک کے نمبروں کا فیصد',
    favSubjects: 'پسندیدہ / مضبوط مضامین',
    mathComfort: 'ریاضی (Math) میں مہارت',
    primaryInterest: 'بنیادی کیریئر رجحان',
    topMatch: 'بہترین انتخاب',
    fitScore: 'موزونیت اسکور',
    askCounselor: 'اے آئی کونسلر سے مشورہ لیں',
    urduTipLabel: 'کونسلر کا مشورہ: ',
    coreSubjects: 'بنیادی مضامین',
    entryTests: 'انٹری ٹیسٹ کے مواقع',
    degreeDoors: 'یونیورسٹی ڈگری پروگرامز',
    allRanked: 'تمام 5 انٹرمیڈیٹ اسٹریمس کی درجہ بندی',
  },
  aptitude: {
    kicker: 'پروڈکٹ 2 · ذہنی و شخصیتی جائزہ',
    title: 'اے آئی سائیکومیٹرک اور ایپٹیٹیوڈ انجن',
    subtitle:
      'اپنی RIASEC شخصیت اور منطقی سوالات حل کریں تاکہ آپ کا تھری ڈی اسکل اواتار لیول اپ ہو اور بہترین 5 کیریئر سامنے آئیں۔',
    showCaptions: 'اردو / رومن تفصیل دکھائیں',
    hideCaptions: 'اردو / رومن تفصیل چھپائیں',
    reset: 'ری سیٹ',
    partA: 'حصہ الف · RIASEC شخصیتی سوالات',
    partADesc: '1 = بالکل غیر متفق · 3 = غیر جانبدار · 5 = مکمل متفق',
    liveSynced: 'لائیو ریڈار منسلک',
    partB: 'حصہ ب · منطقی اور حسابی استدلال',
    partBDesc: 'پیٹرن، میرٹ ریاضی اور منطقی سوچ کا جائزہ',
    score: 'اسکور',
    saveScores: 'اسکور محفوظ کریں اور لیول بڑھائیں',
    generateReport: 'اے آئی سے ٹاپ 5 کیریئر رپورٹ بنائیں',
    generatingReport: 'جیمنی اے آئی تجزیہ کر رہا ہے...',
    radarTitle: 'تھری ڈی اسکل کرسٹل اور ریڈار',
    hollandCode: 'ہالینڈ کوڈ',
    compareBuild: 'شعبوں کا موازنہ اور روڈ میپ بنائیں',
  },
  merit: {
    kicker: 'پروڈکٹ 3 · ہائر ایجوکیشن پورٹل',
    title: 'پاکستانی یونیورسٹی میرٹ اور اسکالرشپ میچ میکر',
    subtitle:
      'NUST، FAST، COMSATS، UET، GIKI، KEMU، IBA اور LUMS کے لیے اپنا اصل ایگریگیٹ معلوم کریں اور ملکی و غیر ملکی اسکالرشپس دیکھیں۔',
    tabMerit: 'یونیورسٹی میرٹ',
    tabFees: 'فیس کا تخمینہ',
    tabScholarships: 'اسکالرشپس',
    matricLabel: 'میٹرک / او لیولز فیصد',
    interLabel: 'انٹر / ایف ایس سی فیصد',
    testLabel: 'انٹری ٹیسٹ ہدف فیصد',
    syncProfile: 'پروفائل میں محفوظ کریں',
    searchUni: 'یونیورسٹی، شہر یا ڈگری تلاش کریں (مثلاً NUST, CS, MBBS)...',
    searchScholarship: 'اسکالرشپ تلاش کریں (مثلاً Fulbright, HEC, Germany)...',
    yourAggregate: 'آپ کا ایگریگیٹ',
    lastCutoff: 'گزشتہ میرٹ',
    likelySafe: 'محفوظ امکان',
    targetMatch: 'مضبوط ہدف',
    reach: 'مزید محنت درکار',
    trackEntryTest: 'ٹیسٹ ٹریک کریں',
    estimateFeeBtn: 'فیس تخمینہ دیکھیں',
    trackDeadline: 'آخری تاریخ ٹریک کریں',
    addedMilestones: 'اہداف میں شامل ہو گیا',
    marksEligible: 'نمبروں کے مطابق اہل',
    needsScore: 'مزید نمبر درکار ہیں',
    fees: {
      selectUni: 'یونیورسٹی منتخب کریں',
      selectProgram: 'ڈگری پروگرام منتخب کریں',
      livingMode: 'رہائش اور سفر کا انتخاب',
      tuitionOnly: 'صرف ٹیوشن فیس',
      dayScholar: 'ڈے اسکالر (ٹرانسپورٹ و کتابیں)',
      hostelMess: 'ہاسٹل اور میس (10 ماہ/سال)',
      waiverSlider: 'اسکالرشپ / فیس میں رعایت',
      inflationSlider: 'سالانہ فیس میں متوقع اضافہ',
      firstSemChallan: 'پہلے سمسٹر کا چالان (داخلہ فیس سمیت)',
      netPerSem: 'فی سمسٹر خالص ٹیوشن فیس',
      totalDegreeCost: 'مکمل ڈگری کی متوقع لاگت',
      monthlyEquivalent: 'ماہانہ اوسط بجٹ',
      breakdownTitle: 'سالانہ فیس اور اخراجات کی تفصیل',
      yearCol: 'تعلیمی سال',
      tuitionCol: 'ٹیوشن اور داخلہ فیس',
      livingCol: 'ہاسٹل / ٹرانسپورٹ و متفرق',
      totalCol: 'سالانہ کل خرچ (PKR)',
      yearLabel: 'سال',
      admissionIncluded: 'یکمشت داخلہ و سیکیورٹی فیس شامل ہے',
      aidNoteLabel: 'مالی امداد اور اسکالرشپ کے مواقع',
      trackAidBtn: 'مالی امداد کی تاریخ ٹریک کریں',
      compareBenchmarkTitle: 'نمایاں یونیورسٹیز کی 4 سالہ ٹیوشن فیس کا موازنہ',
    },
  },
  compare: {
    kicker: 'پروڈکٹ 4 · پرو ڈیش بورڈ',
    title: 'کیریئر موازنہ اور اسکل روڈ میپ ٹریکر',
    subtitle:
      '2 یا 3 شعبوں کا فیس، پاکستان بمقابلہ بیرونِ ملک تنخواہ اور اے آئی تحفظ کے لحاظ سے موازنہ کریں اور اپنا روڈ میپ مکمل کریں۔',
    sec1Title: '01. کیریئرز کا براہِ راست موازنہ (2 یا 3 شعبے منتخب کریں)',
    comparingCount: 'زیادہ سے زیادہ 3 کا موازنہ',
    metricCol: 'موازنہ کا پیمانہ',
    degreeDuration: 'ڈگری اور دورانیہ',
    degreeCost: 'ڈگری لاگت (PKR)',
    startPk: 'ابتدائی تنخواہ (پاکستان)',
    midPk: 'درمیانی کیریئر (پاکستان)',
    startAbroad: 'ابتدائی تنخواہ (بیرون ملک)',
    aiSafety: 'اے آئی آٹومیشن سے تحفظ',
    demandStress: 'مارکیٹ ڈیمانڈ اور دباؤ',
    traits: 'مطلوبہ صفات',
    sec2Kicker: '02. اسکل روڈ میپ',
    sec3Kicker: '03. پیشرفت ٹریکر',
    checklistTitle: 'طالب علم کے اہداف کی فہرست',
    completedLabel: 'مکمل',
    addMilestoneBtn: 'نیا ہدف شامل کریں (مکمل ہونے پر +100 XP)',
    aiRoadmapKicker: 'جیمنی روڈ میپ آرکیٹیکٹ',
    aiRoadmapTitle: 'اپنی مرضی کا برج روڈ میپ بنائیں',
    strengthsLabel: 'مضبوط پہلو',
    weaknessesLabel: 'کمزوریاں / چیلنجز',
    buildAiRoadmap: 'اے آئی روڈ میپ بنائیں',
    buildingRoadmap: 'روڈ میپ تیار ہو رہا ہے...',
  },
  counselor: {
    kicker: 'کثیر لسانی مشیر · اردو، رومن اردو اور انگلش',
    title: 'اے آئی کیریئر کونسلر',
    subtitle:
      'پاکستانی اسٹریمس، کمزور مضامین، میرٹ کے امکانات یا اسکالرشپس کے بارے میں اردو، رومن اردو یا انگلش میں سوال پوچھیں۔',
    newChat: 'نئی گفتگو',
    sampleQuestions: 'طلبہ کے عام سوالات',
    sharedContext: 'آپ کی پروفائل کا خلاصہ',
    inputPlaceholder: 'اردو، رومن اردو یا انگلش میں اپنا سوال لکھیں...',
    send: 'بھیجیں',
    thinking: 'کونسلر جواب تیار کر رہا ہے...',
  },
  salary: {
    kicker: 'پروڈکٹ 5 · مستقبل کی آمدنی اور ترقی کا تخمینہ',
    title: 'مستقبل کی تنخواہ اور کیریئر گروتھ پریڈکٹر',
    subtitle:
      'پاکستان، ریموٹ USD نوکریوں، خلیجی ممالک اور عالمی منڈیوں میں 0 سے 12+ سال کے تجربے کے مطابق متوقع تنخواہ اور ترقی کے مواقع جانیں۔',
    openCompareBtn: 'موازنہ اور روڈ میپ',
    selectCareer: 'بنیادی کیریئر منتخب کریں',
    compareOverlay: 'موازنہ کے لیے دوسرا کیریئر',
    noOverlay: 'کوئی نہیں (صرف ایک کیریئر)',
    experienceSlider: 'تجربے کے سال',
    yearsSuffix: 'سال تجربہ',
    workMarket: 'ملازمت کی منڈی',
    marketPkLocal: 'مقامی پاکستان',
    marketPkRemote: 'ریموٹ (پاکستان سے)',
    marketGcc: 'خلیجی ممالک (UAE/KSA)',
    marketGlobal: 'امریکہ / یورپ',
    eduTier: 'یونیورسٹی اور تیاری کا معیار',
    tier1: 'ٹاپ یونیورسٹی (NUST, FAST, LUMS, KEMU)',
    tierStandard: 'HEC منظور شدہ یونیورسٹی',
    tierSkills: 'اسکلز فرسٹ / خود سیکھا ہوا',
    boostersLabel: 'تنخواہ بڑھانے والی مہارتیں و سرٹیفکیٹس',
    estimatedSalary: 'متوقع تنخواہ کی حد',
    medianLabel: 'درمیانی تخمینہ',
    cagrLabel: '5 سالہ سالانہ شرحِ ترقی',
    remoteReadyLabel: 'ریموٹ کام کا امکان',
    paybackLabel: 'سرکاری / پرائیویٹ فیس واپسی',
    monthsSuffix: 'ماہ',
    chartTitle: '12 سالہ تنخواہ کی رفتار کا گراف',
    chartSubtitle: 'گہرا خط درمیانی تنخواہ اور ڈیش لائن دوسرے کیریئر کا موازنہ دکھاتی ہے',
    perMonth: '/ ماہ',
    perYear: '/ سال',
    stagesTitle: 'تجربے کے مراحل اور ترقی کے تقاضے',
    stageCol: 'تجربہ',
    roleCol: 'عہدہ',
    bandCol: 'متوقع تنخواہ',
    unlockCol: 'اس مرحلے تک پہنچنے کی شرط',
    growthTitle: 'تیزی سے بڑھنے والی اسپیشلائزیشنز اور مواقع',
    liftLabel: 'اضافی ترقی',
    aiImpactTitle: 'اے آئی دور کا اثر اور بڑے شعبے',
    hiringSectorsLabel: 'نمایاں ملازمت کے شعبے',
    aiForecastBtn: 'اے آئی سے مارکیٹ اور تنخواہ کا تجزیہ حاصل کریں',
    aiForecastLoading: 'تجزیہ تیار ہو رہا ہے...',
    aiForecastKicker: 'جیمنی تنخواہ اور مارکیٹ اسٹریٹجسٹ',
    catalystsLabel: 'تنخواہ بڑھانے والے اہم عوامل',
    opportunitiesLabel: 'اگلے 5 سال کے ابھرتے مواقع',
    riskLabel: 'مارکیٹ رسک اور احتیاطی تدبیر',
    addGoalBtn: 'ہدف شامل کریں',
    addedGoalBtn: 'شامل ہو گیا',
  },
  internships: {
    kicker: 'پروڈکٹ 6 · عملی تجربہ اور انٹرن شپس',
    title: 'انٹرن شپ اور اپرنٹس شپ کے مواقع',
    subtitle:
      'پاکستان کی بہترین ادا شدہ انٹرن شپس، یونیورسٹی ریسرچ لیبز، کلینیکل الیکٹوز اور عالمی ریموٹ پروگرامز اپنے کیریئر کے مطابق تلاش کریں۔',
    searchPlaceholder: 'ادارہ، شہر، مہارت یا شعبہ تلاش کریں (مثلاً PSEB, GSoC, FinTech)...',
    allDomains: 'تمام شعبے',
    allModes: 'تمام طریقے',
    allStages: 'تمام مراحل',
    paidOnly: 'صرف ادا شدہ (Paid)',
    recommendedMatch: 'آپ کے ہدف کے مطابق',
    skillsLabel: 'مطلوبہ مہارتیں',
    tipLabel: 'کامیابی کا مشورہ',
    trackBtn: 'درخواست ٹریک کریں',
    trackedBtn: 'شامل ہو گیا',
    noMatches: 'آپ کی تلاش کے مطابق کوئی انٹرن شپ نہیں ملی۔',
    resetFilters: 'فلٹرز ری سیٹ کریں',
    aiKicker: 'جیمنی انٹرن شپ مینٹور',
    aiTitle: 'اپنی تیاری اور رابطے کا منصوبہ بنائیں',
    aiProgramLabel: 'مطلوبہ پروگرام یا شعبہ',
    aiSkillsLabel: 'آپ کی موجودہ مہارتیں یا مضامین',
    aiGenerateBtn: 'انٹرن شپ تیاری کا پلان بنائیں',
    aiGeneratingBtn: 'منصوبہ تیار ہو رہا ہے...',
    aiProjectLabel: '2 ہفتے کا پورٹ فولیو پروجیکٹ',
    aiStepsLabel: 'درخواست کے عملی مراحل',
    aiPitchLabel: 'ای میل / لنکڈ اِن پیغام کا نمونہ',
    copyPitch: 'پیغام کاپی کریں',
    copiedPitch: 'کاپی ہو گیا',
  },
  interview: {
    kicker: 'پروڈکٹ 7 · ماک انٹرویو اور اعتماد لیب',
    title: 'اے آئی انٹرویو پریکٹس اور فیڈبیک اسٹوڈیو',
    subtitle:
      'یونیورسٹی داخلہ، اسکالرشپ پینل، انٹرن شپ اور جاب انٹرویوز کی مشق کریں اور جیمنی اے آئی سے فوری نمبر اور بہتری کے مشورے پائیں۔',
    trackAdmission: 'یونیورسٹی داخلہ',
    trackScholarship: 'اسکالرشپ پینل',
    trackInternship: 'انٹرن شپ',
    trackJob: 'ملازمت انٹرویو',
    focusMixed: 'مکس پینل',
    focusBehavioral: 'رویّہ / STAR',
    focusTechnical: 'ٹیکنیکل / مضمون',
    targetLabel: 'مطلوبہ کیریئر یا پینل',
    questionBankLabel: 'سوالات کا بینک (مشق کے لیے کلک کریں)',
    generateAiQ: 'نیا اے آئی سوال بنائیں',
    generatingAiQ: 'سوال تیار ہو رہا ہے...',
    lookingForLabel: 'انٹرویو لینے والے کیا دیکھتے ہیں',
    timerLabel: '2 منٹ کا ٹائمر',
    startTimer: 'ٹائمر شروع کریں',
    resetTimer: 'ری سیٹ',
    answerLabel: 'آپ کا جواب',
    answerPlaceholder:
      'اپنا جواب اردو، رومن اردو یا انگلش میں ایسے لکھیں جیسے آپ پینل کے سامنے بول رہے ہوں...',
    submitFeedback: 'جواب کا جائزہ لیں (+40 XP)',
    evaluating: 'جائزہ لیا جا رہا ہے...',
    practicedLabel: 'مکمل سوالات',
    overallScore: 'انٹرویو اسکور',
    clarityLabel: 'وضاحت اور ترتیب',
    relevanceLabel: 'موضوع کی گہرائی',
    confidenceLabel: 'اعتماد اور مثالیں',
    whatWorkedLabel: 'اچھے نکات',
    improvementsLabel: 'بہتری کے مواقع',
    sampleAnswerLabel: 'بہتر ماڈل جواب',
    followUpLabel: 'ممکنہ اگلا سوال',
    practiceFollowUp: 'اس سوال کا جواب دیں',
  },
};

const ROMAN_URDU_STRINGS: UiStrings = {
  brand: 'Career Navigator',
  nav: {
    galaxy: '3D Galaxy',
    stream: 'Streams',
    aptitude: 'Aptitude Test',
    merit: 'Uni & Merit',
    salary: 'Salary Predictor',
    internships: 'Internships',
    interview: 'Interview Practice',
    compare: 'Compare & Roadmap',
    counselor: 'AI Counselor',
  },
  toolbar: {
    matric: 'Matric',
    inter: 'Inter',
    pendingMilestones: 'Baqi Milestones',
    level: 'Level',
    languageLabel: 'Zaban',
    resetProfile: 'Profile Reset Karein',
    footerTag: 'Career Navigator · Pakistani aur Global Students ke liye Rahnumai',
  },
  galaxy: {
    kicker: '3D Career Galaxy',
    headline: 'Career branches kholne ke liye kisi bhi node par click karein',
    showControls: 'Controls Dikhayein',
    hideControls: 'Controls Chupayein',
    expandAll: 'Sab Kholein',
    singleFocus: 'Aik Field',
    reset: 'Reset',
    pkStarting: 'PK Starting Salary',
    abroadStart: 'Abroad Salary',
    aiSafety: 'AI Safety',
    publicCost: 'Public Fee',
    topUnis: 'Top Pakistani Universities',
    checkMerit: 'Merit Check Karein',
    compareRoadmap: 'Compare & Roadmap',
    years: 'Saal',
  },
  stream: {
    kicker: 'Product 1 · Foundation Tool',
    title: 'Matric-to-Inter Stream Selector',
    subtitle:
      '9th aur 10th ke students ke liye FSc Pre-Med, Pre-Eng, ICS, I.Com ya FA mein se behtareen intekhab aur aane wala scope.',
    saveProfile: 'Profile Save Karein',
    savedNotice: 'Profile Save Ho Gayi (+50 XP)',
    matricLabel: 'Matric Marks Percentage',
    favSubjects: 'Pasandeeda / Strong Subjects',
    mathComfort: 'Math mein Comfort Level',
    primaryInterest: 'Asli Career Interest',
    topMatch: 'Behtareen Match',
    fitScore: 'Fit Score',
    askCounselor: 'AI Counselor se Mashwara Lein',
    urduTipLabel: 'Roman Urdu Mashwara: ',
    coreSubjects: 'Asli Subjects',
    entryTests: 'Entry Tests Khulein Ge',
    degreeDoors: 'University Degree Options',
    allRanked: 'Sab 5 Inter Streams ki Ranking',
  },
  aptitude: {
    kicker: 'Product 2 · Assessment Suite',
    title: 'AI Psychometric & Aptitude Engine',
    subtitle:
      'RIASEC personality aur logical puzzles solve karein taake aapka 3D Skill Avatar level-up ho aur Top 5 career paths milein.',
    showCaptions: 'Urdu / Roman Captions Dikhayein',
    hideCaptions: 'Urdu / Roman Captions Chupayein',
    reset: 'Reset',
    partA: 'Part A · RIASEC Personality Sawalat',
    partADesc: '1 = Bilkul Nahi · 3 = Darmiyana · 5 = Bilkul Sahi',
    liveSynced: 'Live Radar Synced',
    partB: 'Part B · Logical aur Quantitative Reasoning',
    partBDesc: 'Pattern, merit math aur logic test',
    score: 'Score',
    saveScores: 'Score Save Karein & Level Up',
    generateReport: 'AI Top 5 Career Report Banayein',
    generatingReport: 'Gemini AI analysis kar raha hai...',
    radarTitle: '3D Skill Crystal & Radar',
    hollandCode: 'Holland Code',
    compareBuild: 'Fields Compare Karein & Roadmap',
  },
  merit: {
    kicker: 'Product 3 · Higher Ed Portal',
    title: 'Pakistani Uni Merit & Scholarship Matchmaker',
    subtitle:
      'NUST, FAST, COMSATS, UET, GIKI, KEMU, IBA aur LUMS ka exact aggregate calculate karein aur scholarships check karein.',
    tabMerit: 'University Merit',
    tabFees: 'Fee Estimator',
    tabScholarships: 'Scholarships',
    matricLabel: 'Matric / O-Levels %',
    interLabel: 'Inter / FSc / A-Level %',
    testLabel: 'Entry Test Target %',
    syncProfile: 'Profile mein Sync Karein',
    searchUni: 'University, shehar ya degree search karein (e.g. NUST, CS, MBBS)...',
    searchScholarship: 'Scholarship search karein (e.g. Fulbright, HEC, Germany)...',
    yourAggregate: 'Aapka Aggregate',
    lastCutoff: 'Pichla Merit',
    likelySafe: 'Safe Chance',
    targetMatch: 'Target Match',
    reach: 'Mehnat Zaroori',
    trackEntryTest: 'Test Track Karein',
    estimateFeeBtn: 'Fee Check Karein',
    trackDeadline: 'Deadline Track Karein',
    addedMilestones: 'Milestones mein Shamil',
    marksEligible: 'Marks Eligible Hain',
    needsScore: 'Zyada Marks Chahiye',
    fees: {
      selectUni: 'University Chunein',
      selectProgram: 'Degree Program Chunein',
      livingMode: 'Hostel ya Transport Option',
      tuitionOnly: 'Sirf Tuition Fee',
      dayScholar: 'Day Scholar (Transport + Misc)',
      hostelMess: 'Hostel + Mess (10 mahine/saal)',
      waiverSlider: 'Scholarship / Fee Waiver',
      inflationSlider: 'Salana Fee Increase Andaaza',
      firstSemChallan: '1st Semester Challan (Admission samait)',
      netPerSem: 'Har Semester Net Tuition Fee',
      totalDegreeCost: 'Poori Degree ka Total Kharch',
      monthlyEquivalent: 'Mahana Aam Budget',
      breakdownTitle: 'Saal-ba-Saal Fee aur Kharch ki Tafseel',
      yearCol: 'Saal',
      tuitionCol: 'Tuition aur Admission',
      livingCol: 'Hostel / Transport & Misc',
      totalCol: 'Salana Total (PKR)',
      yearLabel: 'Saal',
      admissionIncluded: 'One-time admission/security shamil hai',
      aidNoteLabel: 'Financial Aid aur Fee Waiver Options',
      trackAidBtn: 'Financial Aid Track Karein',
      compareBenchmarkTitle: 'Sab Universities ki 4-Saal Tuition Fee ka Muqabla',
    },
  },
  compare: {
    kicker: 'Product 4 · Pro Dashboard',
    title: 'Side-by-Side Career Compare & Roadmap Tracker',
    subtitle:
      '2 ya 3 fields ka fee, Pakistan vs abroad salary, aur AI safety par muqabla karein aur apna skill roadmap track karein.',
    sec1Title: '01. Career Comparison (2–3 Fields Select Karein)',
    comparingCount: 'Max 3 Compare',
    metricCol: 'Comparison Metric',
    degreeDuration: 'Degree aur Waqt',
    degreeCost: 'Degree Kharch (PKR)',
    startPk: 'Starting Salary (Pakistan)',
    midPk: 'Mid-Career (Pakistan)',
    startAbroad: 'Starting Salary (Abroad)',
    aiSafety: 'AI Automation Safety',
    demandStress: 'Demand aur Stress Level',
    traits: 'Zaroori Traits',
    sec2Kicker: '02. Skill Roadmap',
    sec3Kicker: '03. Progress Tracker',
    checklistTitle: 'Student Milestone Checklist',
    completedLabel: 'Mukammal',
    addMilestoneBtn: 'Milestone Add Karein (+100 XP)',
    aiRoadmapKicker: 'Gemini Roadmap Architect',
    aiRoadmapTitle: 'Custom Bridge Roadmap Banayein',
    strengthsLabel: 'Strong Points',
    weaknessesLabel: 'Weaknesses / Mushkilat',
    buildAiRoadmap: 'AI Roadmap Banayein',
    buildingRoadmap: 'Roadmap Ban Raha Hai...',
  },
  counselor: {
    kicker: 'Bilingual Advisor · Urdu, Roman Urdu & English',
    title: 'AI Career Counselor',
    subtitle:
      'Pakistani streams, weak subjects, merit chances, ya scholarships ke baare mein Urdu, Roman Urdu ya English mein sawal poochein.',
    newChat: 'Nayi Chat',
    sampleQuestions: 'Students ke Aam Sawalat',
    sharedContext: 'Aapki Profile Context',
    inputPlaceholder: 'Apna sawal Roman Urdu, اردو ya English mein likhein...',
    send: 'Bhejein',
    thinking: 'Counselor soch raha hai...',
  },
  salary: {
    kicker: 'Product 5 · Future Earnings & Growth Lab',
    title: 'Future Salary & Career Growth Predictor',
    subtitle:
      'Pakistan, remote USD jobs, Gulf (GCC) aur global markets mein 0 se 12+ saal ke experience par estimated salary aur growth opportunities check karein.',
    openCompareBtn: 'Compare & Roadmap',
    selectCareer: 'Apna Career Field Chunein',
    compareOverlay: 'Muqablay ke liye Doosra Career',
    noOverlay: 'Koi Nahi (Single Career)',
    experienceSlider: 'Experience ke Saal',
    yearsSuffix: 'saal exp',
    workMarket: 'Job Market Chunein',
    marketPkLocal: 'Pakistan Local',
    marketPkRemote: 'Remote (PK se USD)',
    marketGcc: 'GCC / Dubai / KSA',
    marketGlobal: 'US / Europe Global',
    eduTier: 'University aur Degree Tier',
    tier1: 'Top Uni (NUST, FAST, LUMS, KEMU)',
    tierStandard: 'Recognized HEC University',
    tierSkills: 'Skills-First / Self-Taught',
    boostersLabel: 'Salary Barhane Wali Skills & Certs',
    estimatedSalary: 'Estimated Salary Range',
    medianLabel: 'Median Andaaza',
    cagrLabel: '5-Saal Annual Growth',
    remoteReadyLabel: 'Remote Scope',
    paybackLabel: 'Public / Private Fee Vasooli',
    monthsSuffix: 'mahine',
    chartTitle: '12-Saal Salary Growth Graph',
    chartSubtitle: 'Shaded hissa normal range aur dashed line doosre career ka muqabla dikhati hai',
    perMonth: '/ mahina',
    perYear: '/ saal',
    stagesTitle: 'Experience Levels aur Promotion Steps',
    stageCol: 'Experience',
    roleCol: 'Position / Role',
    bandCol: 'Estimated Salary',
    unlockCol: 'Agle Level ki Shart',
    growthTitle: 'High-Growth Specializations aur Mauqay',
    liftLabel: 'salary jump',
    aiImpactTitle: 'AI Daur ka Asar aur Hiring Sectors',
    hiringSectorsLabel: 'Top Hiring Sectors',
    aiForecastBtn: 'AI se Future Growth & Market Report Lein',
    aiForecastLoading: 'AI andaaza laga raha hai...',
    aiForecastKicker: 'Gemini Compensation & Market Strategist',
    catalystsLabel: 'Salary Barhane Wale Skills',
    opportunitiesLabel: 'Aane Wale 5 Saal ke Mauqay',
    riskLabel: 'Market Risk aur Hal',
    addGoalBtn: 'Goal Track Karein',
    addedGoalBtn: 'Tracked',
  },
  internships: {
    kicker: 'Product 6 · Early Experience & Internships',
    title: 'Internship & Apprenticeship Opportunities',
    subtitle:
      'Pakistani paid cohorts, university research labs, clinical electives aur global remote open-source internships jo aapke career se match karein.',
    searchPlaceholder: 'Company, shehar, skill ya field search karein (e.g. PSEB, GSoC, FinTech)...',
    allDomains: 'Sab Fields',
    allModes: 'Sab Modes',
    allStages: 'Sab Stages',
    paidOnly: 'Sirf Paid',
    recommendedMatch: 'Aapke Career se Match',
    skillsLabel: 'Zaroori Skills',
    tipLabel: 'Selection Tip',
    trackBtn: 'Intake Track Karein',
    trackedBtn: 'Tracked',
    noMatches: 'Is filter par koi internship nahi mili.',
    resetFilters: 'Filters Reset Karein',
    aiKicker: 'Gemini Internship Mentor',
    aiTitle: 'Internship Readiness & Outreach Plan Banayein',
    aiProgramLabel: 'Target Program / Track',
    aiSkillsLabel: 'Aapki Maujooda Skills ya Subjects',
    aiGenerateBtn: 'Internship Prep Plan Banayein',
    aiGeneratingBtn: 'Plan ban raha hai...',
    aiProjectLabel: '2-Haftay ka Portfolio Starter Project',
    aiStepsLabel: 'Apply Karne ke Steps',
    aiPitchLabel: 'Cold Outreach / Email Message Draft',
    copyPitch: 'Message Copy Karein',
    copiedPitch: 'Copy Ho Gaya',
  },
  interview: {
    kicker: 'Product 7 · Mock Panel & Confidence Lab',
    title: 'AI Interview Practice & Feedback Studio',
    subtitle:
      'University admission, scholarship panel, internship aur job interviews ki practice karein aur Gemini AI se foran score aur behtareen sample jawab hasil karein.',
    trackAdmission: 'Uni Admission',
    trackScholarship: 'Scholarship Panel',
    trackInternship: 'Internship',
    trackJob: 'Job Interview',
    focusMixed: 'Mixed Panel',
    focusBehavioral: 'Behavioral / STAR',
    focusTechnical: 'Technical / Field',
    targetLabel: 'Target Career / Panel',
    questionBankLabel: 'Sawal Bank (Practice ke liye Click Karein)',
    generateAiQ: 'Naya AI Sawal Banayein',
    generatingAiQ: 'Sawal ban raha hai...',
    lookingForLabel: 'Interviewer Kya Dekhta Hai',
    timerLabel: '2-Minute Timer',
    startTimer: 'Timer Shuru Karein',
    resetTimer: 'Reset',
    answerLabel: 'Aapka Jawab',
    answerPlaceholder:
      'Apna jawab Roman Urdu, اردو ya English mein bilkul aise likhein jaise interviewer se baat kar rahe hon...',
    submitFeedback: 'Jawab Check Karein (+40 XP)',
    evaluating: 'AI check kar raha hai...',
    practicedLabel: 'Practice Mukammal',
    overallScore: 'Interview Score',
    clarityLabel: 'Wazahat & Tarteeb',
    relevanceLabel: 'Field Knowledge',
    confidenceLabel: 'STAR & Examples',
    whatWorkedLabel: 'Acha Kya Tha',
    improvementsLabel: 'Kahan Behtari Chahiye',
    sampleAnswerLabel: 'Behtar Sample Jawab',
    followUpLabel: 'Agla Possible Follow-Up Sawal',
    practiceFollowUp: 'Follow-Up Practice Karein',
  },
};

export function getUiStrings(mode: LanguageMode | string): UiStrings {
  if (mode === 'urdu') return URDU_STRINGS;
  if (mode === 'roman_urdu') return ROMAN_URDU_STRINGS;
  return ENGLISH_STRINGS;
}
