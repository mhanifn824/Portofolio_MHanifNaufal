import React, { useMemo } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  Database,
  FolderKanban,
  Layout,
  Network,
  Server,
  Sparkles,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  COMPETENCY_DOMAINS,
  ENTERPRISE_INITIATIVES,
  PORTFOLIO_PROJECTS,
  UI_LABELS,
} from '../data/portfolioData';
import { CompetencyDomain } from '../types/portfolio';

const DOMAIN_ICONS: Record<CompetencyDomain['iconName'], React.ReactNode> = {
  database: <Database className="h-4 w-4" />,
  server: <Server className="h-4 w-4" />,
  briefcase: <Briefcase className="h-4 w-4" />,
  layout: <Layout className="h-4 w-4" />,
  users: <Users className="h-4 w-4" />,
};

export const CompetencyMatrix: React.FC = () => {
  const {
    lang,
    t,
    activeSkill,
    setActiveSkill,
    navigateToEnterpriseTab,
    setSelectedProject,
  } = useApp();

  const selectedSkillMeta = useMemo(() => {
    if (!activeSkill) return null;
    for (const dom of COMPETENCY_DOMAINS) {
      const found = dom.skills.find((s) => s.name === activeSkill);
      if (found) return found;
    }
    return null;
  }, [activeSkill]);

  const matchedEnterprise = useMemo(() => {
    if (!selectedSkillMeta?.enterpriseTabs) return [];
    return ENTERPRISE_INITIATIVES.filter((init) =>
      selectedSkillMeta.enterpriseTabs?.includes(init.id)
    );
  }, [selectedSkillMeta]);

  const matchedProjects = useMemo(() => {
    if (!selectedSkillMeta?.projectIds) return [];
    return PORTFOLIO_PROJECTS.filter((prj) =>
      selectedSkillMeta.projectIds?.includes(prj.id)
    );
  }, [selectedSkillMeta]);

  return (
    <section
      id="competencies"
      className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 dark:border-[#1E293B] dark:bg-[#0B1120] sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-widest text-[#1D6396] dark:text-[#38BDF8]">
              <Network className="h-3.5 w-3.5" />
              {t(UI_LABELS.competencies.eyebrow)}
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F1F5F9] sm:text-3xl">
              {t(UI_LABELS.competencies.title)}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8] sm:text-base">
              {t(UI_LABELS.competencies.subtitle)}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-md border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-1.5 font-mono text-xs text-[#475569] dark:border-[#1E293B] dark:bg-[#111827] dark:text-[#94A3B8]">
            <Sparkles className="h-3.5 w-3.5 text-[#1D6396] dark:text-[#38BDF8]" />
            <span>{t(UI_LABELS.competencies.interactiveHint)}</span>
          </div>
        </div>

        {/* 5-Domain Structured Matrix Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {COMPETENCY_DOMAINS.map((domain, idx) => (
            <div
              key={domain.id}
              className={`flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 shadow-exec dark:border-[#1E293B] dark:bg-[#111827] sm:p-6 ${
                idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#0F2744] text-white dark:bg-[#0B1120] dark:text-[#38BDF8] dark:ring-1 dark:ring-[#1E293B]">
                    {DOMAIN_ICONS[domain.iconName]}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#0F172A] dark:text-[#F1F5F9]">
                      {t(domain.title)}
                    </h3>
                    <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                      {domain.skills.length}{' '}
                      {lang === 'id' ? 'kompetensi terpetakan' : 'mapped competencies'}
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                  {t(domain.subtitle)}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {domain.skills.map((skill) => {
                    const isSelected = activeSkill === skill.name;
                    const evidenceCount =
                      (skill.enterpriseTabs?.length || 0) + (skill.projectIds?.length || 0);

                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onClick={() =>
                          setActiveSkill(isSelected ? null : skill.name)
                        }
                        className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 font-mono text-xs font-medium transition-all ${
                          isSelected
                            ? 'border-[#0F2744] bg-[#0F2744] text-white shadow-sm dark:border-[#38BDF8] dark:bg-[#38BDF8] dark:text-[#0B1120]'
                            : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:border-[#1D6396] hover:text-[#0F2744] dark:border-[#1E293B] dark:bg-[#0B1120] dark:text-[#F1F5F9] dark:hover:border-[#38BDF8]'
                        }`}
                      >
                        <span>{skill.name}</span>
                        {evidenceCount > 0 && (
                          <span
                            className={`rounded px-1 py-0.5 text-[10px] font-bold ${
                              isSelected
                                ? 'bg-white/20 text-white dark:bg-[#0B1120]/20 dark:text-[#0B1120]'
                                : 'bg-[#E2E8F0] text-[#475569] dark:bg-[#1E293B] dark:text-[#94A3B8]'
                            }`}
                          >
                            {evidenceCount}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Verified Implementation Evidence Panel */}
        {activeSkill && (matchedEnterprise.length > 0 || matchedProjects.length > 0) && (
          <div className="mt-6 rounded-xl border border-[#1D6396]/40 bg-[#FFFFFF] p-5 shadow-exec dark:border-[#38BDF8]/35 dark:bg-[#111827] sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3.5 dark:border-[#1E293B]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                  {t(UI_LABELS.competencies.evidenceHeader)}
                </span>
                <span className="rounded bg-[#0F2744] px-2.5 py-0.5 font-mono text-xs font-bold text-white dark:bg-[#38BDF8] dark:text-[#0B1120]">
                  {activeSkill}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveSkill(null)}
                className="font-mono text-xs font-semibold text-[#1D6396] hover:underline dark:text-[#38BDF8]"
              >
                {lang === 'id' ? 'Tutup Sorotan' : 'Clear Selection'}
              </button>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {matchedEnterprise.map((ent) => (
                <button
                  key={ent.id}
                  type="button"
                  onClick={() => navigateToEnterpriseTab(ent.id)}
                  className="group flex flex-col justify-between rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-left transition-all hover:border-[#1D6396] hover:bg-[#FFFFFF] dark:border-[#1E293B] dark:bg-[#0B1120] dark:hover:border-[#38BDF8]"
                >
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase text-[#1D6396] dark:text-[#38BDF8]">
                      <Building2 className="h-3 w-3" />
                      {t(UI_LABELS.competencies.enterpriseBadge)}
                    </span>
                    <p className="mt-1.5 text-xs font-bold leading-snug text-[#0F172A] dark:text-[#F1F5F9] sm:text-sm">
                      {t(ent.tabLabel)}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[#475569] dark:text-[#94A3B8]">
                      {t(ent.highlightBadge)}
                    </p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[#0F2744] group-hover:text-[#1D6396] dark:text-[#38BDF8]">
                    {t(UI_LABELS.competencies.openEvidence)}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </button>
              ))}

              {matchedProjects.map((prj) => (
                <button
                  key={prj.id}
                  type="button"
                  onClick={() => setSelectedProject(prj)}
                  className="group flex flex-col justify-between rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-left transition-all hover:border-[#1D6396] hover:bg-[#FFFFFF] dark:border-[#1E293B] dark:bg-[#0B1120] dark:hover:border-[#38BDF8]"
                >
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase text-[#64748B] dark:text-[#94A3B8]">
                      <FolderKanban className="h-3 w-3" />
                      {t(UI_LABELS.competencies.projectBadge)}
                    </span>
                    <p className="mt-1.5 text-xs font-bold leading-snug text-[#0F172A] dark:text-[#F1F5F9] sm:text-sm">
                      {t(prj.title)}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[#475569] dark:text-[#94A3B8]">
                      {t(prj.keyMetricBadge)}
                    </p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[#0F2744] group-hover:text-[#1D6396] dark:text-[#38BDF8]">
                    {t(UI_LABELS.competencies.openEvidence)}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
