import {
  CertificationItem,
  CompetencyDomain,
  EducationItem,
  EnterpriseInitiative,
  HeroKpiItem,
  LeadershipItem,
  LocalizedString,
  PortfolioProject,
  ProjectCategory,
} from '../types/portfolio';

export const PROFILE_DATA = {
  fullName: 'Muhammad Hanif Naufal',
  roles: 'Data Analyst • IT Business Analyst • IT Project Coordinator',
  location: {
    id: 'Tangerang Selatan, Banten, Indonesia',
    en: 'Tangerang Selatan, Banten, Indonesia',
  } as LocalizedString,
  academicStatus: {
    id: 'S1 Sistem Informasi, Telkom University Jakarta — IPK 3.53',
    en: 'B.Sc. in Information Systems, Telkom University Jakarta — GPA 3.53',
  } as LocalizedString,
  valueProposition: {
    id: 'Spesialis sistem informasi dan analitik data dengan rekam jejak teruji di lingkungan korporasi energi nasional (PT Pertamina Patra Niaga). Mengintegrasikan rekayasa pipeline ETL & Cloud BI, pemodelan semantik bebas distorsi, perancangan purwarupa berbasis User-Centered Design, serta tata kelola proyek TI paralel yang memangkas linimasa pengembangan secara terukur.',
    en: 'Information Systems and Data Analytics specialist with a proven track record in national enterprise energy operations (PT Pertamina Patra Niaga). Bridging ETL & Cloud BI engineering, distortion-free semantic data modeling, User-Centered Design functional prototyping, and parallel IT project execution to deliver measurable operational efficiency.',
  } as LocalizedString,
  email: 'mhanifn824@gmail.com',
  phoneRaw: '087773404591',
  phoneFormatted: '+62 877-7340-4591',
  whatsappUrl: 'https://wa.me/6287773404591',
  linkedinUrl: 'https://www.linkedin.com/in/muhammad-hanif-naufal-0ba686288',
  githubUrl: 'https://github.com/mhanifn824',
  cvUrl: '/cv-muhammad-hanif-naufal.pdf',
  profilePhotoUrl: '/profile-hanif-naufal.jpg',
  avatarPhotoUrl: '/avatar-hanif-naufal.jpg',
};

export const UI_LABELS = {
  nav: {
    summary: { id: 'Ringkasan', en: 'Overview' },
    enterprise: { id: 'Pengalaman Enterprise', en: 'Enterprise Experience' },
    projects: { id: 'Studi Kasus & Proyek', en: 'Case Studies & Projects' },
    competencies: { id: 'Kompetensi', en: 'Competencies' },
    certifications: { id: 'Sertifikasi', en: 'Certifications' },
    contact: { id: 'Kontak', en: 'Contact' },
    downloadCv: { id: 'Unduh CV (PDF)', en: 'Download CV (PDF)' },
  },
  hero: {
    eyebrow: {
      id: 'PORTOFOLIO EKSEKUTIF • DATA, SISTEM & TATA KELOLA PROYEK TI',
      en: 'EXECUTIVE PORTFOLIO • DATA, SYSTEMS & IT PROJECT GOVERNANCE',
    },
    exploreEnterprise: {
      id: 'Tinjau Studi Kasus Enterprise',
      en: 'Review Enterprise Case Studies',
    },
    downloadCv: {
      id: 'Unduh CV Resmi (PDF)',
      en: 'Download Official CV (PDF)',
    },
    impactStripTitle: {
      id: 'METRIK DAMPAK TERVALIDASI',
      en: 'VALIDATED IMPACT METRICS',
    },
  },
  enterprise: {
    eyebrow: {
      id: 'FEATURED ENTERPRISE SHOWCASE',
      en: 'FEATURED ENTERPRISE SHOWCASE',
    },
    company: 'PT Pertamina Patra Niaga',
    role: {
      id: 'Information System Analyst Intern (Subfungsi PISD)',
      en: 'Information System Analyst Intern (PISD Sub-function)',
    },
    periodAndCity: {
      id: 'Jan 2026 – Jul 2026 | Jakarta',
      en: 'Jan 2026 – Jul 2026 | Jakarta',
    },
    sectionDescription: {
      id: 'Empat inisiatif strategis lintas rekayasa Business Intelligence, optimasi Semantic Model, akselerasi SDLC berbasis purwarupa fungsional, dan audit kesiapan migrasi pangkalan data enterprise.',
      en: 'Four strategic initiatives spanning Cloud Business Intelligence engineering, Semantic Model optimization, prototype-driven SDLC acceleration, and enterprise database migration readiness auditing.',
    },
    challengeLabel: { id: '01. Tantangan Bisnis & Teknis', en: '01. Business & Technical Challenge' },
    solutionLabel: { id: '02. Solusi Teknis & Arsitektur', en: '02. Technical Solution & Architecture' },
    impactLabel: { id: '03. Dampak Terukur', en: '03. Measurable Impact' },
    toolsLabel: { id: '04. Tools & Instrumen Teknis', en: '04. Tools & Technical Stack' },
    chartHeader: { id: 'VISUALISASI METRIK EKSEKUTIF', en: 'EXECUTIVE METRIC VISUALIZATION' },
  },
  projects: {
    eyebrow: {
      id: 'ARSIP REKAYASA SISTEM & ANALITIK',
      en: 'SYSTEMS ENGINEERING & ANALYTICS ARCHIVE',
    },
    title: {
      id: 'Studi Kasus & Portofolio Proyek',
      en: 'Case Studies & Project Portfolio',
    },
    subtitle: {
      id: 'Enam proyek terstruktur mencakup Data Warehouse & BI, Integrasi Sistem Enterprise, Analisis Proses Bisnis, Manajemen Proyek TI (PMBOK/Agile), Data Mining, dan Implementasi SAP ERP.',
      en: 'Six structured projects covering Data Warehousing & BI, Enterprise Application Integration, Business Process Analysis, IT Project Management (PMBOK/Agile), Data Mining, and SAP ERP Implementation.',
    },
    activeSkillNotice: {
      id: 'Menampilkan proyek yang menggunakan kompetensi:',
      en: 'Highlighting projects utilizing competency:',
    },
    clearSkillFilter: {
      id: 'Reset Sorotan Skill',
      en: 'Clear Skill Highlight',
    },
    inspectCaseStudy: {
      id: 'Buka Studi Kasus',
      en: 'Open Case Study',
    },
    modal: {
      close: { id: 'Tutup', en: 'Close' },
      problem: { id: 'Masalah Bisnis & Konteks', en: 'Business Problem & Context' },
      approach: { id: 'Pendekatan Teknis & Metodologi', en: 'Technical Approach & Methodology' },
      deliverables: { id: 'Deliverables Utama', en: 'Key Deliverables' },
      techStack: { id: 'Arsitektur & Tech Stack', en: 'Architecture & Tech Stack' },
      dwbiChartsTitle: {
        id: 'Dasbor Analitik Aktual — Data Warehouse & BI',
        en: 'Actual Analytics Dashboard — Data Warehouse & BI',
      },
      dwbiTabCategory: { id: 'Kategori Produk', en: 'Product Categories' },
      dwbiTabYearly: { id: 'Tren Tahunan (2017–2020)', en: 'Annual Trend (2017–2020)' },
      dwbiTabCluster: { id: 'Klasterisasi Produk', en: 'Product Clustering' },
    },
  },
  competencies: {
    eyebrow: {
      id: 'STRUCTURED COMPETENCY MATRIX',
      en: 'STRUCTURED COMPETENCY MATRIX',
    },
    title: {
      id: 'Matriks Kompetensi & Bukti Implementasi',
      en: 'Competency Matrix & Implementation Evidence',
    },
    subtitle: {
      id: 'Tanpa klaim persentase subjektif. Klik salah satu tag keahlian di bawah untuk menyorot inisiatif enterprise dan proyek nyata yang membuktikan penerapan kompetensi tersebut.',
      en: 'Zero arbitrary skill percentages. Click any skill tag below to dynamically surface the enterprise initiatives and technical projects that verify hands-on implementation.',
    },
    interactiveHint: {
      id: 'Klik tag keahlian untuk memfilter bukti proyek terkait',
      en: 'Click any skill tag to inspect verified project evidence',
    },
    evidenceHeader: {
      id: 'BUKTI IMPLEMENTASI TERVERIFIKASI UNTUK:',
      en: 'VERIFIED IMPLEMENTATION EVIDENCE FOR:',
    },
    enterpriseBadge: { id: 'Inisiatif Enterprise Pertamina', en: 'Pertamina Enterprise Initiative' },
    projectBadge: { id: 'Studi Kasus Proyek', en: 'Project Case Study' },
    openEvidence: { id: 'Buka Detail', en: 'Inspect' },
  },
  credentials: {
    eyebrow: {
      id: 'KREDENSIAL AKADEMIK, SERTIFIKASI & KEPEMIMPINAN',
      en: 'ACADEMIC CREDENTIALS, CERTIFICATIONS & LEADERSHIP',
    },
    title: {
      id: 'Pendidikan, Sertifikasi Terverifikasi & Organisasi',
      en: 'Education, Verified Certifications & Leadership',
    },
    educationTitle: { id: 'Riwayat Pendidikan', en: 'Academic Background' },
    leadershipTitle: { id: 'Pengalaman Kepemimpinan & Organisasi', en: 'Leadership & Organizational Experience' },
    certificationsTitle: {
      id: 'Sertifikasi Profesional & Uji Kompetensi Bahasa',
      en: 'Professional Certifications & Language Proficiency',
    },
    verifyCredential: { id: 'Verifikasi Sertifikat Resmi', en: 'Verify Official Credential' },
    officialDocLabel: { id: 'No. Dokumen Resmi', en: 'Official Document No.' },
    credentialIdLabel: { id: 'ID Kredensial', en: 'Credential ID' },
  },
  contact: {
    eyebrow: {
      id: 'KONEKSI EKSEKUTIF & REKRUTMEN',
      en: 'EXECUTIVE & RECRUITMENT INQUIRIES',
    },
    title: {
      id: 'Siap Berkontribusi pada Tim Data, Sistem & Proyek TI Anda',
      en: 'Ready to Contribute to Your Data, Systems & IT Project Teams',
    },
    subtitle: {
      id: 'Terbuka untuk peluang profesional penuh waktu maupun kolaborasi strategis pada peran Data Analyst, Business Intelligence, IT Business Analyst, dan IT Project Coordinator.',
      en: 'Available for full-time opportunities and strategic engagements across Data Analytics, Business Intelligence, IT Business Analysis, and IT Project Coordination.',
    },
    copyEmail: { id: 'Salin Email', en: 'Copy Email' },
    copyPhone: { id: 'Salin Nomor Telepon', en: 'Copy Phone Number' },
    copiedToast: { id: 'Tersalin!', en: 'Copied!' },
    cvNote: {
      id: 'Catatan berkas lokal: pastikan file CV PDF final diletakkan pada public/cv-muhammad-hanif-naufal.pdf.',
      en: 'Local asset note: ensure your final CV PDF is placed at public/cv-muhammad-hanif-naufal.pdf.',
    },
  },
};

