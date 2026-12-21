import {CareerSalaryModel, DegreeTier, SalaryMarket} from '../types';

export const CAREER_SALARY_MODELS: Record<string, CareerSalaryModel> = {
  'software-eng': {
    careerId: 'software-eng',
    cagrPct: 14,
    remoteReadinessScore: 95,
    tuitionPaybackMonthsPublic: 4,
    tuitionPaybackMonthsPrivate: 14,
    hiringSectors: ['SaaS & Cloud Exports', 'FinTech Startups', 'Global Remote Teams', 'E-Commerce'],
    aiImpactNote:
      'AI coding tools boost individual output 2x, raising demand for full-system architects and product-minded engineers while compressing pure boilerplate roles.',
    stages: [
      {
        stageLabel: 'Entry / Junior',
        yearsRange: '0–1 yr',
        roleTitle: 'Associate Software Engineer',
        pkLocalMin: 110,
        pkLocalMax: 190,
        pkRemoteMin: 260,
        pkRemoteMax: 480,
        gccAnnualUsdMin: 28,
        gccAnnualUsdMax: 46,
        globalAnnualUsdMin: 78,
        globalAnnualUsdMax: 120,
        unlockRequirement: '2 deployed full-stack apps, Git fluency & strong DSA fundamentals',
      },
      {
        stageLabel: 'Mid-Level',
        yearsRange: '2–4 yrs',
        roleTitle: 'Software Engineer (II)',
        pkLocalMin: 240,
        pkLocalMax: 420,
        pkRemoteMin: 620,
        pkRemoteMax: 1150,
        gccAnnualUsdMin: 48,
        gccAnnualUsdMax: 78,
        globalAnnualUsdMin: 115,
        globalAnnualUsdMax: 165,
        unlockRequirement: 'Production API ownership, SQL optimization & cloud deployment',
      },
      {
        stageLabel: 'Senior / Lead',
        yearsRange: '5–8 yrs',
        roleTitle: 'Senior / Tech Lead',
        pkLocalMin: 450,
        pkLocalMax: 850,
        pkRemoteMin: 1250,
        pkRemoteMax: 2200,
        gccAnnualUsdMin: 76,
        gccAnnualUsdMax: 120,
        globalAnnualUsdMin: 155,
        globalAnnualUsdMax: 225,
        unlockRequirement: 'Distributed architecture, mentoring squads & reliability SLAs',
      },
      {
        stageLabel: 'Principal / Staff',
        yearsRange: '9–12+ yrs',
        roleTitle: 'Staff Engineer / VP Engineering',
        pkLocalMin: 850,
        pkLocalMax: 1650,
        pkRemoteMin: 2200,
        pkRemoteMax: 3800,
        gccAnnualUsdMin: 115,
        gccAnnualUsdMax: 185,
        globalAnnualUsdMin: 210,
        globalAnnualUsdMax: 340,
        unlockRequirement: 'Org-wide technical strategy, cross-region delivery & AI platform scale',
      },
    ],
    growthTracks: [
      {
        specialization: 'AI Product & Agentic Systems Engineer',
        salaryLiftPct: 38,
        demandOutlook: 'Surging',
        description: 'Build production LLM workflows, evaluation pipelines, and hybrid cloud tools.',
      },
      {
        specialization: 'Cloud Platform & DevSecOps Architect',
        salaryLiftPct: 32,
        demandOutlook: 'High',
        description: 'Own Kubernetes, multi-region resilience, and automated CI/CD security.',
      },
      {
        specialization: 'Fractional / Full-Time US Remote Contractor',
        salaryLiftPct: 115,
        demandOutlook: 'Surging',
        description: 'Earn USD-denominated compensation directly from Pakistan with senior portfolio.',
      },
    ],
    recommendedBoosters: [
      {id: 'cloud-cert', label: 'AWS / Kubernetes & System Design', multiplierPct: 16},
      {id: 'ai-tooling', label: 'Applied AI / LLM App Integration', multiplierPct: 18},
      {id: 'oss-portfolio', label: 'Strong English & Open-Source Track', multiplierPct: 14},
    ],
  },
  'data-science': {
    careerId: 'data-science',
    cagrPct: 17,
    remoteReadinessScore: 92,
    tuitionPaybackMonthsPublic: 3,
    tuitionPaybackMonthsPrivate: 12,
    hiringSectors: ['Generative AI Labs', 'Telecom & Banking Analytics', 'HealthTech', 'Global SaaS'],
    aiImpactNote:
      'Direct builders of machine learning models, retrieval pipelines, and decision analytics sit at the top of global compensation bands through 2035.',
    stages: [
      {
        stageLabel: 'Entry / Junior',
        yearsRange: '0–1 yr',
        roleTitle: 'Junior ML / Data Scientist',
        pkLocalMin: 140,
        pkLocalMax: 240,
        pkRemoteMin: 320,
        pkRemoteMax: 560,
        gccAnnualUsdMin: 34,
        gccAnnualUsdMax: 52,
        globalAnnualUsdMin: 95,
        globalAnnualUsdMax: 140,
        unlockRequirement: 'Python/SQL mastery, Kaggle/real datasets & model evaluation rigor',
      },
      {
        stageLabel: 'Mid-Level',
        yearsRange: '2–4 yrs',
        roleTitle: 'Applied AI / ML Engineer',
        pkLocalMin: 300,
        pkLocalMax: 540,
        pkRemoteMin: 750,
        pkRemoteMax: 1350,
        gccAnnualUsdMin: 56,
        gccAnnualUsdMax: 88,
        globalAnnualUsdMin: 135,
        globalAnnualUsdMax: 185,
        unlockRequirement: 'End-to-end training/RAG pipelines, MLOps & measurable business lift',
      },
      {
        stageLabel: 'Senior / Lead',
        yearsRange: '5–8 yrs',
        roleTitle: 'Lead AI Scientist / ML Architect',
        pkLocalMin: 550,
        pkLocalMax: 1050,
        pkRemoteMin: 1450,
        pkRemoteMax: 2550,
        gccAnnualUsdMin: 88,
        gccAnnualUsdMax: 138,
        globalAnnualUsdMin: 180,
        globalAnnualUsdMax: 265,
        unlockRequirement: 'Custom model fine-tuning, inference cost control & team leadership',
      },
      {
        stageLabel: 'Principal / Head',
        yearsRange: '9–12+ yrs',
        roleTitle: 'Head of AI / Chief Data Officer',
        pkLocalMin: 1000,
        pkLocalMax: 1950,
        pkRemoteMin: 2500,
        pkRemoteMax: 4200,
        gccAnnualUsdMin: 135,
        gccAnnualUsdMax: 220,
        globalAnnualUsdMin: 240,
        globalAnnualUsdMax: 410,
        unlockRequirement: 'Enterprise AI governance, research leadership & revenue impact',
      },
    ],
    growthTracks: [
      {
        specialization: 'LLM Evaluation & Domain Foundation Models',
        salaryLiftPct: 42,
        demandOutlook: 'Surging',
        description: 'Specialize in domain-grounded RAG, safety evals, and low-latency inference.',
      },
      {
        specialization: 'MLOps & Real-Time Data Platforms',
        salaryLiftPct: 30,
        demandOutlook: 'High',
        description: 'Bridge machine learning notebooks with high-throughput production pipelines.',
      },
      {
        specialization: 'Quantitative Risk & FinTech Modeling',
        salaryLiftPct: 36,
        demandOutlook: 'High',
        description: 'Apply predictive modeling to credit scoring, fraud, and GCC digital banking.',
      },
    ],
    recommendedBoosters: [
      {id: 'math-stats', label: 'Probability, Linear Algebra & Causal Stats', multiplierPct: 15},
      {id: 'mlops', label: 'PyTorch + Vector DBs & MLOps', multiplierPct: 20},
      {id: 'ms-research', label: 'Published Research / MS Specialization', multiplierPct: 16},
    ],
  },
  'cyber-security': {
    careerId: 'cyber-security',
    cagrPct: 16,
    remoteReadinessScore: 86,
    tuitionPaybackMonthsPublic: 4,
    tuitionPaybackMonthsPrivate: 13,
    hiringSectors: ['Banking & SBP Compliance', 'Cloud Security Vendors', 'Telcos', 'GCC Gov/Defense'],
    aiImpactNote:
      'AI-driven phishing and automated exploits force enterprises to expand human threat hunters, red-teamers, and cloud security architects.',
    stages: [
      {
        stageLabel: 'Entry / Analyst',
        yearsRange: '0–1 yr',
        roleTitle: 'SOC Analyst / Jr Pentester',
        pkLocalMin: 125,
        pkLocalMax: 210,
        pkRemoteMin: 280,
        pkRemoteMax: 500,
        gccAnnualUsdMin: 32,
        gccAnnualUsdMax: 50,
        globalAnnualUsdMin: 88,
        globalAnnualUsdMax: 128,
        unlockRequirement: 'Linux, TCP/IP, SIEM triage & Security+ / eJPT labs',
      },
      {
        stageLabel: 'Mid-Level',
        yearsRange: '2–4 yrs',
        roleTitle: 'Security Engineer / Red Teamer',
        pkLocalMin: 270,
        pkLocalMax: 480,
        pkRemoteMin: 680,
        pkRemoteMax: 1200,
        gccAnnualUsdMin: 54,
        gccAnnualUsdMax: 86,
        globalAnnualUsdMin: 122,
        globalAnnualUsdMax: 170,
        unlockRequirement: 'OSCP / Cloud Security certs, vulnerability remediation & incident response',
      },
      {
        stageLabel: 'Senior / Lead',
        yearsRange: '5–8 yrs',
        roleTitle: 'Principal Security Architect',
        pkLocalMin: 480,
        pkLocalMax: 900,
        pkRemoteMin: 1350,
        pkRemoteMax: 2300,
        gccAnnualUsdMin: 85,
        gccAnnualUsdMax: 135,
        globalAnnualUsdMin: 165,
        globalAnnualUsdMax: 235,
        unlockRequirement: 'Zero-trust IAM architecture, CISSP & regulatory audit leadership',
      },
      {
        stageLabel: 'Executive',
        yearsRange: '9–12+ yrs',
        roleTitle: 'CISO / Head of Cyber Defense',
        pkLocalMin: 900,
        pkLocalMax: 1750,
        pkRemoteMin: 2100,
        pkRemoteMax: 3500,
        gccAnnualUsdMin: 130,
        gccAnnualUsdMax: 215,
        globalAnnualUsdMin: 220,
        globalAnnualUsdMax: 375,
        unlockRequirement: 'Board-level risk governance & regional compliance frameworks',
      },
    ],
    growthTracks: [
      {
        specialization: 'Cloud IAM & Kubernetes Security',
        salaryLiftPct: 35,
        demandOutlook: 'Surging',
        description: 'Secure multi-cloud SaaS infrastructure for US, EU, and Gulf enterprises.',
      },
      {
        specialization: 'Offensive Security & Bug Bounty Advisory',
        salaryLiftPct: 40,
        demandOutlook: 'High',
        description: 'High-impact penetration testing backed by OSCP/CRTP credentials.',
      },
      {
        specialization: 'GCC Cyber Compliance & Governance (NCA / ISO)',
        salaryLiftPct: 55,
        demandOutlook: 'Surging',
        description: 'Strong demand in Saudi Arabia and UAE banking & critical infrastructure.',
      },
    ],
    recommendedBoosters: [
      {id: 'oscp', label: 'OSCP / Security+ / PNPT Practical Certs', multiplierPct: 22},
      {id: 'cloud-sec', label: 'AWS / Azure Security Specialty', multiplierPct: 16},
      {id: 'bug-bounty', label: 'Verified CVE / Bug Bounty Writeups', multiplierPct: 14},
    ],
  },
  'mbbs-clinical': {
    careerId: 'mbbs-clinical',
    cagrPct: 11,
    remoteReadinessScore: 28,
    tuitionPaybackMonthsPublic: 4,
    tuitionPaybackMonthsPrivate: 56,
    hiringSectors: ['Teaching Hospitals', 'Specialized Clinics', 'UK NHS / Gulf Health', 'US Residency'],
    aiImpactNote:
      'AI diagnostics assist radiologists and clinicians, but hands-on procedures, legal medical accountability, and patient trust keep physicians strongly protected.',
    stages: [
      {
        stageLabel: 'House Job / MO',
        yearsRange: '0–1 yr',
        roleTitle: 'House Officer / Medical Officer',
        pkLocalMin: 85,
        pkLocalMax: 145,
        pkRemoteMin: 140,
        pkRemoteMax: 240,
        gccAnnualUsdMin: 36,
        gccAnnualUsdMax: 58,
        globalAnnualUsdMin: 62,
        globalAnnualUsdMax: 85,
        unlockRequirement: 'PMDC full registration, clinical rotations & initial licensing prep',
      },
      {
        stageLabel: 'Postgrad Resident',
        yearsRange: '2–5 yrs',
        roleTitle: 'FCPS Resident / International SHO',
        pkLocalMin: 140,
        pkLocalMax: 240,
        pkRemoteMin: 220,
        pkRemoteMax: 380,
        gccAnnualUsdMin: 58,
        gccAnnualUsdMax: 95,
        globalAnnualUsdMin: 75,
        globalAnnualUsdMax: 115,
        unlockRequirement: 'FCPS Part-1 / PLAB / USMLE Step 1–2 CK & specialty training match',
      },
      {
        stageLabel: 'Specialist / Registrar',
        yearsRange: '6–9 yrs',
        roleTitle: 'Specialist Physician / Consultant',
        pkLocalMin: 360,
        pkLocalMax: 880,
        pkRemoteMin: 450,
        pkRemoteMax: 850,
        gccAnnualUsdMin: 105,
        gccAnnualUsdMax: 185,
        globalAnnualUsdMin: 185,
        globalAnnualUsdMax: 320,
        unlockRequirement: 'FCPS / MRCP / US Board completion + sub-specialty fellowship',
      },
      {
        stageLabel: 'Senior Consultant',
        yearsRange: '10–14+ yrs',
        roleTitle: 'Senior Consultant / Attending',
        pkLocalMin: 800,
        pkLocalMax: 2400,
        pkRemoteMin: 750,
        pkRemoteMax: 1500,
        gccAnnualUsdMin: 165,
        gccAnnualUsdMax: 310,
        globalAnnualUsdMin: 260,
        globalAnnualUsdMax: 480,
        unlockRequirement: 'Established clinical reputation, surgical volume or international attending license',
      },
    ],
    growthTracks: [
      {
        specialization: 'USMLE → US Residency & Attending Track',
        salaryLiftPct: 160,
        demandOutlook: 'High',
        description: 'Steep upfront exam/rotation effort yielding top global specialist pay.',
      },
      {
        specialization: 'PLAB / MRCP → UK NHS & GCC Consultant',
        salaryLiftPct: 95,
        demandOutlook: 'High',
        description: 'Structured UK training pathway opening high-paying UAE/Saudi consultant posts.',
      },
      {
        specialization: 'Digital Health & Clinical AI Informatics',
        salaryLiftPct: 35,
        demandOutlook: 'Surging',
        description: 'Blend medical judgment with telemedicine and clinical AI validation.',
      },
    ],
    recommendedBoosters: [
      {id: 'usmle-plab', label: 'USMLE / PLAB / MRCP Licensing Track', multiplierPct: 35},
      {id: 'subspecialty', label: 'High-Demand Subspecialty (Cardio/Derm/Radio)', multiplierPct: 24},
      {id: 'research-pubs', label: 'PubMed Clinical Research Publications', multiplierPct: 12},
    ],
  },
  'biotech-bioinfo': {
    careerId: 'biotech-bioinfo',
    cagrPct: 13,
    remoteReadinessScore: 72,
    tuitionPaybackMonthsPublic: 5,
    tuitionPaybackMonthsPrivate: 22,
    hiringSectors: ['Pharma R&D', 'Genomics & Precision Med', 'Agri-Biotech', 'EU/US Research Labs'],
    aiImpactNote:
      'Computational biology and AI protein/drug discovery rapidly expand research roles for graduates fluent in both wet-lab genetics and Python/R.',
    stages: [
      {
        stageLabel: 'Entry / Lab Associate',
        yearsRange: '0–1 yr',
        roleTitle: 'Research Associate / Jr Bioinformatician',
        pkLocalMin: 75,
        pkLocalMax: 130,
        pkRemoteMin: 180,
        pkRemoteMax: 340,
        gccAnnualUsdMin: 24,
        gccAnnualUsdMax: 38,
        globalAnnualUsdMin: 72,
        globalAnnualUsdMax: 102,
        unlockRequirement: 'Wet-lab QA/PCR proficiency + Python/R genomic pipeline skills',
      },
      {
        stageLabel: 'Mid-Level',
        yearsRange: '2–4 yrs',
        roleTitle: 'Bioinformatics Scientist / R&D Specialist',
        pkLocalMin: 160,
        pkLocalMax: 310,
        pkRemoteMin: 420,
        pkRemoteMax: 780,
        gccAnnualUsdMin: 42,
        gccAnnualUsdMax: 66,
        globalAnnualUsdMin: 98,
        globalAnnualUsdMax: 138,
        unlockRequirement: 'MS/PhD via Fulbright, DAAD, or Erasmus + NGS data analysis',
      },
      {
        stageLabel: 'Senior Scientist',
        yearsRange: '5–8 yrs',
        roleTitle: 'Senior Computational Biologist',
        pkLocalMin: 300,
        pkLocalMax: 580,
        pkRemoteMin: 820,
        pkRemoteMax: 1450,
        gccAnnualUsdMin: 68,
        gccAnnualUsdMax: 105,
        globalAnnualUsdMin: 135,
        globalAnnualUsdMax: 190,
        unlockRequirement: 'Drug discovery pipelines, clinical trials or biotech product patents',
      },
      {
        stageLabel: 'Principal / Director',
        yearsRange: '9–12+ yrs',
        roleTitle: 'Principal Investigator / Biotech Lead',
        pkLocalMin: 550,
        pkLocalMax: 1100,
        pkRemoteMin: 1300,
        pkRemoteMax: 2300,
        gccAnnualUsdMin: 98,
        gccAnnualUsdMax: 155,
        globalAnnualUsdMin: 175,
        globalAnnualUsdMax: 260,
        unlockRequirement: 'Grant leadership, regulatory approvals & R&D team management',
      },
    ],
    growthTracks: [
      {
        specialization: 'Computational Genomics & AI Drug Discovery',
        salaryLiftPct: 48,
        demandOutlook: 'Surging',
        description: 'Pair molecular biology with deep learning tools for EU/US pharma firms.',
      },
      {
        specialization: 'Fulbright / DAAD / Erasmus Funded MS-PhD',
        salaryLiftPct: 85,
        demandOutlook: 'High',
        description: 'Fastest bridge from Pakistani BS Biotech to global life-sciences salaries.',
      },
      {
        specialization: 'Clinical Trial Data & Biopharma QA',
        salaryLiftPct: 28,
        demandOutlook: 'Steady',
        description: 'Stable regional pharma & CRO career path across Karachi, Lahore & GCC.',
      },
    ],
    recommendedBoosters: [
      {id: 'bio-python', label: 'Python / R & Next-Gen Sequencing', multiplierPct: 24},
      {id: 'intl-ms', label: 'Funded Foreign MS / PhD Scholarship', multiplierPct: 28},
      {id: 'gmp-qa', label: 'Clinical Trials & Biopharma GMP Compliance', multiplierPct: 14},
    ],
  },
  'robotics-ee': {
    careerId: 'robotics-ee',
    cagrPct: 12,
    remoteReadinessScore: 54,
    tuitionPaybackMonthsPublic: 5,
    tuitionPaybackMonthsPrivate: 18,
    hiringSectors: ['Embedded & IoT', 'Solar & Power Grids', 'Industrial Automation', 'Semiconductors'],
    aiImpactNote:
      'Edge AI, electric mobility, and industrial robotics create strong hardware-plus-software hybrids resistant to pure cloud outsourcing.',
    stages: [
      {
        stageLabel: 'Entry / Graduate',
        yearsRange: '0–1 yr',
        roleTitle: 'Junior Embedded / Electrical Engineer',
        pkLocalMin: 95,
        pkLocalMax: 160,
        pkRemoteMin: 200,
        pkRemoteMax: 380,
        gccAnnualUsdMin: 28,
        gccAnnualUsdMax: 44,
        globalAnnualUsdMin: 82,
        globalAnnualUsdMax: 118,
        unlockRequirement: 'Embedded C/C++, PCB layout, PLC/control basics & working prototypes',
      },
      {
        stageLabel: 'Mid-Level',
        yearsRange: '2–4 yrs',
        roleTitle: 'Robotics / Firmware Engineer',
        pkLocalMin: 195,
        pkLocalMax: 360,
        pkRemoteMin: 480,
        pkRemoteMax: 920,
        gccAnnualUsdMin: 46,
        gccAnnualUsdMax: 74,
        globalAnnualUsdMin: 110,
        globalAnnualUsdMax: 155,
        unlockRequirement: 'ROS2, FPGA/Verilog or industrial power grid commissioning',
      },
      {
        stageLabel: 'Senior / Lead',
        yearsRange: '5–8 yrs',
        roleTitle: 'Senior Systems / ASIC Architect',
        pkLocalMin: 380,
        pkLocalMax: 740,
        pkRemoteMin: 950,
        pkRemoteMax: 1750,
        gccAnnualUsdMin: 75,
        gccAnnualUsdMax: 118,
        globalAnnualUsdMin: 145,
        globalAnnualUsdMax: 210,
        unlockRequirement: 'Full product hardware sign-off, safety certifications & team lead',
      },
      {
        stageLabel: 'Principal / Manager',
        yearsRange: '9–12+ yrs',
        roleTitle: 'Principal Hardware / Plant Director',
        pkLocalMin: 720,
        pkLocalMax: 1400,
        pkRemoteMin: 1500,
        pkRemoteMax: 2700,
        gccAnnualUsdMin: 110,
        gccAnnualUsdMax: 175,
        globalAnnualUsdMin: 190,
        globalAnnualUsdMax: 295,
        unlockRequirement: 'Multi-site energy/manufacturing capex or silicon tape-out leadership',
      },
    ],
    growthTracks: [
      {
        specialization: 'Semiconductor Verification & Embedded Firmware',
        salaryLiftPct: 45,
        demandOutlook: 'Surging',
        description: 'Work with global chip design houses operating teams in Islamabad & Lahore.',
      },
      {
        specialization: 'Renewable Microgrids & EV Power Electronics',
        salaryLiftPct: 30,
        demandOutlook: 'High',
        description: 'Rapid solar/storage industrial deployment across Pakistan & GCC.',
      },
      {
        specialization: 'Autonomous Drones & Edge Computer Vision',
        salaryLiftPct: 38,
        demandOutlook: 'High',
        description: 'Combine mechanical control with lightweight real-time AI inference.',
      },
    ],
    recommendedBoosters: [
      {id: 'embedded-c', label: 'Embedded C / RTOS & Firmware Mastery', multiplierPct: 20},
      {id: 'fpga-asic', label: 'FPGA / Verilog / Chip Design Skills', multiplierPct: 24},
      {id: 'pec-gcc', label: 'Industrial Automation & GCC Field Exp', multiplierPct: 16},
    ],
  },
  'fintech-ca': {
    careerId: 'fintech-ca',
    cagrPct: 13,
    remoteReadinessScore: 76,
    tuitionPaybackMonthsPublic: 4,
    tuitionPaybackMonthsPrivate: 14,
    hiringSectors: ['Digital Banking & Wallets', 'Big 4 Audit & Advisory', 'Venture & PE', 'GCC Corporate Finance'],
    aiImpactNote:
      'Routine bookkeeping automates quickly, shifting high compensation toward strategic FP&A, M&A valuation, compliance leadership, and FinTech product design.',
    stages: [
      {
        stageLabel: 'Entry / Trainee',
        yearsRange: '0–1 yr',
        roleTitle: 'Financial Analyst / Audit Trainee',
        pkLocalMin: 100,
        pkLocalMax: 175,
        pkRemoteMin: 210,
        pkRemoteMax: 410,
        gccAnnualUsdMin: 28,
        gccAnnualUsdMax: 45,
        globalAnnualUsdMin: 78,
        globalAnnualUsdMax: 115,
        unlockRequirement: 'Excel 3-statement modeling, SQL/BI & CAF/ACCA/CFA Level 1 progress',
      },
      {
        stageLabel: 'Mid-Level',
        yearsRange: '2–4 yrs',
        roleTitle: 'Qualified CA / Senior FinTech Analyst',
        pkLocalMin: 250,
        pkLocalMax: 480,
        pkRemoteMin: 520,
        pkRemoteMax: 980,
        gccAnnualUsdMin: 52,
        gccAnnualUsdMax: 85,
        globalAnnualUsdMin: 108,
        globalAnnualUsdMax: 155,
        unlockRequirement: 'ICAP CA / ACCA / CFA completion + deal advisory or payment ops',
      },
      {
        stageLabel: 'Manager / Lead',
        yearsRange: '5–8 yrs',
        roleTitle: 'Finance Manager / Product Risk Lead',
        pkLocalMin: 480,
        pkLocalMax: 960,
        pkRemoteMin: 1050,
        pkRemoteMax: 1850,
        gccAnnualUsdMin: 85,
        gccAnnualUsdMax: 140,
        globalAnnualUsdMin: 145,
        globalAnnualUsdMax: 215,
        unlockRequirement: 'IFRS leadership, GCC VAT/tax structuring or FinTech unit economics',
      },
      {
        stageLabel: 'Executive',
        yearsRange: '9–12+ yrs',
        roleTitle: 'CFO / Partner / VP FinTech',
        pkLocalMin: 950,
        pkLocalMax: 2200,
        pkRemoteMin: 1800,
        pkRemoteMax: 3200,
        gccAnnualUsdMin: 140,
        gccAnnualUsdMax: 250,
        globalAnnualUsdMin: 205,
        globalAnnualUsdMax: 360,
        unlockRequirement: 'Capital raising, board governance & cross-border treasury strategy',
      },
    ],
    growthTracks: [
      {
        specialization: 'GCC Advisory & Big 4 Transfer (Dubai / Riyadh)',
        salaryLiftPct: 90,
        demandOutlook: 'Surging',
        description: 'Qualified CAs and IBA/LUMS ACF grads see major tax-free pay jumps in GCC.',
      },
      {
        specialization: 'Digital Payments & Quantitative Risk Product',
        salaryLiftPct: 36,
        demandOutlook: 'High',
        description: 'Pair corporate finance with Python, SQL, and Raast/digital wallet architecture.',
      },
      {
        specialization: 'Fractional CFO for US/UK Startups',
        salaryLiftPct: 75,
        demandOutlook: 'High',
        description: 'Provide remote FP&A, SaaS metrics, and investor reporting from Pakistan.',
      },
    ],
    recommendedBoosters: [
      {id: 'ca-cfa', label: 'CA (ICAP) / CFA / ACCA Qualification', multiplierPct: 25},
      {id: 'bi-sql', label: 'SQL, Power BI & Python Automation', multiplierPct: 16},
      {id: 'ifrs-gcc', label: 'Cross-Border IFRS & Tax Structuring', multiplierPct: 14},
    ],
  },
  'ux-product': {
    careerId: 'ux-product',
    cagrPct: 13,
    remoteReadinessScore: 90,
    tuitionPaybackMonthsPublic: 4,
    tuitionPaybackMonthsPrivate: 15,
    hiringSectors: ['Global SaaS Design', 'E-Commerce & FinTech', 'Design Studios', 'AI Product Teams'],
    aiImpactNote:
      'AI speeds up wireframes and variations, making user research, design systems architecture, and AI interaction design even more valuable.',
    stages: [
      {
        stageLabel: 'Entry / Junior',
        yearsRange: '0–1 yr',
        roleTitle: 'Junior Product / UI-UX Designer',
        pkLocalMin: 95,
        pkLocalMax: 170,
        pkRemoteMin: 220,
        pkRemoteMax: 420,
        gccAnnualUsdMin: 26,
        gccAnnualUsdMax: 42,
        globalAnnualUsdMin: 78,
        globalAnnualUsdMax: 112,
        unlockRequirement: '3 end-to-end UX case studies, Figma mastery & accessibility basics',
      },
      {
        stageLabel: 'Mid-Level',
        yearsRange: '2–4 yrs',
        roleTitle: 'Product Designer',
        pkLocalMin: 210,
        pkLocalMax: 380,
        pkRemoteMin: 520,
        pkRemoteMax: 950,
        gccAnnualUsdMin: 45,
        gccAnnualUsdMax: 72,
        globalAnnualUsdMin: 108,
        globalAnnualUsdMax: 148,
        unlockRequirement: 'Design systems ownership, usability testing & measurable conversion lift',
      },
      {
        stageLabel: 'Senior / Lead',
        yearsRange: '5–8 yrs',
        roleTitle: 'Senior / Lead Product Designer',
        pkLocalMin: 380,
        pkLocalMax: 720,
        pkRemoteMin: 1050,
        pkRemoteMax: 1850,
        gccAnnualUsdMin: 72,
        gccAnnualUsdMax: 112,
        globalAnnualUsdMin: 142,
        globalAnnualUsdMax: 198,
        unlockRequirement: 'Cross-product strategy, mentoring designers & product manager alignment',
      },
      {
        stageLabel: 'Principal / Head',
        yearsRange: '9–12+ yrs',
        roleTitle: 'Head of Design / Staff UX',
        pkLocalMin: 700,
        pkLocalMax: 1350,
        pkRemoteMin: 1750,
        pkRemoteMax: 2950,
        gccAnnualUsdMin: 105,
        gccAnnualUsdMax: 165,
        globalAnnualUsdMin: 185,
        globalAnnualUsdMax: 280,
        unlockRequirement: 'Company-wide UX vision, design ops & enterprise brand systems',
      },
    ],
    growthTracks: [
      {
        specialization: 'AI-Native Workflow & Agent Interface Design',
        salaryLiftPct: 35,
        demandOutlook: 'Surging',
        description: 'Design trustworthy human-in-the-loop experiences for global AI startups.',
      },
      {
        specialization: 'Enterprise Design Systems & UX Engineering',
        salaryLiftPct: 28,
        demandOutlook: 'High',
        description: 'Bridge Figma tokens directly with React/Tailwind frontend components.',
      },
      {
        specialization: 'Remote Product Design Agency / Founding Designer',
        salaryLiftPct: 95,
        demandOutlook: 'High',
        description: 'Retainer partnerships with US/EU seed-stage software founders.',
      },
    ],
    recommendedBoosters: [
      {id: 'ux-systems', label: 'Figma Design Systems & Token Architecture', multiplierPct: 16},
      {id: 'ux-code', label: 'Frontend Prototyping (HTML/CSS/React)', multiplierPct: 18},
      {id: 'ux-research', label: 'Quantitative Funnel & User Research', multiplierPct: 14},
    ],
  },
  'tech-law': {
    careerId: 'tech-law',
    cagrPct: 11,
    remoteReadinessScore: 60,
    tuitionPaybackMonthsPublic: 5,
    tuitionPaybackMonthsPrivate: 24,
    hiringSectors: ['Corporate Law Chambers', 'Tech & Startup Counsel', 'GCC Arbitration', 'Policy & IP'],
    aiImpactNote:
      'AI accelerates legal document review, shifting premium client billing to negotiation, courtroom advocacy, AI/data privacy policy, and cross-border deals.',
    stages: [
      {
        stageLabel: 'Entry / Pupil',
        yearsRange: '0–1 yr',
        roleTitle: 'Junior Associate / Pupil',
        pkLocalMin: 75,
        pkLocalMax: 140,
        pkRemoteMin: 160,
        pkRemoteMax: 320,
        gccAnnualUsdMin: 30,
        gccAnnualUsdMax: 48,
        globalAnnualUsdMin: 85,
        globalAnnualUsdMax: 135,
        unlockRequirement: 'Bar enrollment, strong legal drafting & chamber/in-house internship',
      },
      {
        stageLabel: 'Mid-Level',
        yearsRange: '2–5 yrs',
        roleTitle: 'Corporate / Tech Legal Counsel',
        pkLocalMin: 190,
        pkLocalMax: 410,
        pkRemoteMin: 420,
        pkRemoteMax: 820,
        gccAnnualUsdMin: 56,
        gccAnnualUsdMax: 92,
        globalAnnualUsdMin: 120,
        globalAnnualUsdMax: 185,
        unlockRequirement: 'Commercial contract negotiation, IP filings or LLM/LLM-bar qualification',
      },
      {
        stageLabel: 'Senior Associate',
        yearsRange: '6–9 yrs',
        roleTitle: 'Senior Counsel / M&A Lead',
        pkLocalMin: 420,
        pkLocalMax: 880,
        pkRemoteMin: 850,
        pkRemoteMax: 1600,
        gccAnnualUsdMin: 92,
        gccAnnualUsdMax: 155,
        globalAnnualUsdMin: 165,
        globalAnnualUsdMax: 255,
        unlockRequirement: 'Independent deal closing, regulatory licensing & international arbitration',
      },
      {
        stageLabel: 'Partner / GC',
        yearsRange: '10–14+ yrs',
        roleTitle: 'Law Partner / General Counsel',
        pkLocalMin: 850,
        pkLocalMax: 2100,
        pkRemoteMin: 1500,
        pkRemoteMax: 2800,
        gccAnnualUsdMin: 145,
        gccAnnualUsdMax: 270,
        globalAnnualUsdMin: 225,
        globalAnnualUsdMax: 420,
        unlockRequirement: 'Partner book of corporate clients or multinational legal leadership',
      },
    ],
    growthTracks: [
      {
        specialization: 'Data Privacy, AI Regulation & SaaS Contracting',
        salaryLiftPct: 40,
        demandOutlook: 'Surging',
        description: 'Advise global tech startups on GDPR, SOC2 terms, and IP licensing.',
      },
      {
        specialization: 'Cross-Border Arbitration & GCC Corporate Counsel',
        salaryLiftPct: 75,
        demandOutlook: 'High',
        description: 'High-value commercial structuring with UK SQE / New York Bar / LLM.',
      },
      {
        specialization: 'Venture Capital & Startup Incorporation Advisory',
        salaryLiftPct: 32,
        demandOutlook: 'High',
        description: 'Structure SAFE notes, ESOPs, and Delaware/DIFC/ADGM holding structures.',
      },
    ],
    recommendedBoosters: [
      {id: 'llm-bar', label: 'Foreign LLM / UK SQE / NY Bar Track', multiplierPct: 28},
      {id: 'privacy-ip', label: 'CIPP Data Privacy & SaaS IP Specialization', multiplierPct: 20},
      {id: 'moot-drafting', label: 'Moot Advocacy & Commercial Contract Speed', multiplierPct: 14},
    ],
  },
};

