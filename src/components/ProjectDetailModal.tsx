import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  CheckCircle2,
  Cpu,
  FileText,
  Layers,
  Target,
  X,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '../context/AppContext';
import { UI_LABELS } from '../data/portfolioData';

type DwbiChartTab = 'category' | 'yearly' | 'cluster';

export const ProjectDetailModal: React.FC = () => {
  const { lang, theme, t, selectedProject, setSelectedProject } = useApp();
  const [dwbiTab, setDwbiTab] = useState<DwbiChartTab>('category');

  const isDark = theme === 'dark';
  const gridColor = isDark ? '#1E293B' : '#E2E8F0';
  const axisColor = isDark ? '#94A3B8' : '#64748B';
  const barPrimary = isDark ? '#38BDF8' : '#0F2744';
  const barSecondary = '#1D6396';

  useEffect(() => {
    if (!selectedProject) return;
    setDwbiTab('category');

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject, setSelectedProject]);

  return (
    <AnimatePresence>
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 bg-[#0F172A]/60 backdrop-blur-sm"
          />

          {/* Slide-over Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.26, ease: 'easeOut' }}
            className="relative z-10 flex h-full w-full max-w-3xl flex-col overflow-y-auto border-l border-[#E2E8F0] bg-[#FFFFFF] shadow-2xl dark:border-[#1E293B] dark:bg-[#0B1120]"
          >
            {/* Sticky Drawer Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[#E2E8F0] bg-[#FFFFFF]/95 px-5 py-4 backdrop-blur-md dark:border-[#1E293B] dark:bg-[#0B1120]/95 sm:px-7">
              <div className="flex items-center gap-2.5">
                <span className="rounded bg-[#0F2744] px-2.5 py-0.5 font-mono text-xs font-bold text-white dark:bg-[#38BDF8] dark:text-[#0B1120]">
                  {selectedProject.code}
                </span>
                <span className="font-mono text-xs font-semibold text-[#1D6396] dark:text-[#38BDF8]">
                  {t(selectedProject.categoryLabel)}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#0F2744] dark:border-[#1E293B] dark:bg-[#111827] dark:text-[#F1F5F9] dark:hover:border-[#38BDF8]"
              >
                <X className="h-4 w-4" />
                <span>{t(UI_LABELS.projects.modal.close)}</span>
              </button>
            </div>

            {/* Drawer Body */}
            <div className="space-y-7 p-5 sm:p-7">
              {/* Title Block */}
              <div>
                <div className="mb-2.5 inline-block rounded-md border border-[#1D6396]/30 bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs font-semibold text-[#0F2744] dark:border-[#38BDF8]/30 dark:bg-[#111827] dark:text-[#38BDF8]">
                  {t(selectedProject.keyMetricBadge)}
                </div>
                <h2
                  id="case-study-drawer-title"
                  className="text-xl font-extrabold leading-snug text-[#0F172A] dark:text-[#F1F5F9] sm:text-2xl"
                >
                  {t(selectedProject.title)}
                </h2>
                <p className="mt-1.5 text-sm font-medium text-[#475569] dark:text-[#94A3B8]">
                  {t(selectedProject.subtitle)}
                </p>
              </div>

              {/* SPECIAL DWBI INTERACTIVE ANALYTICS SECTION */}
              {selectedProject.dwbiData && (
                <div className="rounded-xl border border-[#1D6396]/35 bg-[#F8FAFC] p-4 dark:border-[#38BDF8]/30 dark:bg-[#111827] sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3 dark:border-[#1E293B]">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="h-4 w-4 text-[#0F2744] dark:text-[#38BDF8]" />
                      <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#0F2744] dark:text-[#38BDF8]">
                        {t(UI_LABELS.projects.modal.dwbiChartsTitle)}
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                      Star Schema • OLAP
                    </span>
                  </div>

                  {/* 4 Actual KPI Cards */}
                  <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {selectedProject.dwbiData.kpis.map((kpi) => (
                      <div
                        key={kpi.label.en}
                        className="rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-3 dark:border-[#1E293B] dark:bg-[#0B1120]"
                      >
                        <span className="block font-mono text-[10px] uppercase text-[#64748B] dark:text-[#94A3B8]">
                          {t(kpi.label)}
                        </span>
                        <span className="mt-1 block font-mono text-lg font-extrabold text-[#0F2744] dark:text-[#F1F5F9]">
                          {t(kpi.value)}
                        </span>
                        <span className="mt-0.5 block text-[10px] leading-tight text-[#475569] dark:text-[#94A3B8]">
                          {t(kpi.subtext)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Chart Sub-Tabs */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {(
                      [
                        { id: 'category', label: UI_LABELS.projects.modal.dwbiTabCategory },
                        { id: 'yearly', label: UI_LABELS.projects.modal.dwbiTabYearly },
                        { id: 'cluster', label: UI_LABELS.projects.modal.dwbiTabCluster },
                      ] as const
                    ).map((sub) => (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => setDwbiTab(sub.id)}
                        className={`rounded-md px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                          dwbiTab === sub.id
                            ? 'bg-[#0F2744] text-white dark:bg-[#38BDF8] dark:text-[#0B1120]'
                            : 'border border-[#E2E8F0] bg-[#FFFFFF] text-[#475569] hover:text-[#0F172A] dark:border-[#1E293B] dark:bg-[#0B1120] dark:text-[#94A3B8]'
                        }`}
                      >
                        {t(sub.label)}
                      </button>
                    ))}
                  </div>

                  {/* Sub-Tab 1: Product Category Contribution */}
                  {dwbiTab === 'category' && (
                    <div className="mt-4">
                      <div className="h-[240px] w-full min-w-0">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart
                            data={selectedProject.dwbiData.categoryContribution}
                            margin={{ top: 10, right: 12, left: -6, bottom: 4 }}
                          >
                            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                            <XAxis
                              dataKey="category"
                              tick={{ fill: axisColor, fontSize: 11, fontFamily: 'JetBrains Mono' }}
                              axisLine={{ stroke: gridColor }}
                              tickLine={false}
                            />
                            <YAxis
                              tickFormatter={(v) =>
                                v >= 1000 ? `${Math.round(v / 1000)}K` : `${v}`
                              }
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
                                lang === 'id'
                                  ? value.toLocaleString('id-ID')
                                  : value.toLocaleString('en-US'),
                                'Sales Contribution',
                              ]}
                            />
                            <Bar dataKey="sales" radius={[6, 6, 0, 0]} maxBarSize={54}>
                              {selectedProject.dwbiData.categoryContribution.map((entry, idx) => (
                                <Cell
                                  key={entry.category}
                                  fill={idx === 0 ? barPrimary : barSecondary}
                                />
                              ))}
                            </Bar>
                          </BarChart>
                        </ResponsiveContainer>
                      </div>

                      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {selectedProject.dwbiData.categoryContribution.map((cat) => (
                          <div
                            key={cat.category}
                            className="rounded border border-[#E2E8F0] bg-[#FFFFFF] px-2.5 py-2 font-mono text-xs dark:border-[#1E293B] dark:bg-[#0B1120]"
                          >
                            <span className="block text-[10px] text-[#64748B] dark:text-[#94A3B8]">
                              {cat.category}
                            </span>
                            <span className="font-bold text-[#0F172A] dark:text-[#F1F5F9]">
                              {lang === 'id'
                                ? cat.sales.toLocaleString('id-ID')
                                : cat.sales.toLocaleString('en-US')}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Sub-Tab 2: Annual Sales Trend (2017-2020) */}
                  {dwbiTab === 'yearly' && (
                    <div className="mt-4">
                      <div className="h-[240px] w-full min-w-0">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart
                            data={selectedProject.dwbiData.yearlyTrend}
                            margin={{ top: 10, right: 12, left: -6, bottom: 4 }}
                          >
                            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                            <XAxis
                              dataKey="year"
                              tick={{ fill: axisColor, fontSize: 11, fontFamily: 'JetBrains Mono' }}
                              axisLine={{ stroke: gridColor }}
                              tickLine={false}
                            />
                            <YAxis
                              tickFormatter={(v) =>
                                v >= 1000000
                                  ? `${(v / 1000000).toFixed(1)}M`
                                  : `${Math.round(v / 1000)}K`
                              }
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
                                lang === 'id'
                                  ? value.toLocaleString('id-ID')
                                  : value.toLocaleString('en-US'),
                                lang === 'id' ? 'Penjualan Tahunan' : 'Annual Sales',
                              ]}
                            />
                            <Bar dataKey="sales" radius={[6, 6, 0, 0]} maxBarSize={56}>
                              {selectedProject.dwbiData.yearlyTrend.map((entry) => (
                                <Cell
                                  key={entry.year}
                                  fill={entry.year === '2019' ? barPrimary : barSecondary}
                                />
                              ))}
                            </Bar>
                          </BarChart>
                        </ResponsiveContainer>
                      </div>

                      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {selectedProject.dwbiData.yearlyTrend.map((yr) => (
                          <div
                            key={yr.year}
                            className="rounded border border-[#E2E8F0] bg-[#FFFFFF] px-2.5 py-2 font-mono text-xs dark:border-[#1E293B] dark:bg-[#0B1120]"
                          >
                            <span className="block text-[10px] text-[#64748B] dark:text-[#94A3B8]">
                              {yr.year}
                            </span>
                            <span className="font-bold text-[#0F172A] dark:text-[#F1F5F9]">
                              {t(yr.display)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Sub-Tab 3: 3 Product Clusters Segmentation */}
                  {dwbiTab === 'cluster' && (
                    <div className="mt-4">
                      <div className="h-[220px] w-full min-w-0">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart
                            data={selectedProject.dwbiData.productClusters.map((c, idx) => ({
                              name: `C${idx + 1}`,
                              fullName: t(c.cluster),
                              entries: c.entries,
                            }))}
                            margin={{ top: 10, right: 12, left: -4, bottom: 4 }}
                          >
                            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                            <XAxis
                              dataKey="name"
                              tick={{ fill: axisColor, fontSize: 11, fontFamily: 'JetBrains Mono' }}
                              axisLine={{ stroke: gridColor }}
                              tickLine={false}
                            />
                            <YAxis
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
                                `${
                                  lang === 'id'
                                    ? value.toLocaleString('id-ID')
                                    : value.toLocaleString('en-US')
                                } ${lang === 'id' ? 'entri' : 'entries'}`,
                                lang === 'id' ? 'Populasi Klaster' : 'Cluster Size',
                              ]}
                            />
                            <Bar
                              dataKey="entries"
                              fill={barPrimary}
                              radius={[6, 6, 0, 0]}
                              maxBarSize={58}
                              minPointSize={8}
                            />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>

                      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                        {selectedProject.dwbiData.productClusters.map((c) => (
                          <div
                            key={c.cluster.en}
                            className="rounded border border-[#E2E8F0] bg-[#FFFFFF] p-2.5 dark:border-[#1E293B] dark:bg-[#0B1120]"
                          >
                            <span className="block font-mono text-[10px] font-semibold text-[#1D6396] dark:text-[#38BDF8]">
                              {t(c.cluster)}
                            </span>
                            <span className="mt-0.5 block font-mono text-base font-extrabold text-[#0F172A] dark:text-[#F1F5F9]">
                              {lang === 'id'
                                ? c.entries.toLocaleString('id-ID')
                                : c.entries.toLocaleString('en-US')}{' '}
                              <span className="text-xs font-normal text-[#64748B]">
                                {lang === 'id' ? 'entri' : 'entries'}
                              </span>
                            </span>
                            <span className="mt-0.5 block text-[11px] text-[#475569] dark:text-[#94A3B8]">
                              {t(c.profile)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Business Problem */}
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 dark:border-[#1E293B] dark:bg-[#111827]">
                <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#0F2744] dark:text-[#38BDF8]">
                  <Target className="h-4 w-4" />
                  <h3>{t(UI_LABELS.projects.modal.problem)}</h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                  {t(selectedProject.businessProblem)}
                </p>
              </div>

              {/* Technical Approach */}
              <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 dark:border-[#1E293B] dark:bg-[#111827]">
                <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#0F2744] dark:text-[#38BDF8]">
                  <Cpu className="h-4 w-4" />
                  <h3>{t(UI_LABELS.projects.modal.approach)}</h3>
                </div>
                <ul className="mt-3 space-y-2.5">
                  {selectedProject.technicalApproach[lang].map((step, i) => (
                    <li
                      key={step}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#F8FAFC] font-mono text-[11px] font-bold text-[#0F2744] ring-1 ring-[#E2E8F0] dark:bg-[#0B1120] dark:text-[#38BDF8] dark:ring-[#1E293B]">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Deliverables */}
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 dark:border-[#1E293B] dark:bg-[#111827]">
                <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#1D6396] dark:text-[#38BDF8]">
                  <FileText className="h-4 w-4" />
                  <h3>{t(UI_LABELS.projects.modal.deliverables)}</h3>
                </div>
                <ul className="mt-3 space-y-2">
                  {selectedProject.deliverables[lang].map((deliv) => (
                    <li
                      key={deliv}
                      className="flex items-start gap-2 text-sm font-medium text-[#0F172A] dark:text-[#F1F5F9]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D6396] dark:text-[#38BDF8]" />
                      <span>{deliv}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div>
                <div className="mb-2.5 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                  <Layers className="h-4 w-4" />
                  <h3>{t(UI_LABELS.projects.modal.techStack)}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 font-mono text-xs font-semibold text-[#0F2744] dark:border-[#1E293B] dark:bg-[#111827] dark:text-[#F1F5F9]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