export const PROJECT_CATEGORIES: { id: ProjectCategory; label: LocalizedString }[] = [
  { id: 'all', label: { id: 'Semua', en: 'All' } },
  { id: 'data-bi', label: { id: 'Data & BI', en: 'Data & BI' } },
  { id: 'business-analysis', label: { id: 'Business Analysis', en: 'Business Analysis' } },
  { id: 'it-project-erp', label: { id: 'IT Project & ERP', en: 'IT Project & ERP' } },
  { id: 'web-integration', label: { id: 'Web & Integrasi', en: 'Web & Integration' } },
];

export const HERO_KPIS: HeroKpiItem[] = [
  {
    id: 'kpi-sdlc',
    type: 'sdlc-reduction',
    startValue: 291,
    targetValue: 120,
    decimals: 0,
    badge: { id: 'Hemat 58,8%', en: '58.8% Saved' },
    label: {
      id: 'Efisiensi SDLC Web BRAIN via Purwarupa & Parallel Development',
      en: 'Web BRAIN SDLC Efficiency via Prototyping & Parallel Development',
    },
    sublabel: {
      id: 'Pemangkasan 171 Man-Days estimasi pengembangan',
      en: '171 Man-Days reduction from initial engineering baseline',
    },
  },
  {
    id: 'kpi-audit',
    type: 'records-audited',
    targetValue: 567720,
    decimals: 0,
    suffix: '+',
    badge: { id: '22 Megaproyek', en: '22 Megaprojects' },
    label: {
      id: 'Data Baseline Diaudit lintas 22 Megaproyek',
      en: 'Baseline Records Audited across 22 Megaprojects',
    },
    sublabel: {
      id: 'Validasi integritas kesiapan migrasi ekosistem Web BRAIN',
      en: 'Integrity validation for Web BRAIN database migration',
    },
  },
  {
    id: 'kpi-ewtp',
    type: 'ewtp-progress',
    targetValue: 72.06,
    decimals: 2,
    badge: { id: 'Ahead of Schedule', en: 'Ahead of Schedule' },
    label: {
      id: 'Validasi Progres Megaproyek New EWTP Balongan — Ahead of Schedule',
      en: 'New EWTP Balongan Megaproject Progress Validation — Ahead of Schedule',
    },
    sublabel: {
      id: 'Varians positif +14,33% terhadap baseline rencana',
      en: '+14.33% positive schedule variance above plan baseline',
    },
  },
  {
    id: 'kpi-gpa',
    type: 'academic-gpa',
    targetValue: 3.53,
    decimals: 2,
    badge: { id: 'EPrT 513 — CEFR B1', en: 'EPrT 513 — CEFR B1' },
    label: {
      id: 'IPK Sistem Informasi Telkom University Jakarta | EPrT 513 — CEFR B1',
      en: 'Information Systems GPA, Telkom University Jakarta | EPrT 513 — CEFR B1',
    },
    sublabel: {
      id: 'Skala 4.00 • Telkom University Language Center Terverifikasi',
      en: '4.00 Scale • Verified Telkom University Language Center',
    },
  },
];