export interface InterpolatedSalaryResult {
  min: number;
  median: number;
  max: number;
  currencyUnit: 'PKR_K_MO' | 'USD_K_YR';
  roleTitle: string;
  stageLabel: string;
  curvePoints: Array<{year: number; min: number; median: number; max: number}>;
}

function getTierMultiplier(tier: DegreeTier): number {
  if (tier === 'tier1_uni') return 1.14;
  if (tier === 'skills_first') return 0.96;
  return 1.0;
}

function getStageBandForMarket(
  stage: CareerSalaryModel['stages'][number],
  market: SalaryMarket,
): {min: number; max: number; unit: 'PKR_K_MO' | 'USD_K_YR'} {
  if (market === 'pk_local') {
    return {min: stage.pkLocalMin, max: stage.pkLocalMax, unit: 'PKR_K_MO'};
  }
  if (market === 'pk_remote') {
    return {min: stage.pkRemoteMin, max: stage.pkRemoteMax, unit: 'PKR_K_MO'};
  }
  if (market === 'gcc') {
    return {min: stage.gccAnnualUsdMin, max: stage.gccAnnualUsdMax, unit: 'USD_K_YR'};
  }
  return {min: stage.globalAnnualUsdMin, max: stage.globalAnnualUsdMax, unit: 'USD_K_YR'};
}

