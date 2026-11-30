import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  Building2,
  Calendar,
  CheckCircle2,
  Database,
  FileCheck2,
  Info,
  Layers,
  MapPin,
  ShieldCheck,
  TrendingUp,
  Wrench,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '../context/AppContext';
import { ENTERPRISE_INITIATIVES, UI_LABELS } from '../data/portfolioData';
import { EnterpriseTabId } from '../types/portfolio';

const TAB_ICONS: Record<EnterpriseTabId, React.ReactNode> = {
  'ewtp-balongan': <TrendingUp className="h-4 w-4 shrink-0" />,
  'masterlist-etsp': <FileCheck2 className="h-4 w-4 shrink-0" />,
  'web-brain-sdlc': <Layers className="h-4 w-4 shrink-0" />,
  'data-audit-migration': <Database className="h-4 w-4 shrink-0" />,
};

export const EnterpriseShowcase: React.FC = () => {
  const { lang, theme, t, activeEnterpriseTab, setActiveEnterpriseTab, setActiveSkill } = useApp();

  const currentInitiative =
    ENTERPRISE_INITIATIVES.find((item) => item.id === activeEnterpriseTab) ||
    ENTERPRISE_INITIATIVES[0];

  const isDark = theme === 'dark';
  const axisColor = isDark ? '#94A3B8' : '#64748B';
  const gridColor = isDark ? '#1E293B' : '#E2E8F0';
  const primaryAccent = isDark ? '#38BDF8' : '#0F2744';
  const secondaryAccent = '#1D6396';

  // Tab 1 illustrative curve culminating in exact validated metrics: Plan 57.73% vs Actual 72.06% (+14.33%)
  const ewtpChartData = [
    { stage: 'T1', plan: 10.5, actual: 12.8 },
    { stage: 'T2', plan: 22.0, actual: 27.4 },
    { stage: 'T3', plan: 34.2, actual: 43.1 },
    { stage: 'T4', plan: 46.5, actual: 58.9 },
    {
      stage: lang === 'id' ? 'Aktual' : 'Validated',
      plan: 57.73,
      actual: 72.06,
    },
  ];

  // Tab 2 validated Masterlist ETSP document governance: 245 Active + 202 Quarantined = 447 Total
  const etspChartData = [
    {
      name: lang === 'id' ? 'Aktif Tervalidasi' : 'Validated Active',
      value: 245,
      pct: '54.81%',
      color: isDark ? '#38BDF8' : '#0F2744',
    },
    {
      name: lang === 'id' ? 'Expired Terkarantina' : 'Auto-Quarantined Expired',
      value: 202,
      pct: '45.19%',
      color: isDark ? '#475569' : '#94A3B8',
    },
  ];

  // Tab 3 validated SDLC timeline comparison: 291 Man-Days vs 120 Man-Days
  const sdlcChartData = [
    {
      phase: lang === 'id' ? 'Estimasi Awal' : 'Initial Estimate',
      manDays: 291,
      fill: isDark ? '#475569' : '#94A3B8',
    },
    {
      phase: lang === 'id' ? 'Purwarupa + Parallel' : 'Prototype + Parallel',
      manDays: 120,
      fill: isDark ? '#38BDF8' : '#0F2744',
    },
  ];

  // Tab 4 validated audit scope across all 22 megaprojects (567,720+ baseline records)
  const auditStageData = [
    {
      gate: lang === 'id' ? 'Inventarisasi' : 'Baseline Intake',
      projects: 22,
    },
    {
      gate: lang === 'id' ? 'Audit Skema' : 'Schema Audit',
      projects: 22,
    },
    {
      gate: lang === 'id' ? 'Validasi Data' : 'Record Check',
      projects: 22,
    },
    {
      gate: 'Web BRAIN Ready',
      projects: 22,
    },
  ];

  const handleSkillClick = (tool: string) => {
    setActiveSkill(tool);
    const compEl = document.getElementById('competencies');
    if (compEl) {
      compEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="enterprise"
      className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 dark:border-[#1E293B] dark:bg-[#0B1120] sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8 rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-exec dark:border-[#1E293B] dark:bg-[#111827] sm:p-7">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-widest text-[#1D6396] dark:text-[#38BDF8]">
                <Building2 className="h-3.5 w-3.5" />
                {t(UI_LABELS.enterprise.eyebrow)}
              </span>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F1F5F9] sm:text-3xl">
                {UI_LABELS.enterprise.company}
              </h2>
              <p className="mt-1 text-sm font-semibold text-[#0F2744] dark:text-[#38BDF8] sm:text-base">
                {t(UI_LABELS.enterprise.role)}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 font-mono text-xs font-semibold text-[#0F172A] dark:border-[#1E293B] dark:bg-[#0B1120] dark:text-[#F1F5F9]">
                <Calendar className="h-3.5 w-3.5 text-[#1D6396] dark:text-[#38BDF8]" />
                Jan 2026 – Jul 2026
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 font-mono text-xs font-semibold text-[#0F172A] dark:border-[#1E293B] dark:bg-[#0B1120] dark:text-[#F1F5F9]">
                <MapPin className="h-3.5 w-3.5 text-[#1D6396] dark:text-[#38BDF8]" />
                Jakarta
              </span>
            </div>
          </div>

          <p className="mt-4 max-w-4xl border-t border-[#E2E8F0] pt-4 text-sm leading-relaxed text-[#475569] dark:border-[#1E293B] dark:text-[#94A3B8]">
            {t(UI_LABELS.enterprise.sectionDescription)}
          </p>
        </div>

        {/* 4 Interactive Initiative Tabs */}
        <div
          role="tablist"
          aria-label="PT Pertamina Patra Niaga Initiatives"
          className="mb-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {ENTERPRISE_INITIATIVES.map((tab) => {
            const isActive = tab.id === activeEnterpriseTab;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveEnterpriseTab(tab.id)}
                className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition-all ${
                  isActive
                    ? 'border-[#0F2744] bg-[#0F2744] text-white shadow-exec dark:border-[#38BDF8] dark:bg-[#111827] dark:text-[#F1F5F9]'
                    : 'border-[#E2E8F0] bg-[#FFFFFF] text-[#475569] hover:border-[#1D6396]/50 hover:text-[#0F172A] dark:border-[#1E293B] dark:bg-[#111827]/60 dark:text-[#94A3B8] dark:hover:border-[#38BDF8]/40 dark:hover:text-[#F1F5F9]'
                }`}
              >
                <div
                  className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md ${
                    isActive
                      ? 'bg-white/15 text-white dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]'
                      : 'bg-[#F8FAFC] text-[#1D6396] dark:bg-[#0B1120] dark:text-[#38BDF8]'
                  }`}
                >
                  {TAB_ICONS[tab.id]}
                </div>
                <div className="min-w-0 flex-1">
                  <span
                    className={`block font-mono text-[10px] font-bold uppercase tracking-wider ${
                      isActive ? 'text-[#38BDF8]' : 'text-[#64748B] dark:text-[#94A3B8]'
                    }`}
                  >
                    {tab.shortCode}
                  </span>
                  <span className="mt-0.5 block text-xs font-bold leading-snug sm:text-[13px]">
                    {t(tab.tabLabel)}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Tab Case Study Content + Recharts Visualization */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentInitiative.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="grid grid-cols-1 gap-6 lg:grid-cols-12"
          >
            {/* Left Narrative Panel: Challenge -> Solution -> Impact -> Tools */}
            <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 shadow-exec dark:border-[#1E293B] dark:bg-[#111827] sm:p-7 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-[#0F2744] px-2.5 py-1 font-mono text-xs font-semibold text-white dark:bg-[#38BDF8] dark:text-[#0B1120]">
                  {t(currentInitiative.highlightBadge)}
                </span>
                {currentInitiative.secondaryBadge && (
                  <span className="rounded-md border border-[#1D6396]/30 bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs font-medium text-[#1D6396] dark:border-[#38BDF8]/30 dark:bg-[#0B1120] dark:text-[#38BDF8]">
                    {t(currentInitiative.secondaryBadge)}
                  </span>
                )}
              </div>

              <h3 className="mt-4 text-lg font-bold leading-snug text-[#0F172A] dark:text-[#F1F5F9] sm:text-xl">
                {t(currentInitiative.title)}
              </h3>

              {/* Structured 3-Step Consultancy Narrative */}
              <div className="mt-6 space-y-5">
                <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#1E293B] dark:bg-[#0B1120]/70">
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#0F2744] dark:text-[#38BDF8]">
                    {t(UI_LABELS.enterprise.challengeLabel)}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                    {t(currentInitiative.challenge)}
                  </p>
                </div>

                <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#1E293B] dark:bg-[#0B1120]/70">
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#0F2744] dark:text-[#38BDF8]">
                    {t(UI_LABELS.enterprise.solutionLabel)}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                    {t(currentInitiative.solution)}
                  </p>

                  {/* Extra architectural module chips for Tab 3 Web BRAIN */}
                  {currentInitiative.id === 'web-brain-sdlc' && (
                    <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-[#E2E8F0] pt-3 dark:border-[#1E293B]">
                      <span className="text-[11px] font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                        {lang === 'id' ? 'Modul Purwarupa:' : 'Prototype Modules:'}
                      </span>
                      {['brain', 'preview', 'smart-search', 'chat-ai'].map((mod) => (
                        <span
                          key={mod}
                          className="rounded border border-[#1D6396]/35 bg-[#FFFFFF] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#0F2744] dark:border-[#38BDF8]/35 dark:bg-[#111827] dark:text-[#38BDF8]"
                        >
                          /{mod}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="rounded-lg border border-[#1D6396]/30 bg-[#FFFFFF] p-4 dark:border-[#38BDF8]/25 dark:bg-[#0B1120]">
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#1D6396] dark:text-[#38BDF8]">
                    {t(UI_LABELS.enterprise.impactLabel)}
                  </h4>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#0F172A] dark:text-[#F1F5F9]">
                    {t(currentInitiative.impact)}
                  </p>
                  <ul className="mt-3 space-y-1.5">
                    {currentInitiative.impactBullets[lang].map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8] sm:text-[13px]"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1D6396] dark:text-[#38BDF8]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Tools & Stack */}
              <div className="mt-6 border-t border-[#E2E8F0] pt-4 dark:border-[#1E293B]">
                <div className="mb-2.5 flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                  <Wrench className="h-3.5 w-3.5" />
                  <span>{t(UI_LABELS.enterprise.toolsLabel)}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {currentInitiative.tools.map((tool) => (
                    <button
                      key={tool}
                      type="button"
                      onClick={() => handleSkillClick(tool)}
                      className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs font-medium text-[#0F2744] transition-colors hover:border-[#1D6396] hover:bg-[#0F2744] hover:text-white dark:border-[#1E293B] dark:bg-[#0B1120] dark:text-[#F1F5F9] dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]"
                    >
                      {tool}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Interactive Recharts Visualization Panel */}
            <div className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 shadow-exec dark:border-[#1E293B] dark:bg-[#111827] sm:p-6 lg:col-span-5">
              <div>
                <div className="mb-4 flex items-center justify-between border-b border-[#E2E8F0] pb-3 dark:border-[#1E293B]">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0F2744] dark:text-[#38BDF8]">
                    {t(UI_LABELS.enterprise.chartHeader)}
                  </span>
                  <span className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                    {currentInitiative.shortCode}
                  </span>
                </div>

                {/* TAB 1 CHART: EWTP BALONGAN PLAN VS ACTUAL */}
                {currentInitiative.id === 'ewtp-balongan' && (
                  <div>
                    <div className="mb-4 grid grid-cols-3 gap-2">
                      <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-2.5 dark:border-[#1E293B] dark:bg-[#0B1120]">
                        <span className="block font-mono text-[10px] uppercase text-[#64748B] dark:text-[#94A3B8]">
                          Plan
                        </span>
                        <span className="font-mono text-sm font-bold text-[#475569] dark:text-[#94A3B8] sm:text-base">
                          {lang === 'id' ? '57,73%' : '57.73%'}
                        </span>
                      </div>
                      <div className="rounded-lg border border-[#1D6396]/30 bg-[#F8FAFC] p-2.5 dark:border-[#38BDF8]/30 dark:bg-[#0B1120]">
                        <span className="block font-mono text-[10px] uppercase text-[#1D6396] dark:text-[#38BDF8]">
                          Actual
                        </span>
                        <span className="font-mono text-sm font-bold text-[#0F2744] dark:text-[#F1F5F9] sm:text-base">
                          {lang === 'id' ? '72,06%' : '72.06%'}
                        </span>
                      </div>
                      <div className="rounded-lg border border-[#0F2744]/20 bg-[#0F2744] p-2.5 text-white dark:border-[#38BDF8]/30 dark:bg-[#1D6396]">
                        <span className="block font-mono text-[10px] uppercase text-white/80">
                          Variance
                        </span>
                        <span className="font-mono text-sm font-bold sm:text-base">
                          {lang === 'id' ? '+14,33%' : '+14.33%'}
                        </span>
                      </div>
                    </div>

                    <div className="h-[260px] w-full min-w-0 sm:h-[280px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                          data={ewtpChartData}
                          margin={{ top: 10, right: 12, left: -16, bottom: 4 }}
                        >
                          <defs>
                            <linearGradient id="actualFill" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor={primaryAccent} stopOpacity={0.28} />
                              <stop offset="95%" stopColor={primaryAccent} stopOpacity={0.02} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                          <XAxis
                            dataKey="stage"
                            tick={{ fill: axisColor, fontSize: 11, fontFamily: 'JetBrains Mono' }}
                            axisLine={{ stroke: gridColor }}
                            tickLine={false}
                          />
                          <YAxis
                            domain={[0, 85]}
                            tickFormatter={(v) => `${v}%`}
                            tick={{ fill: axisColor, fontSize: 11, fontFamily: 'JetBrains Mono' }}
                            axisLine={false}
                            tickLine={false}
                          />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: isDark ? '#0B1120' : '#FFFFFF',
                              borderColor: gridColor,
                              borderRadius: '8px',
                              fontSize: '12px',
                              fontFamily: 'JetBrains Mono',
                            }}
                            formatter={(value: number, name: string) => [
                              `${value.toFixed(2)}%`,
                              name === 'actual'
                                ? lang === 'id'
                                  ? 'Capaian Aktual'
                                  : 'Actual Progress'
                                : lang === 'id'
                                ? 'Rencana (Plan)'
                                : 'Planned Target',
                            ]}
                          />
                          <Area
                            type="monotone"
                            dataKey="plan"
                            stroke="#64748B"
                            strokeWidth={2}
                            strokeDasharray="5 4"
                            fill="transparent"
                          />
                          <Area
                            type="monotone"
                            dataKey="actual"
                            stroke={primaryAccent}
                            strokeWidth={2.5}
                            fill="url(#actualFill)"
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>

                    {/* Mandatory Data Honesty Disclaimer */}
                    {currentInitiative.disclaimer && (
                      <div className="mt-3 flex items-start gap-2 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-[11px] leading-snug text-[#475569] dark:border-[#1E293B] dark:bg-[#0B1120] dark:text-[#94A3B8]">
                        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1D6396] dark:text-[#38BDF8]" />
                        <span>{t(currentInitiative.disclaimer)}</span>
                      </div>
                    )}
                  </div>
                )}

                {/* TAB 2 CHART: MASTERLIST ETSP 447 DOCUMENTS + 69,845% DISTORTION BADGE */}
                {currentInitiative.id === 'masterlist-etsp' && (
                  <div>
                    {/* Prominent Distortion Resolution Callout */}
                    <div className="mb-4 rounded-lg border border-[#1D6396]/35 bg-[#F8FAFC] p-3 dark:border-[#38BDF8]/35 dark:bg-[#0B1120]">
                      <div className="flex items-start gap-2.5">
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#1D6396] dark:text-[#38BDF8]" />
                        <div>
                          <span className="block font-mono text-xs font-bold text-[#0F2744] dark:text-[#38BDF8]">
                            {lang === 'id'
                              ? 'Anomali Distorsi Agregasi 69.845% Tereliminasi'
                              : '69,845% Aggregation Distortion Eliminated'}
                          </span>
                          <span className="mt-0.5 block text-[11px] text-[#475569] dark:text-[#94A3B8]">
                            {lang === 'id'
                              ? 'Perbaikan Aggregation Trap & Context Transition pada Semantic Model'
                              : 'Resolved Aggregation Trap & Context Transition in Semantic Model'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="relative h-[230px] w-full min-w-0 sm:h-[250px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={etspChartData}
                            dataKey="value"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            innerRadius={58}
                            outerRadius={86}
                            paddingAngle={3}
                            strokeWidth={0}
                          >
                            {etspChartData.map((entry) => (
                              <Cell key={entry.name} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip
                            contentStyle={{
                              backgroundColor: isDark ? '#0B1120' : '#FFFFFF',
                              borderColor: gridColor,
                              borderRadius: '8px',
                              fontSize: '12px',
                              fontFamily: 'JetBrains Mono',
                            }}
                            formatter={(value: number, name: string) => [
                              `${value} Dokumen`,
                              name,
                            ]}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                      {/* Center Total Label */}
                      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                        <span className="font-mono text-2xl font-extrabold text-[#0F172A] dark:text-[#F1F5F9]">
                          447
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                          {lang === 'id' ? 'Total Dokumen' : 'Total Docs'}
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 dark:border-[#1E293B] dark:bg-[#0B1120]">
                        <div className="flex items-center gap-2">
                          <span className="h-2.5 w-2.5 rounded-sm bg-[#0F2744] dark:bg-[#38BDF8]" />
                          <span className="font-mono text-sm font-bold text-[#0F172A] dark:text-[#F1F5F9]">
                            245 ({lang === 'id' ? '54,81%' : '54.81%'})
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] font-medium text-[#475569] dark:text-[#94A3B8]">
                          {lang === 'id'
                            ? 'Dokumen Aktif Tervalidasi'
                            : 'Validated Active Documents'}
                        </p>
                      </div>

                      <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 dark:border-[#1E293B] dark:bg-[#0B1120]">
                        <div className="flex items-center gap-2">
                          <span className="h-2.5 w-2.5 rounded-sm bg-[#94A3B8] dark:bg-[#475569]" />
                          <span className="font-mono text-sm font-bold text-[#0F172A] dark:text-[#F1F5F9]">
                            202 ({lang === 'id' ? '45,19%' : '45.19%'})
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] font-medium text-[#475569] dark:text-[#94A3B8]">
                          {lang === 'id'
                            ? 'Expired Terkarantina Otomatis'
                            : 'Expired Auto-Quarantined'}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 3 CHART: SDLC TIMELINE 291 VS 120 MAN-DAYS */}
                {currentInitiative.id === 'web-brain-sdlc' && (
                  <div>
                    <div className="mb-4 flex items-center justify-between rounded-lg border border-[#1D6396]/30 bg-[#F8FAFC] px-3.5 py-2.5 dark:border-[#38BDF8]/30 dark:bg-[#0B1120]">
                      <div>
                        <span className="block font-mono text-[10px] uppercase text-[#64748B] dark:text-[#94A3B8]">
                          {lang === 'id' ? 'Efisiensi Linimasa SDLC' : 'SDLC Timeline Savings'}
                        </span>
                        <span className="font-mono text-sm font-bold text-[#0F2744] dark:text-[#F1F5F9]">
                          -171 Man-Days ({lang === 'id' ? 'Hemat 58,8%' : '58.8% Reduction'})
                        </span>
                      </div>
                      <span className="rounded bg-[#0F2744] px-2 py-1 font-mono text-xs font-bold text-white dark:bg-[#38BDF8] dark:text-[#0B1120]">
                        58.8%
                      </span>
                    </div>

                    <div className="h-[250px] w-full min-w-0 sm:h-[270px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={sdlcChartData}
                          margin={{ top: 12, right: 12, left: -12, bottom: 8 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                          <XAxis
                            dataKey="phase"
                            tick={{ fill: axisColor, fontSize: 11, fontFamily: 'JetBrains Mono' }}
                            axisLine={{ stroke: gridColor }}
                            tickLine={false}
                          />
                          <YAxis
                            domain={[0, 320]}
                            tick={{ fill: axisColor, fontSize: 11, fontFamily: 'JetBrains Mono' }}
                            axisLine={false}
                            tickLine={false}
                          />
                          <Tooltip
                            cursor={{ fill: isDark ? 'rgba(56,189,248,0.06)' : 'rgba(15,39,68,0.04)' }}
                            contentStyle={{
                              backgroundColor: isDark ? '#0B1120' : '#FFFFFF',
                              borderColor: gridColor,
                              borderRadius: '8px',
                              fontSize: '12px',
                              fontFamily: 'JetBrains Mono',
                            }}
                            formatter={(value: number) => [`${value} Man-Days`, 'Durasi SDLC']}
                          />
                          <Bar dataKey="manDays" radius={[6, 6, 0, 0]} maxBarSize={68}>
                            {sdlcChartData.map((entry) => (
                              <Cell key={entry.phase} fill={entry.fill} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-2 text-center font-mono text-xs">
                      <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-2 dark:border-[#1E293B] dark:bg-[#0B1120]">
                        <span className="block text-[10px] text-[#64748B] dark:text-[#94A3B8]">
                          {lang === 'id' ? 'Sebelum' : 'Before'}
                        </span>
                        <span className="font-bold text-[#475569] dark:text-[#94A3B8]">
                          291 Man-Days
                        </span>
                      </div>
                      <div className="rounded-md border border-[#1D6396]/35 bg-[#F8FAFC] p-2 dark:border-[#38BDF8]/35 dark:bg-[#0B1120]">
                        <span className="block text-[10px] text-[#1D6396] dark:text-[#38BDF8]">
                          {lang === 'id' ? 'Sesudah Purwarupa' : 'After Prototype'}
                        </span>
                        <span className="font-bold text-[#0F2744] dark:text-[#F1F5F9]">
                          120 Man-Days
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 4 CHART: 567,720+ RECORDS AUDIT ACROSS 22 MEGAPROJECTS */}
                {currentInitiative.id === 'data-audit-migration' && (
                  <div>
                    <div className="mb-4 grid grid-cols-2 gap-2.5">
                      <div className="rounded-lg border border-[#1D6396]/30 bg-[#F8FAFC] p-3 dark:border-[#38BDF8]/30 dark:bg-[#0B1120]">
                        <span className="block font-mono text-[10px] uppercase text-[#64748B] dark:text-[#94A3B8]">
                          {lang === 'id' ? 'Rekaman Diaudit' : 'Audited Records'}
                        </span>
                        <span className="font-mono text-lg font-extrabold text-[#0F2744] dark:text-[#38BDF8]">
                          {lang === 'id' ? '567.720+' : '567,720+'}
                        </span>
                      </div>
                      <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 dark:border-[#1E293B] dark:bg-[#0B1120]">
                        <span className="block font-mono text-[10px] uppercase text-[#64748B] dark:text-[#94A3B8]">
                          {lang === 'id' ? 'Cakupan Proyek' : 'Portfolio Scope'}
                        </span>
                        <span className="font-mono text-lg font-extrabold text-[#0F172A] dark:text-[#F1F5F9]">
                          22 {lang === 'id' ? 'Megaproyek' : 'Megaprojects'}
                        </span>
                      </div>
                    </div>

                    <div className="h-[235px] w-full min-w-0 sm:h-[250px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={auditStageData}
                          layout="vertical"
                          margin={{ top: 6, right: 18, left: 6, bottom: 6 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} horizontal={false} />
                          <XAxis
                            type="number"
                            domain={[0, 22]}
                            ticks={[0, 11, 22]}
                            tick={{ fill: axisColor, fontSize: 11, fontFamily: 'JetBrains Mono' }}
                            axisLine={{ stroke: gridColor }}
                            tickLine={false}
                          />
                          <YAxis
                            type="category"
                            dataKey="gate"
                            width={108}
                            tick={{ fill: axisColor, fontSize: 11, fontFamily: 'JetBrains Mono' }}
                            axisLine={false}
                            tickLine={false}
                          />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: isDark ? '#0B1120' : '#FFFFFF',
                              borderColor: gridColor,
                              borderRadius: '8px',
                              fontSize: '12px',
                              fontFamily: 'JetBrains Mono',
                            }}
                            formatter={(value: number) => [
                              `${value} / 22 ${lang === 'id' ? 'Megaproyek (100%)' : 'Megaprojects (100%)'}`,
                              lang === 'id' ? 'Status Validasi' : 'Validation Scope',
                            ]}
                          />
                          <Bar
                            dataKey="projects"
                            fill={secondaryAccent}
                            radius={[0, 6, 6, 0]}
                            barSize={24}
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="mt-3 flex items-center gap-2 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs text-[#475569] dark:border-[#1E293B] dark:bg-[#0B1120] dark:text-[#94A3B8]">
                      <ShieldCheck className="h-4 w-4 shrink-0 text-[#1D6396] dark:text-[#38BDF8]" />
                      <span>
                        {lang === 'id'
                          ? 'Seluruh 22 megaproyek tervalidasi untuk migrasi ke ekosistem pangkalan data digital Web BRAIN.'
                          : 'All 22 megaprojects validated for migration into the Web BRAIN digital database ecosystem.'}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-4 border-t border-[#E2E8F0] pt-3 text-right font-mono text-[11px] text-[#64748B] dark:border-[#1E293B] dark:text-[#94A3B8]">
                PT Pertamina Patra Niaga • Subfungsi PISD
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