export const ENTERPRISE_INITIATIVES: EnterpriseInitiative[] = [
  {
    id: 'ewtp-balongan',
    shortCode: 'INIT-01',
    tabLabel: {
      id: 'Pipeline ETL & BI Cloud (New EWTP Balongan)',
      en: 'ETL Pipeline & Cloud BI (New EWTP Balongan)',
    },
    title: {
      id: 'Rekayasa Pipeline ETL & Cloud BI Pemantauan Megaproyek New EWTP Balongan',
      en: 'ETL Pipeline & Cloud BI Engineering for New EWTP Balongan Megaproject',
    },
    highlightBadge: {
      id: '72,06% Aktual (+14,33% Ahead of Schedule)',
      en: '72.06% Actual (+14.33% Ahead of Schedule)',
    },
    secondaryBadge: {
      id: 'Plan Baseline: 57,73%',
      en: 'Plan Baseline: 57.73%',
    },
    challenge: {
      id: 'Pelaporan progres megaproyek New EWTP Balongan membutuhkan konsolidasi data multi-sumber yang presisi dan bebas keterlambatan rekonsiliasi manual agar manajemen Subfungsi PISD dapat memvalidasi deviasi jadwal secara objektif.',
      en: 'Monitoring the New EWTP Balongan megaproject required accurate multi-source data consolidation free from manual reconciliation lag so PISD leadership could objectively validate schedule deviations.',
    },
    solution: {
      id: 'Merancang pipeline ekstraksi dan transformasi data otomatis menggunakan Power Query (M-Language), menstrukturkan model data Star Schema, serta men-deploy dasbor eksekutif interaktif pada ekosistem Power BI Desktop & Cloud.',
      en: 'Engineered an automated data extraction and transformation pipeline using Power Query (M-Language), structured a clean Star Schema data model, and deployed interactive executive reporting to Power BI Desktop & Cloud.',
    },
    impact: {
      id: 'Memvalidasi capaian progres aktual megaproyek sebesar 72,06% dibandingkan target rencana 57,73%, membuktikan kinerja eksekusi +14,33% lebih cepat dari jadwal (Ahead of Schedule) untuk pengambilan keputusan eksekutif.',
      en: 'Validated actual megaproject completion at 72.06% against the 57.73% planned baseline, proving a +14.33% ahead-of-schedule variance for executive decision-making.',
    },
    impactBullets: {
      id: [
        'Capaian aktual tervalidasi pada angka 72,06% terhadap rencana 57,73%.',
        'Varians jadwal positif sebesar +14,33% (Ahead of Schedule).',
        'Otomasi pembaruan pelaporan Cloud BI bagi pemangku kepentingan Subfungsi PISD.',
      ],
      en: [
        'Validated actual physical/project progress at 72.06% vs. 57.73% planned target.',
        'Confirmed +14.33% positive schedule variance (Ahead of Schedule).',
        'Automated Cloud BI visibility for PISD sub-function stakeholders.',
      ],
    },
    tools: [
      'Power BI (Desktop & Cloud)',
      'Power Query (M-Language)',
      'Advanced DAX',
      'Star Schema Data Modeling',
    ],
    disclaimer: {
      id: 'Visualisasi ilustratif berdasarkan metrik tervalidasi',
      en: 'Illustrative visualization based on validated metrics',
    },
  },
  {
    id: 'masterlist-etsp',
    shortCode: 'INIT-02',
    tabLabel: {
      id: 'Optimasi Semantic Model (Masterlist ETSP)',
      en: 'Semantic Model Optimization (Masterlist ETSP)',
    },
    title: {
      id: 'Optimasi Semantic Model & Tata Kelola Dokumen Teknik Masterlist ETSP',
      en: 'Semantic Model Optimization & Engineering Document Governance (Masterlist ETSP)',
    },
    highlightBadge: {
      id: 'Resolusi Distorsi Agregasi 69.845%',
      en: 'Resolved 69,845% Aggregation Distortion',
    },
    secondaryBadge: {
      id: 'Aggregation Trap & Context Transition Fixed',
      en: 'Aggregation Trap & Context Transition Fixed',
    },
    challenge: {
      id: 'Model pelaporan awal Masterlist ETSP mengalami anomali perhitungan masif berupa distorsi agregasi hingga 69.845% akibat Aggregation Trap dan Context Transition, sekaligus mencampuradukkan dokumen aktif dengan dokumen teknik yang telah kedaluwarsa.',
      en: 'The legacy Masterlist ETSP reporting model suffered from a massive 69,845% aggregation distortion triggered by an Aggregation Trap and improper Context Transition, while mixing active records with expired engineering documents.',
    },
    solution: {
      id: 'Merekonstruksi relasi Semantic Model berbasis Star Schema, menulis ulang formula Advanced DAX dengan kontrol konteks filter eksplisit, serta membangun logika karantina otomatis bagi dokumen berstatus kedaluwarsa (expired).',
      en: 'Re-architected the Semantic Model relationships around a strict Star Schema, rewrote Advanced DAX measures with explicit filter-context governance, and implemented automated quarantine logic for expired documents.',
    },
    impact: {
      id: 'Mengeliminasi penuh distorsi agregasi 69.845% dan menertibkan tata kelola 447 dokumen teknik menjadi 245 Dokumen Aktif Tervalidasi (54,81%) serta 202 Dokumen Kedaluwarsa Terkarantina Otomatis (45,19%).',
      en: 'Completely eliminated the 69,845% aggregation distortion and governed all 447 engineering documents into 245 Validated Active Documents (54.81%) and 202 Auto-Quarantined Expired Documents (45.19%).',
    },
    impactBullets: {
      id: [
        'Eliminasi tuntas anomali distorsi agregasi 69.845% pada pelaporan KPI.',
        '245 Dokumen Aktif Tervalidasi siap digunakan sebagai rujukan operasional.',
        '202 Dokumen Kedaluwarsa (Expired) terkarantina otomatis dari total 447 dokumen teknik.',
      ],
      en: [
        '100% elimination of the 69,845% KPI aggregation distortion anomaly.',
        '245 Active Validated Documents separated cleanly for operational reference.',
        '202 Expired Documents automatically quarantined out of 447 total technical records.',
      ],
    },
    tools: [
      'Power BI (Desktop & Cloud)',
      'Advanced DAX',
      'Star Schema Data Modeling',
      'Power Query (M-Language)',
    ],
  },
  {
    id: 'web-brain-sdlc',
    shortCode: 'INIT-03',
    tabLabel: {
      id: 'Redesain UI/UX & Purwarupa Web BRAIN',
      en: 'UI/UX Redesign & Web BRAIN Prototyping',
    },
    title: {
      id: 'Konstruksi Ulang UCD, Purwarupa Fungsional Laravel & Akselerasi SDLC Web BRAIN',
      en: 'UCD Reconstruction, Functional Laravel Prototype & Web BRAIN SDLC Acceleration',
    },
    highlightBadge: {
      id: '291 → 120 Man-Days (Hemat 58,8%)',
      en: '291 → 120 Man-Days (58.8% Saved)',
    },
    secondaryBadge: {
      id: '4 Modul Inti Purwarupa Aktif',
      en: '4 Core Prototype Modules Built',
    },
    challenge: {
      id: 'Antarmuka lama modul Dashboard Document mengalami masalah data occlusion yang menghambat visibilitas informasi penting, sementara estimasi awal pengembangan sistem Web BRAIN secara sekuensial memakan waktu hingga 291 Man-Days.',
      en: 'The legacy Dashboard Document interface suffered from severe data occlusion that obscured critical metadata, while the initial sequential SDLC estimate for Web BRAIN stood at 291 Man-Days.',
    },
    solution: {
      id: 'Mendesain ulang modul Dashboard Document berbasis User-Centered Design (UCD) untuk mengeliminasi data occlusion, membangun purwarupa fungsional menggunakan Laravel, Tailwind CSS, dan JavaScript (modul brain, preview, smart-search, dan chat-ai), serta menerapkan strategi Parallel Development dan penyelarasan teknis vendor.',
      en: 'Reconstructed the Dashboard Document module using User-Centered Design (UCD) principles to eliminate data occlusion, built a working prototype in Laravel, Tailwind CSS, and JavaScript (covering brain, preview, smart-search, and chat-ai modules), and instituted Parallel Development alongside vendor technical negotiation.',
    },
    impact: {
      id: 'Memangkas linimasa pengembangan SDLC secara drastis dari 291 Man-Days menjadi 120 Man-Days — menghemat 171 Man-Days (efisiensi 58,8%) sekaligus menetapkan acuan spesifikasi teknis yang presisi bagi tim pengembang.',
      en: 'Compressed the SDLC engineering timeline from 291 Man-Days down to 120 Man-Days — saving 171 Man-Days (58.8% efficiency gain) while providing unambiguous functional specifications.',
    },
    impactBullets: {
      id: [
        'Reduksi estimasi SDLC dari 291 Man-Days ke 120 Man-Days (efisiensi 58,8%).',
        'Eliminasi data occlusion pada modul Dashboard Document melalui pendekatan UCD.',
        'Purwarupa fungsional mencakup 4 modul interaktif: brain, preview, smart-search, dan chat-ai.',
      ],
      en: [
        'Reduced SDLC timeline from 291 Man-Days to 120 Man-Days (58.8% reduction).',
        'Eliminated UI data occlusion in Dashboard Document through UCD restructuring.',
        'Delivered functional prototype across 4 modules: brain, preview, smart-search, and chat-ai.',
      ],
    },
    tools: [
      'Laravel (PHP)',
      'Tailwind CSS',
      'JavaScript',
      'User-Centered Design (UCD)',
      'Figma',
      'SDLC (Parallel Development)',
      'Vendor Negotiation',
    ],
  },
  {
    id: 'data-audit-migration',
    shortCode: 'INIT-04',
    tabLabel: {
      id: 'Audit Integritas & Migrasi Data',
      en: 'Data Integrity Audit & Migration',
    },
    title: {
      id: 'Audit Validasi Integritas 567.720+ Rekaman Historis untuk Migrasi Ekosistem Web BRAIN',
      en: 'Integrity Validation Audit of 567,720+ Historical Records for Web BRAIN Migration',
    },
    highlightBadge: {
      id: '567.720+ Rekaman | 22 Megaproyek',
      en: '567,720+ Records | 22 Megaprojects',
    },
    secondaryBadge: {
      id: '100% Cakupan Portofolio Baseline',
      en: '100% Baseline Portfolio Coverage',
    },
    challenge: {
      id: 'Transisi menuju pangkalan data digital terpusat Web BRAIN menuntut kesiapan ratusan ribu data baseline historis dari puluhan megaproyek yang memiliki potensi inkonsistensi format, anomali referensi, dan duplikasi.',
      en: 'Transitioning to the centralized Web BRAIN digital database ecosystem required preparing hundreds of thousands of historical baseline records across dozens of megaprojects prone to formatting inconsistencies and reference anomalies.',
    },
    solution: {
      id: 'Melaksanakan audit validasi integritas data secara sistematis dan terstruktur terhadap 567.720+ rekaman historis lintas 22 megaproyek, mencakup pemeriksaan kelengkapan atribut, konsistensi skema, dan kesiapan pemetaan pangkalan data.',
      en: 'Executed a structured, systematic data integrity and schema validation audit across 567,720+ historical baseline records spanning 22 megaprojects to verify attribute completeness, relational consistency, and migration mapping readiness.',
    },
    impact: {
      id: 'Menjamin kesiapan migrasi 567.720+ data baseline tervalidasi dari seluruh 22 megaproyek ke dalam ekosistem pangkalan data digital Web BRAIN dengan fondasi integritas data yang bersih dan dapat dipertanggungjawabkan.',
      en: 'Secured migration readiness for 567,720+ validated baseline records across all 22 megaprojects into the Web BRAIN digital database ecosystem with clean, auditable data governance.',
    },
    impactBullets: {
      id: [
        '567.720+ rekaman data baseline historis selesai diaudit dan divalidasi.',
        'Cakupan penuh atas 22 megaproyek strategis dalam portofolio.',
        'Standardisasi kesiapan migrasi menuju ekosistem pangkalan data digital Web BRAIN.',
      ],
      en: [
        '567,720+ historical baseline records audited and structurally validated.',
        'Full governance coverage across 22 strategic megaprojects.',
        'Standardized schema readiness for ingestion into the Web BRAIN digital database.',
      ],
    },
    tools: [
      'SQL',
      'Power Query (M-Language)',
      'Analytical Thinking',
      'Star Schema Data Modeling',
    ],
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'dwbi-sales',
    code: 'PRJ-01',
    category: 'data-bi',
    categoryLabel: { id: 'Data & BI', en: 'Data & BI' },
    title: {
      id: 'Sales Performance Dashboard, Data Warehouse & Predictive Analytics (DWBI)',
      en: 'Sales Performance Dashboard, Data Warehouse & Predictive Analytics (DWBI)',
    },
    subtitle: {
      id: 'Star Schema Enterprise Data Warehouse, Pipeline ETL Pentaho, OLAP, Klasterisasi & Forecasting',
      en: 'Star Schema Enterprise Data Warehouse, Pentaho ETL Pipeline, OLAP, Clustering & Forecasting',
    },
    summary: {
      id: 'Konsolidasi sumber data heterogen (SQL, CSV, JSON) menjadi Single Source of Truth berarsitektur Star Schema di MySQL untuk menyajikan analitik penjualan aktual 2,16M vs Target 1,71M, klasterisasi produk, dan peramalan.',
      en: 'Consolidated heterogeneous data sources (SQL, CSV, JSON) into a MySQL Star Schema Single Source of Truth powering executive dashboards (2.16M Actual Sales vs. 1.71M Target), product clustering, and forecasting.',
    },
    keyMetricBadge: {
      id: 'Sales 2,16M vs Target 1,71M • YoY +7,64%',
      en: 'Sales 2.16M vs Target 1.71M • YoY +7.64%',
    },
    businessProblem: {
      id: 'Data transaksi penjualan tersebar dalam format terpisah (basis data relasional SQL, berkas CSV operasional, dan log JSON) sehingga menyulitkan evaluasi pencapaian target penjualan, analisis kontribusi kategori produk, serta pemetaan segmentasi produk secara menyeluruh.',
      en: 'Transactional sales records were fragmented across disparate formats (relational SQL tables, operational CSV exports, and JSON logs), obstructing unified target tracking, product category contribution analysis, and portfolio segmentation.',
    },
    technicalApproach: {
      id: [
        'Membangun pipeline ETL end-to-end menggunakan Pentaho Data Integration untuk mengekstraksi, membersihkan, dan menyatukan sumber SQL, CSV, dan JSON ke dalam MySQL Data Warehouse.',
        'Merancang arsitektur Star Schema sebagai Single Source of Truth guna mendukung operasi OLAP multidimensi berkecepatan tinggi.',
        'Mengembangkan visualisasi eksekutif interaktif pada Power BI dan Google Looker Studio untuk memantau KPI penjualan, tren tahunan 2017–2020, dan rasio efisiensi.',
        'Menerapkan model Klasterisasi (3 segmen produk) dan Forecasting untuk mendukung perencanaan inventori dan strategi komersial berbasis data.',
      ],
      en: [
        'Engineered end-to-end ETL pipelines in Pentaho Data Integration to extract, cleanse, and unify SQL, CSV, and JSON feeds into a centralized MySQL Data Warehouse.',
        'Designed a dimensional Star Schema as a Single Source of Truth to power high-performance multidimensional OLAP slicing.',
        'Built interactive executive dashboards in Power BI and Google Looker Studio tracking sales vs. target, 2017–2020 annual trends, and efficiency ratios.',
        'Applied 3-tier product clustering and time-series forecasting models to guide data-driven inventory and commercial planning.',
      ],
    },
    deliverables: {
      id: [
        'Arsitektur Star Schema Data Warehouse terpusat pada MySQL (Single Source of Truth)',
        'Workflow ETL otomatis Pentaho Data Integration (SQL, CSV, JSON)',
        'Executive Sales & OLAP Dashboard di Power BI & Google Looker Studio (Total Sales 2,16M | Efficiency Ratio 3,65)',
        'Model Segmentasi 3 Klaster Produk (33.772, 263, dan 21 entri) & Modul Forecasting',
      ],
      en: [
        'Centralized MySQL Star Schema Data Warehouse (Single Source of Truth)',
        'Automated multi-source Pentaho Data Integration ETL workflows (SQL, CSV, JSON)',
        'Executive Sales & OLAP Dashboards in Power BI & Google Looker Studio (2.16M Total Sales | 3.65 Efficiency Ratio)',
        '3-Cluster Product Segmentation Model (33,772; 263; and 21 entries) & Forecasting Module',
      ],
    },
    techStack: [
      'Star Schema Data Modeling',
      'Pentaho (ETL)',
      'MySQL',
      'SQL',
      'Power BI (Desktop & Cloud)',
      'Google Looker Studio',
      'OLAP',
    ],
    dwbiData: {
      kpis: [
        {
          label: { id: 'Total Sales Aktual', en: 'Actual Total Sales' },
          value: { id: '2,16M', en: '2.16M' },
          subtext: { id: 'Melampaui Target 1,71M (+26,3%)', en: 'Exceeds 1.71M Target (+26.3%)' },
        },
        {
          label: { id: 'Target Penjualan', en: 'Sales Target' },
          value: { id: '1,71M', en: '1.71M' },
          subtext: { id: 'Baseline Komersial Teretapkan', en: 'Established Commercial Baseline' },
        },
        {
          label: { id: 'Pertumbuhan YoY', en: 'YoY Growth' },
          value: { id: '7,64%', en: '7.64%' },
          subtext: { id: 'Ekspansi Tahunan Terukur', en: 'Verified Year-over-Year Growth' },
        },
        {
          label: { id: 'Efficiency Ratio', en: 'Efficiency Ratio' },
          value: { id: '3,65', en: '3.65' },
          subtext: { id: 'Indeks Efisiensi Operasional', en: 'Operational Efficiency Index' },
        },
      ],
      salesVsTarget: [
        {
          name: { id: 'Target (1,71M)', en: 'Target (1.71M)' },
          amount: 1710000,
          display: { id: '1,71M', en: '1.71M' },
        },
        {
          name: { id: 'Total Sales (2,16M)', en: 'Total Sales (2.16M)' },
          amount: 2160000,
          display: { id: '2,16M', en: '2.16M' },
        },
      ],
      categoryContribution: [
        { category: 'Liquor', sales: 802768, share: '37.2%' },
        { category: 'Wine', sales: 746731, share: '34.6%' },
        { category: 'Beer', sales: 573908, share: '26.6%' },
        { category: 'Non-Alcohol', sales: 34088, share: '1.6%' },
      ],
      yearlyTrend: [
        { year: '2017', sales: 3020000, display: { id: '3,02M', en: '3.02M' } },
        { year: '2018', sales: 1750000, display: { id: '1,75M', en: '1.75M' } },
        { year: '2019', sales: 4500000, display: { id: '4,50M', en: '4.50M' } },
        { year: '2020', sales: 673120, display: { id: '673,12K', en: '673.12K' } },
      ],
      productClusters: [
        {
          cluster: { id: 'Klaster 1 (Volume Mayoritas)', en: 'Cluster 1 (Core Volume)' },
          entries: 33772,
          profile: { id: '33.772 entri katalog utama', en: '33,772 primary catalog entries' },
        },
        {
          cluster: { id: 'Klaster 2 (Segmen Menengah)', en: 'Cluster 2 (Mid-Tier Segment)' },
          entries: 263,
          profile: { id: '263 entri produk spesifik', en: '263 specialized product entries' },
        },
        {
          cluster: { id: 'Klaster 3 (Segmen Khusus/Premium)', en: 'Cluster 3 (Niche/High-Value)' },
          entries: 21,
          profile: { id: '21 entri produk eksklusif', en: '21 high-focus niche entries' },
        },
      ],
    },
  },
  {
    id: 'commora-enterprise',
    code: 'PRJ-02',
    category: 'web-integration',
    categoryLabel: { id: 'Web & Integrasi', en: 'Web & Integration' },
    title: {
      id: 'Integrasi Aplikasi Enterprise — COMMORA (v0.4.2) & Digital Wallet System',
      en: 'Enterprise Application Integration — COMMORA (v0.4.2) & Digital Wallet System',
    },
    subtitle: {
      id: 'Ekosistem Terpadu Social Community, Full-Cycle E-Commerce, Payment Gateway Midtrans & Digital Wallet',
      en: 'Unified Social Community, Full-Cycle E-Commerce, Midtrans Payment Gateway & Digital Wallet Ecosystem',
    },
    summary: {
      id: 'Pengembangan aplikasi web enterprise berbasis Laravel yang menyatukan interaksi komunitas sosial, transaksi e-commerce end-to-end dengan geolokasi pengiriman, payment gateway Midtrans, serta dompet digital internal.',
      en: 'Built a Laravel-based enterprise web platform unifying social community engagement, end-to-end e-commerce with shipping maps, Midtrans payment gateway integration, and an internal digital wallet.',
    },
    keyMetricBadge: {
      id: 'v0.4.2 • 4 Domain Modul Terintegrasi',
      en: 'v0.4.2 • 4 Integrated Domain Modules',
    },
    businessProblem: {
      id: 'Platform komunitas dan lokapasar sering berjalan terpisah sehingga menurunkan retensi transaksi pengguna, menyulitkan rekonsiliasi pembayaran otomatis, dan tidak memiliki mekanisme insentif loyalitas terpadu.',
      en: 'Community engagement platforms and digital marketplaces frequently operate in silos, creating checkout friction, fragmented payment reconciliation, and disconnected user loyalty workflows.',
    },
    technicalApproach: {
      id: [
        'Membangun arsitektur modular pada Laravel untuk mengorkestrasi interaksi komunitas (Community, Post, Comment, Like, Follow, Message) dalam satu basis pengguna terpadu.',
        'Mengimplementasikan alur transaksi e-commerce menyeluruh meliputi Cart, Wishlist, Order, Checkout, Shipment, dan integrasi Maps.',
        'Mengintegrasikan API Payment Gateway Midtrans untuk pemrosesan pembayaran multi-kanal secara real-time dengan callback status transaksi yang aman.',
        'Merancang buku besar Digital Wallet internal yang menangani manajemen saldo (Wallet), pencatatan mutasi (Transaction), dan distribusi insentif (Reward).',
      ],
      en: [
        'Architected modular Laravel services orchestrating social interactions (Community, Post, Comment, Like, Follow, Message) under a unified identity layer.',
        'Implemented full-lifecycle e-commerce workflows covering Cart, Wishlist, Order, Checkout, Shipment tracking, and Maps integration.',
        'Integrated the Midtrans Payment Gateway API for secure, real-time multi-channel payment processing and automated status webhooks.',
        'Engineered an internal Digital Wallet ledger handling balance management (Wallet), immutable transaction logs (Transaction), and user incentives (Reward).',
      ],
    },
    deliverables: {
      id: [
        'Modul Social Community lengkap (Community, Post, Comment, Like, Follow, Message)',
        'Mesin E-Commerce & Logistik (Cart, Wishlist, Order, Checkout, Shipment, Maps)',
        'Integrasi Payment Gateway Midtrans siap transaksi',
        'Sistem Digital Wallet terintegrasi (Wallet, Transaction, Reward)',
      ],
      en: [
        'Full-featured Social Community suite (Community, Post, Comment, Like, Follow, Message)',
        'E-Commerce & Fulfillment engine (Cart, Wishlist, Order, Checkout, Shipment, Maps)',
        'Production-structured Midtrans Payment Gateway API integration',
        'Integrated Digital Wallet subsystem (Wallet, Transaction, Reward)',
      ],
    },
    techStack: [
      'Laravel (PHP)',
      'Midtrans API Integration',
      'MySQL',
      'Tailwind CSS',
      'JavaScript',
      'ApexCharts',
    ],
  },
  {
    id: 'warteg-kharisma-bahari',
    code: 'PRJ-03',
    category: 'business-analysis',
    categoryLabel: { id: 'Business Analysis', en: 'Business Analysis' },
    title: {
      id: 'Integrated Business Process & System Analysis — Warteg Kharisma Bahari',
      en: 'Integrated Business Process & System Analysis — Warteg Kharisma Bahari',
    },
    subtitle: {
      id: 'Rekayasa Ulang Proses Bisnis (BPMN), Penyusunan FSD, Desain UI High-Fidelity & Evaluasi SUS',
      en: 'Business Process Re-engineering (BPMN), FSD Authorship, High-Fidelity UI & SUS Usability Validation',
    },
    summary: {
      id: 'Analisis mendalam terhadap inefisiensi 5+ proses bisnis utama terkait kendala stok dan SDM, diterjemahkan menjadi dokumen spesifikasi fungsional (FSD), model BPMN, prototipe Figma, dan pengujian SUS.',
      en: 'Analyzed bottlenecks across 5+ core operational processes (inventory & HR), translating findings into a rigorous Functional Specification Document (FSD), BPMN models, High-Fidelity Figma prototypes, and SUS testing.',
    },
    keyMetricBadge: {
      id: '5+ Proses Bisnis Inti • FSD + BPMN + SUS',
      en: '5+ Core Processes • FSD + BPMN + SUS',
    },
    businessProblem: {
      id: 'Operasional jaringan ritel kuliner menghadapi bottleneck berulang pada pengendalian stok bahan baku dan koordinasi SDM lintas gerai akibat proses pencatatan manual pada lebih dari 5 alur bisnis utama.',
      en: 'Multi-outlet culinary retail operations experienced recurring bottlenecks in raw-material stock control and workforce coordination due to unstandardized manual workflows across 5+ core business processes.',
    },
    technicalApproach: {
      id: [
        'Mengaudit dan memetakan proses As-Is serta merancang arsitektur proses To-Be pada 5+ proses bisnis utama menggunakan standar notasi BPMN di Visual Paradigm.',
        'Menyusun Functional Specification Document (FSD) komprehensif sebagai jembatan kebutuhan bisnis ke spesifikasi sistem informasi.',
        'Merancang antarmuka pengguna High-Fidelity interaktif di Figma dengan prinsip User-Centered Design (UCD).',
        'Memvalidasi kemudahan penggunaan rancangan sistem secara kuantitatif menggunakan instrumen System Usability Scale (SUS).',
      ],
      en: [
        'Audited As-Is operations and modeled optimized To-Be workflows across 5+ core business processes using standard BPMN notation in Visual Paradigm.',
        'Authored a structured Functional Specification Document (FSD) translating operational requirements into actionable system specifications.',
        'Designed interactive High-Fidelity prototypes in Figma grounded in User-Centered Design (UCD) workflows.',
        'Quantitatively validated interface usability and user acceptance using the System Usability Scale (SUS) framework.',
      ],
    },
    deliverables: {
      id: [
        'Analisis akar masalah bottleneck stok & SDM pada 5+ proses bisnis utama',
        'Pemodelan proses As-Is & To-Be berstandar BPMN (Visual Paradigm)',
        'Dokumen spesifikasi sistem lengkap — Functional Specification Document (FSD)',
        'Prototipe High-Fidelity Figma & Laporan Evaluasi Usability (SUS)',
      ],
      en: [
        'Root-cause bottleneck analysis across 5+ core inventory & HR business processes',
        'Standardized As-Is & To-Be BPMN process models (Visual Paradigm)',
        'Comprehensive Functional Specification Document (FSD)',
        'High-Fidelity Figma UI prototype & System Usability Scale (SUS) validation report',
      ],
    },
    techStack: [
      'FSD',
      'BPMN (Visual Paradigm)',
      'Figma',
      'User-Centered Design (UCD)',
      'Usability Testing (SUS)',
      'Analytical Thinking',
    ],
  },
  {
    id: 'telkom-expo-pm',
    code: 'PRJ-04',
    category: 'it-project-erp',
    categoryLabel: { id: 'IT Project & ERP', en: 'IT Project & ERP' },
    title: {
      id: 'IT Project Management Plan — Telkom Expo System',
      en: 'IT Project Management Plan — Telkom Expo System',
    },
    subtitle: {
      id: 'Tata Kelola Proyek Berstandar PMBOK & Agile dengan Pengendalian Anggaran EVM (Rp 50 Juta)',
      en: 'PMBOK & Agile IT Project Governance with Earned Value Management Budget Control (IDR 50M)',
    },
    summary: {
      id: 'Penyusunan baseline perencanaan dan pengendalian proyek pengembangan sistem informasi Telkom Expo berbasis kerangka PMBOK & Agile, mengelola anggaran Rp 50 Juta dengan metrik Earned Value Management (EVM).',
      en: 'Developed an end-to-end IT project management plan for the Telkom Expo platform combining PMBOK governance and Agile delivery, controlling an IDR 50 Million budget via Earned Value Management (EVM).',
    },
    keyMetricBadge: {
      id: 'Anggaran Rp 50 Juta • PMBOK + Agile + EVM',
      en: 'IDR 50M Budget • PMBOK + Agile + EVM',
    },
    businessProblem: {
      id: 'Penyelenggaraan ekosistem pameran institusi memerlukan platform informasi terintegrasi yang harus diselesaikan tepat waktu dalam batas anggaran ketat Rp 50 Juta dengan koordinasi pemangku kepentingan multi-unit.',
      en: 'Delivering an institutional exhibition platform required strict schedule discipline, multi-stakeholder alignment, and transparent cost control within a fixed IDR 50 Million budget ceiling.',
    },
    technicalApproach: {
      id: [
        'Mengintegrasikan tata kelola PMBOK untuk pengendalian ruang lingkup, biaya, dan risiko dengan iterasi Agile/Scrum untuk fleksibilitas eksekusi fitur.',
        'Mendelegasikan ruang lingkup kerja secara terukur melalui Work Breakdown Structure (WBS) dan penjadwalan jalur kritis pada Gantt Chart.',
        'Menerapkan Earned Value Management (EVM) guna memantau performa biaya dan jadwal terhadap baseline anggaran Rp 50 Juta.',
        'Menyusun pemetaan mitigasi proaktif melalui Risk Register dan tata kelola komunikasi melalui Stakeholder Matrix.',
      ],
      en: [
        'Combined PMBOK governance for scope, cost, and risk baselines with iterative Agile/Scrum execution cycles.',
        'Decomposed deliverables systematically via a Work Breakdown Structure (WBS) and critical-path Gantt Chart scheduling.',
        'Applied Earned Value Management (EVM) cost/schedule tracking across the IDR 50 Million project budget.',
        'Established proactive risk mitigation via a formal Risk Register and structured alignment through a Stakeholder Matrix.',
      ],
    },
    deliverables: {
      id: [
        'Project Charter resmi & definisi ruang lingkup proyek',
        'Work Breakdown Structure (WBS) & penjadwalan Gantt Chart terperinci',
        'Perencanaan & pengendalian anggaran Rp 50 Juta berbasis Earned Value Management (EVM)',
        'Risk Register & Stakeholder Matrix komprehensif',
      ],
      en: [
        'Formal Project Charter & executive scope baseline',
        'Hierarchical Work Breakdown Structure (WBS) & Gantt Chart schedule',
        'IDR 50 Million budget baseline governed via Earned Value Management (EVM)',
        'Comprehensive Risk Register & Stakeholder Engagement Matrix',
      ],
    },
    techStack: [
      'PMBOK',
      'Agile/Scrum',
      'EVM',
      'MS Project',
      'Jira',
      'Trello',
    ],
  },
  {
    id: 'diabetes-data-mining',
    code: 'PRJ-05',
    category: 'data-bi',
    categoryLabel: { id: 'Data & BI', en: 'Data & BI' },
    title: {
      id: 'Healthcare Data Mining Analysis — Diabetes Risk Prediction',
      en: 'Healthcare Data Mining Analysis — Diabetes Risk Prediction',
    },
    subtitle: {
      id: 'Siklus CRISP-DM, K-Means Clustering & Classification di Python dengan Deployment Web Real-Time Streamlit',
      en: 'CRISP-DM Lifecycle, Python K-Means Clustering & Classification with Real-Time Streamlit Deployment',
    },
    summary: {
      id: 'Implementasi data mining klinis berstandar CRISP-DM yang menggabungkan K-Means Clustering dan algoritma Classification menggunakan Python, di-deploy sebagai aplikasi web interaktif Streamlit untuk rekomendasi instan.',
      en: 'Implemented a CRISP-DM healthcare data mining pipeline combining K-Means Clustering and Classification in Python, deployed as a real-time Streamlit web application for instant risk screening.',
    },
    keyMetricBadge: {
      id: 'CRISP-DM • Python ML • Real-Time Streamlit',
      en: 'CRISP-DM • Python ML • Real-Time Streamlit',
    },
    businessProblem: {
      id: 'Deteksi dini risiko diabetes membutuhkan instrumen skrining berbasis data yang tidak hanya akurat secara statistik, tetapi juga mudah diakses oleh pengguna non-teknis untuk memperoleh rekomendasi preventif secara instan.',
      en: 'Early diabetes risk identification requires data-driven screening models that are both analytically rigorous and immediately accessible to non-technical users for preventive health guidance.',
    },
    technicalApproach: {
      id: [
        'Menerapkan kerangka kerja terstruktur CRISP-DM (Business Understanding, Data Understanding, Data Preparation, Modeling, Evaluation, Deployment).',
        'Melakukan eksplorasi pola kelompok pasien menggunakan K-Means Clustering serta membangun model prediksi risiko dengan algoritma Classification di Python.',
        'Men-deploy model terlatih ke dalam aplikasi web interaktif berbasis Streamlit sehingga pengguna mendapatkan inferensi risiko dan rekomendasi kesehatan secara real-time.',
      ],
      en: [
        'Executed the end-to-end CRISP-DM lifecycle (Business Understanding through Deployment) with rigorous feature preprocessing.',
        'Uncovered underlying risk profiles using K-Means Clustering and trained supervised Classification models in Python.',
        'Deployed the validated predictive pipeline into an interactive Streamlit web app delivering real-time risk inference and actionable health recommendations.',
      ],
    },
    deliverables: {
      id: [
        'Pipeline pemrosesan data & pemodelan berstandar CRISP-DM menggunakan Python',
        'Analisis segmentasi profil risiko dengan K-Means Clustering & model Classification',
        'Aplikasi web prediksi real-time berbasis Streamlit dengan rekomendasi kesehatan instan',
      ],
      en: [
        'CRISP-DM compliant Python data preprocessing and machine learning pipeline',
        'Patient risk segmentation via K-Means Clustering & supervised Classification models',
        'Live Streamlit web interface providing real-time diabetes risk scoring & preventive insights',
      ],
    },
    techStack: ['Python', 'CRISP-DM', 'Streamlit', 'Analytical Thinking'],
  },
  {
    id: 'sap-mm-hcm',
    code: 'PRJ-06',
    category: 'it-project-erp',
    categoryLabel: { id: 'IT Project & ERP', en: 'IT Project & ERP' },
    title: {
      id: 'SAP Functional Implementation (MM & HCM)',
      en: 'SAP Functional Implementation (MM & HCM)',
    },
    subtitle: {
      id: 'Konfigurasi & Simulasi End-to-End Procure-to-Pay (SAP MM) serta Administrasi SDM (SAP HCM)',
      en: 'End-to-End Procure-to-Pay (SAP MM) & Human Capital Management (SAP HCM) Execution via SAP GUI',
    },
    summary: {
      id: 'Simulasi operasional proses enterprise terintegrasi menggunakan SAP ERP & SAP GUI mencakup siklus pengadaan penuh (Purchase Requisition hingga Invoice) dan pengelolaan organisasi serta waktu kerja SDM.',
      en: 'Executed integrated enterprise ERP workflows in SAP ERP & SAP GUI spanning the complete Procure-to-Pay cycle (PR to Invoice Verification) and Human Capital Management operations.',
    },
    keyMetricBadge: {
      id: 'End-to-End Procure-to-Pay • SAP MM & HCM',
      en: 'End-to-End Procure-to-Pay • SAP MM & HCM',
    },
    businessProblem: {
      id: 'Perusahaan skala enterprise menuntut integrasi ketat antara pengadaan material, pergerakan inventori gudang, verifikasi tagihan vendor, dan pencatatan waktu kerja SDM agar terhindar dari selisih audit operasional.',
      en: 'Enterprise organizations require tightly integrated controls across material procurement, warehouse stock movements, vendor invoice verification, and workforce time evaluation to maintain audit compliance.',
    },
    technicalApproach: {
      id: [
        'Menjalankan skenario end-to-end Procure-to-Pay pada modul SAP Materials Management (MM) mulai dari pembuatan Purchase Requisition (PR), Purchase Order (PO), Goods Receipt, hingga Invoice Verification.',
        'Mengelola master data vendor dan material serta memantau mutasi dan kontrol stok pada lingkungan SAP GUI.',
        'Mengoperasikan modul SAP Human Capital Management (HCM) untuk pengelolaan struktur organisasi, master data personel, dan evaluasi waktu kerja karyawan.',
      ],
      en: [
        'Executed full Procure-to-Pay workflows in SAP Materials Management (MM) from Purchase Requisition (PR) and Purchase Order (PO) creation through Goods Receipt and Invoice Verification.',
        'Maintained vendor and material master data while enforcing real-time inventory and stock control procedures in SAP GUI.',
        'Operated SAP Human Capital Management (HCM) transactions covering personnel master records, organizational structures, and employee work-time evaluation.',
      ],
    },
    deliverables: {
      id: [
        'Eksekusi transaksi end-to-end siklus Procure-to-Pay (PR hingga Invoice) di SAP MM',
        'Tata kelola Master Data Material/Vendor & pengendalian stok gudang pada SAP GUI',
        'Administrasi SDM & evaluasi waktu kerja terintegrasi pada modul SAP HCM',
      ],
      en: [
        'End-to-end Procure-to-Pay transaction execution (PR to Invoice) in SAP MM',
        'Vendor/Material Master Data governance & warehouse stock control in SAP GUI',
        'Integrated personnel administration & work-time evaluation in SAP HCM',
      ],
    },
    techStack: ['SAP ERP (MM & HCM)', 'SAP GUI', 'Complex Problem Solving'],
  },
];