export function computeSalaryTrajectory(
  model: CareerSalaryModel,
  market: SalaryMarket,
  experienceYears: number,
  degreeTier: DegreeTier,
  boosterIds: string[],
): InterpolatedSalaryResult {
  const tierMult = getTierMultiplier(degreeTier);
  const boosterLift = model.recommendedBoosters
    .filter((b) => boosterIds.includes(b.id))
    .reduce((sum, b) => sum + b.multiplierPct / 100, 0);
  const totalMult = tierMult * (1 + boosterLift);

  const anchors = [0, 3, 6.5, 11];
  const unit = getStageBandForMarket(model.stages[0], market).unit;

  const evalAtYear = (yr: number) => {
    const clamped = Math.max(0, Math.min(12, yr));
    let idx = 0;
    while (idx < anchors.length - 2 && clamped > anchors[idx + 1]) {
      idx++;
    }
    const a0 = anchors[idx];
    const a1 = anchors[idx + 1];
    const t = Math.max(0, Math.min(1, (clamped - a0) / Math.max(0.5, a1 - a0)));
    const b0 = getStageBandForMarket(model.stages[idx], market);
    const b1 = getStageBandForMarket(model.stages[idx + 1], market);

    // Extra growth above year 11 up to year 12
    const extraFactor = clamped > 11 ? 1 + (clamped - 11) * 0.05 : 1;
    const rawMin = (b0.min + (b1.min - b0.min) * t) * totalMult * extraFactor;
    const rawMax = (b0.max + (b1.max - b0.max) * t) * totalMult * extraFactor;
    const min = Math.round(rawMin);
    const max = Math.round(rawMax);
    const median = Math.round((min + max) / 2);

    const stageIdx = clamped < 1.5 ? 0 : clamped < 4.5 ? 1 : clamped < 8.5 ? 2 : 3;
    return {
      min,
      median,
      max,
      roleTitle: model.stages[stageIdx].roleTitle,
      stageLabel: model.stages[stageIdx].stageLabel,
    };
  };

  const current = evalAtYear(experienceYears);
  const curvePoints = [0, 2, 4, 6, 8, 10, 12].map((year) => {
    const pt = evalAtYear(year);
    return {year, min: pt.min, median: pt.median, max: pt.max};
  });

  return {
    ...current,
    currencyUnit: unit,
    curvePoints,
  };
}

export function formatSalaryValue(value: number, unit: 'PKR_K_MO' | 'USD_K_YR'): string {
  if (unit === 'PKR_K_MO') {
    if (value >= 1000) {
      return `PKR ${(value / 1000).toFixed(2)}M`;
    }
    return `PKR ${value}k`;
  }
  return `$${value}k`;
}
