import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, BarChart3, Filter, FolderKanban, Sparkles, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PORTFOLIO_PROJECTS, PROJECT_CATEGORIES, UI_LABELS } from '../data/portfolioData';
import { ProjectCategory } from '../types/portfolio';

export const ProjectPortfolio: React.FC = () => {
  const { t, setSelectedProject, activeSkill, setActiveSkill } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all');

  const filteredProjects = PORTFOLIO_PROJECTS.filter((project) => {
    if (selectedCategory === 'all') return true;
    return project.category === selectedCategory;
  });

  const getCategoryCount = (catId: ProjectCategory) => {
    if (catId === 'all') return PORTFOLIO_PROJECTS.length;
    return PORTFOLIO_PROJECTS.filter((p) => p.category === catId).length;
  };

  return (
    <section
      id="projects"
      className="border-b border-[#E2E8F0] bg-[#FFFFFF] py-16 dark:border-[#1E293B] dark:bg-[#0B1120] sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-widest text-[#1D6396] dark:text-[#38BDF8]">
            <FolderKanban className="h-3.5 w-3.5" />
            {t(UI_LABELS.projects.eyebrow)}
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F1F5F9] sm:text-3xl">
            {t(UI_LABELS.projects.title)}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8] sm:text-base">
            {t(UI_LABELS.projects.subtitle)}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          <span className="mr-1 hidden items-center gap-1.5 font-mono text-xs font-semibold text-[#64748B] dark:text-[#94A3B8] sm:inline-flex">
            <Filter className="h-3.5 w-3.5" />
            Filter:
          </span>
          {PROJECT_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            const count = getCategoryCount(cat.id);
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-semibold transition-all sm:text-[13px] ${
                  isSelected
                    ? 'border-[#0F2744] bg-[#0F2744] text-white dark:border-[#38BDF8] dark:bg-[#38BDF8] dark:text-[#0B1120]'
                    : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#1D6396]/50 hover:text-[#0F172A] dark:border-[#1E293B] dark:bg-[#111827] dark:text-[#94A3B8] dark:hover:border-[#38BDF8]/40 dark:hover:text-[#F1F5F9]'
                }`}
              >
                <span>{t(cat.label)}</span>
                <span
                  className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                    isSelected
                      ? 'bg-white/20 text-white dark:bg-[#0B1120]/20 dark:text-[#0B1120]'
                      : 'bg-[#E2E8F0]/70 text-[#475569] dark:bg-[#0B1120] dark:text-[#94A3B8]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Skill Highlight Indicator */}
        {activeSkill && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#1D6396]/30 bg-[#F8FAFC] px-3.5 py-2 text-xs dark:border-[#38BDF8]/30 dark:bg-[#111827]">
            <div className="flex flex-wrap items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-[#1D6396] dark:text-[#38BDF8]" />
              <span className="text-[#475569] dark:text-[#94A3B8]">
                {t(UI_LABELS.projects.activeSkillNotice)}
              </span>
              <span className="rounded bg-[#0F2744] px-2 py-0.5 font-mono font-semibold text-white dark:bg-[#38BDF8] dark:text-[#0B1120]">
                {activeSkill}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setActiveSkill(null)}
              className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#1D6396] hover:underline dark:text-[#38BDF8]"
            >
              <X className="h-3 w-3" />
              {t(UI_LABELS.projects.clearSkillFilter)}
            </button>
          </div>
        )}

        {/* Project Cards Grid */}
        <motion.div layout className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const matchesSkill = activeSkill ? project.techStack.includes(activeSkill) : false;

              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => setSelectedProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  className={`group flex cursor-pointer flex-col justify-between rounded-xl border p-5 transition-all hover:-translate-y-0.5 hover:shadow-execHover focus:outline-none focus:ring-2 focus:ring-[#1D6396] sm:p-6 ${
                    matchesSkill
                      ? 'border-[#1D6396] bg-[#F8FAFC] ring-1 ring-[#1D6396]/40 dark:border-[#38BDF8] dark:bg-[#111827] dark:ring-[#38BDF8]/40'
                      : 'border-[#E2E8F0] bg-[#F8FAFC]/70 hover:border-[#1D6396]/60 hover:bg-[#FFFFFF] dark:border-[#1E293B] dark:bg-[#111827] dark:hover:border-[#38BDF8]/50'
                  }`}
                >
                  <div>
                    {/* Card Top Metadata */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded border border-[#E2E8F0] bg-[#FFFFFF] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#0F2744] dark:border-[#1E293B] dark:bg-[#0B1120] dark:text-[#38BDF8]">
                        {t(project.categoryLabel)}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {project.dwbiData && (
                          <span className="inline-flex items-center gap-1 rounded bg-[#1D6396]/10 px-2 py-0.5 font-mono text-[10px] font-bold text-[#1D6396] dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]">
                            <BarChart3 className="h-3 w-3" />
                            LIVE CHARTS
                          </span>
                        )}
                        <span className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                          {project.code}
                        </span>
                      </div>
                    </div>

                    {/* Title & Subtitle */}
                    <h3 className="mt-3.5 text-base font-bold leading-snug text-[#0F172A] transition-colors group-hover:text-[#1D6396] dark:text-[#F1F5F9] dark:group-hover:text-[#38BDF8] sm:text-[17px]">
                      {t(project.title)}
                    </h3>

                    {/* Key Metric Callout */}
                    <div className="mt-3 inline-block rounded-md border border-[#1D6396]/25 bg-[#FFFFFF] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0F2744] dark:border-[#38BDF8]/25 dark:bg-[#0B1120] dark:text-[#38BDF8]">
                      {t(project.keyMetricBadge)}
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8] sm:text-[13px]">
                      {t(project.summary)}
                    </p>
                  </div>

                  {/* Tech Stack & Footer CTA */}
                  <div className="mt-5 border-t border-[#E2E8F0] pt-4 dark:border-[#1E293B]">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className={`rounded px-2 py-0.5 font-mono text-[10px] font-medium ${
                            activeSkill === tech
                              ? 'bg-[#0F2744] text-white dark:bg-[#38BDF8] dark:text-[#0B1120]'
                              : 'border border-[#E2E8F0] bg-[#FFFFFF] text-[#475569] dark:border-[#1E293B] dark:bg-[#0B1120] dark:text-[#94A3B8]'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 4 && (
                        <span className="rounded border border-[#E2E8F0] bg-[#FFFFFF] px-2 py-0.5 font-mono text-[10px] text-[#64748B] dark:border-[#1E293B] dark:bg-[#0B1120] dark:text-[#94A3B8]">
                          +{project.techStack.length - 4}
                        </span>
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-between text-xs font-bold text-[#0F2744] group-hover:text-[#1D6396] dark:text-[#38BDF8]">
                      <span>{t(UI_LABELS.projects.inspectCaseStudy)}</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