export const COMPETENCY_DOMAINS: CompetencyDomain[] = [
  {
    id: 'domain-data',
    iconName: 'database',
    title: {
      id: 'Data Engineering & Analytics',
      en: 'Data Engineering & Analytics',
    },
    subtitle: {
      id: 'Rekayasa pipeline ETL, pemodelan dimensional Star Schema, semantik BI, dan analitik prediktif.',
      en: 'ETL pipeline engineering, dimensional Star Schema modeling, BI semantics, and predictive analytics.',
    },
    skills: [
      {
        name: 'Power BI (Desktop & Cloud)',
        enterpriseTabs: ['ewtp-balongan', 'masterlist-etsp'],
        projectIds: ['dwbi-sales'],
      },
      {
        name: 'Power Query (M-Language)',
        enterpriseTabs: ['ewtp-balongan', 'masterlist-etsp', 'data-audit-migration'],
      },
      {
        name: 'Advanced DAX',
        enterpriseTabs: ['ewtp-balongan', 'masterlist-etsp'],
      },
      {
        name: 'Star Schema Data Modeling',
        enterpriseTabs: ['ewtp-balongan', 'masterlist-etsp', 'data-audit-migration'],
        projectIds: ['dwbi-sales'],
      },
      {
        name: 'Pentaho (ETL)',
        projectIds: ['dwbi-sales'],
      },
      {
        name: 'MySQL',
        projectIds: ['dwbi-sales', 'commora-enterprise'],
      },
      {
        name: 'SQL',
        enterpriseTabs: ['data-audit-migration'],
        projectIds: ['dwbi-sales'],
      },
      {
        name: 'Python',
        projectIds: ['diabetes-data-mining'],
      },
      {
        name: 'Google Looker Studio',
        projectIds: ['dwbi-sales'],
      },
      {
        name: 'OLAP',
        projectIds: ['dwbi-sales'],
      },
      {
        name: 'CRISP-DM',
        projectIds: ['diabetes-data-mining'],
      },
      {
        name: 'Streamlit',
        projectIds: ['diabetes-data-mining'],
      },
    ],
  },
  {
    id: 'domain-enterprise',
    iconName: 'server',
    title: {
      id: 'Enterprise Systems',
      en: 'Enterprise Systems',
    },
    subtitle: {
      id: 'Operasional ERP modul pengadaan & SDM serta integrasi pembayaran aplikasi korporat.',
      en: 'Core ERP procurement & HR modules alongside transactional payment gateway integration.',
    },
    skills: [
      {
        name: 'SAP ERP (MM & HCM)',
        projectIds: ['sap-mm-hcm'],
      },
      {
        name: 'SAP GUI',
        projectIds: ['sap-mm-hcm'],
      },
      {
        name: 'Midtrans API Integration',
        projectIds: ['commora-enterprise'],
      },
    ],
  },
  {
    id: 'domain-pm-ba',
    iconName: 'briefcase',
    title: {
      id: 'IT Project Management & Business Analysis',
      en: 'IT Project Management & Business Analysis',
    },
    subtitle: {
      id: 'Tata kelola proyek PMBOK/Agile, pengendalian biaya EVM, pemodelan BPMN, dan spesifikasi sistem.',
      en: 'PMBOK/Agile project governance, EVM cost tracking, BPMN process modeling, and system specifications.',
    },
    skills: [
      {
        name: 'Agile/Scrum',
        enterpriseTabs: ['web-brain-sdlc'],
        projectIds: ['telkom-expo-pm'],
      },
      {
        name: 'PMBOK',
        projectIds: ['telkom-expo-pm'],
      },
      {
        name: 'EVM',
        projectIds: ['telkom-expo-pm'],
      },
      {
        name: 'SDLC (Parallel Development)',
        enterpriseTabs: ['web-brain-sdlc'],
      },
      {
        name: 'Vendor Negotiation',
        enterpriseTabs: ['web-brain-sdlc'],
      },
      {
        name: 'FSD',
        projectIds: ['warteg-kharisma-bahari'],
      },
      {
        name: 'BPMN (Visual Paradigm)',
        projectIds: ['warteg-kharisma-bahari'],
      },
      {
        name: 'MS Project',
        projectIds: ['telkom-expo-pm'],
      },
      {
        name: 'Jira',
        projectIds: ['telkom-expo-pm'],
      },
      {
        name: 'Trello',
        projectIds: ['telkom-expo-pm'],
      },
    ],
  },
  {
    id: 'domain-design-dev',
    iconName: 'layout',
    title: {
      id: 'UI/UX Design & Web Development',
      en: 'UI/UX Design & Web Development',
    },
    subtitle: {
      id: 'Konstruksi purwarupa fungsional full-stack dan perancangan antarmuka bebas data occlusion.',
      en: 'Full-stack functional prototyping and user-centered interface engineering.',
    },
    skills: [
      {
        name: 'Figma',
        enterpriseTabs: ['web-brain-sdlc'],
        projectIds: ['warteg-kharisma-bahari'],
      },
      {
        name: 'User-Centered Design (UCD)',
        enterpriseTabs: ['web-brain-sdlc'],
        projectIds: ['warteg-kharisma-bahari'],
      },
      {
        name: 'Usability Testing (SUS)',
        projectIds: ['warteg-kharisma-bahari'],
      },
      {
        name: 'Laravel (PHP)',
        enterpriseTabs: ['web-brain-sdlc'],
        projectIds: ['commora-enterprise'],
      },
      {
        name: 'Tailwind CSS',
        enterpriseTabs: ['web-brain-sdlc'],
        projectIds: ['commora-enterprise'],
      },
      {
        name: 'JavaScript',
        enterpriseTabs: ['web-brain-sdlc'],
        projectIds: ['commora-enterprise'],
      },
      {
        name: 'ApexCharts',
        projectIds: ['commora-enterprise'],
      },
    ],
  },
  {
    id: 'domain-soft-lang',
    iconName: 'users',
    title: {
      id: 'Soft Skills & Bahasa',
      en: 'Soft Skills & Languages',
    },
    subtitle: {
      id: 'Komunikasi lintas fungsi teknis-bisnis, kepemimpinan tim, serta kecakapan bahasa terverifikasi.',
      en: 'Cross-functional stakeholder alignment, leadership execution, and verified language proficiency.',
    },
    skills: [
      {
        name: 'Analytical Thinking',
        enterpriseTabs: ['ewtp-balongan', 'masterlist-etsp', 'data-audit-migration'],
        projectIds: ['dwbi-sales', 'warteg-kharisma-bahari', 'diabetes-data-mining'],
      },
      {
        name: 'Cross-Functional Communication',
        enterpriseTabs: ['ewtp-balongan', 'web-brain-sdlc'],
        projectIds: ['telkom-expo-pm', 'warteg-kharisma-bahari'],
      },
      {
        name: 'Complex Problem Solving',
        enterpriseTabs: ['masterlist-etsp', 'web-brain-sdlc'],
        projectIds: ['dwbi-sales', 'commora-enterprise', 'sap-mm-hcm'],
      },
      {
        name: 'Leadership',
        projectIds: ['telkom-expo-pm'],
      },
      {
        name: 'Public Speaking',
        enterpriseTabs: ['web-brain-sdlc'],
        projectIds: ['telkom-expo-pm'],
      },
      {
        name: 'Bahasa Indonesia (Native)',
      },
      {
        name: 'English — CEFR B1 (EPrT 513)',
      },
    ],
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    institution: 'Telkom University Jakarta',
    degree: {
      id: 'S1 Sistem Informasi',
      en: 'Bachelor of Information Systems (S1)',
    },
    period: {
      id: 'Sep 2023 – Sekarang',
      en: 'Sep 2023 – Present',
    },
    highlight: {
      id: 'IPK: 3.53 / 4.00',
      en: 'GPA: 3.53 / 4.00',
    },
    details: {
      id: 'Fokus pada Enterprise Systems, Data Warehouse & Business Intelligence, Analisis & Perancangan Sistem Informasi, serta Manajemen Proyek TI.',
      en: 'Focused on Enterprise Systems, Data Warehousing & Business Intelligence, Systems Analysis & Design, and IT Project Management.',
    },
  },
  {
    institution: 'SMA Muhammadiyah 3 Jakarta',
    degree: {
      id: 'Pendidikan Menengah Atas',
      en: 'Senior High School Diploma',
    },
    period: {
      id: 'Ags 2020 – Jun 2023',
      en: 'Aug 2020 – Jun 2023',
    },
    details: {
      id: 'Aktif dalam kepemimpinan organisasi kesiswaan dan manajemen penyelenggaraan kompetisi tingkat sekolah.',
      en: 'Active in student organizational leadership and large-scale school event operations.',
    },
  },
];

export const LEADERSHIP_LIST: LeadershipItem[] = [
  {
    role: {
      id: 'Ketua Divisi Acara',
      en: 'Head of Event Division',
    },
    event: 'Limau Cup 2022',
    organization: 'SMA Muhammadiyah 3 Jakarta',
    year: '2022',
    description: {
      id: 'Memimpin perencanaan konsep, penyusunan rundown operasional, dan koordinasi lintas divisi selama rangkaian pelaksanaan ajang kompetisi Limau Cup 2022.',
      en: 'Directed event conceptualization, master operational scheduling, and cross-division coordination throughout the Limau Cup 2022 competition.',
    },
  },
];

export const CERTIFICATIONS_LIST: CertificationItem[] = [
  {
    id: 'cert-eprt',
    isOfficialLanguageTest: true,
    title: 'English Proficiency Test (EPrT) — Total Score 513 (CEFR B1)',
    issuer: 'Telkom University Language Center',
    date: {
      id: 'Terbit: 5 November 2026',
      en: 'Issued: November 5, 2026',
    },
    durationOrValidity: {
      id: 'Berlaku s.d. 5 November 2028',
      en: 'Valid until November 5, 2028',
    },
    credentialId: '40241/SPI3-A/BHS/2026',
    statusBadge: {
      id: 'Active / Valid until Nov 2028',
      en: 'Active / Valid until Nov 2028',
    },
    subScores: [
      { label: 'Listening', score: 53 },
      { label: 'Grammar', score: 49 },
      { label: 'Reading', score: 52 },
    ],
  },
  {
    id: 'cert-scrum',
    title: 'Scrum Master Certification 2026 + Agile Scrum Certification',
    issuer: 'Udemy — Paul Ashun',
    date: {
      id: '2 Maret 2026',
      en: 'March 2, 2026',
    },
    durationOrValidity: {
      id: 'Durasi: 3 Jam',
      en: 'Duration: 3 Hours',
    },
    credentialId: 'UC-9ea89647-2d36-46bf-a901-64af9112bb1e',
    verificationUrl: 'https://ude.my/UC-9ea89647-2d36-46bf-a901-64af9112bb1e',
  },
  {
    id: 'cert-powerbi',
    title: 'Microsoft Power BI Desktop for Business Intelligence',
    issuer: 'Udemy — Maven Analytics (Chris Dutton, Aaron Parry)',
    date: {
      id: '26 Januari 2026',
      en: 'January 26, 2026',
    },
    durationOrValidity: {
      id: 'Durasi: 17 Jam',
      en: 'Duration: 17 Hours',
    },
    credentialId: 'UC-c0d5b9cb-7bc8-4f4c-bf8c-1e8168a6bf19',
    verificationUrl: 'https://ude.my/UC-c0d5b9cb-7bc8-4f4c-bf8c-1e8168a6bf19',
  },
  {
    id: 'cert-cpm',
    title: 'Construction Project Management – Complete Guide',
    issuer: 'Udemy — Tim Fairley',
    date: {
      id: '26 Januari 2026',
      en: 'January 26, 2026',
    },
    durationOrValidity: {
      id: 'Durasi: 9 Jam',
      en: 'Duration: 9 Hours',
    },
    credentialId: 'UC-ee5ec414-2ae7-4865-b029-26092a5225c8',
    verificationUrl: 'https://ude.my/UC-ee5ec414-2ae7-4865-b029-26092a5225c8',
  },
];
