import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Building2,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  MapPin,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { HERO_KPIS, PROFILE_DATA, UI_LABELS } from '../data/portfolioData';
import { CountUpMetric } from './CountUpMetric';

export const HeroSection: React.FC = () => {
  const { lang, t } = useApp();

  return (
    <section
      id="summary"
      className="bg-exec-grid relative border-b border-[#E2E8F0] bg-[#FFFFFF] pt-10 pb-14 dark:border-[#1E293B] dark:bg-[#0B1120] sm:pt-14 sm:pb-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Executive Meta Row */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28 }}
          className="mb-6 flex flex-wrap items-center gap-2.5"
        >
          <span className="inline-flex items-center gap-2 rounded-md border border-[#1D6396]/25 bg-[#F8FAFC] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0F2744] dark:border-[#38BDF8]/30 dark:bg-[#111827] dark:text-[#38BDF8]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1D6396] dark:bg-[#38BDF8]" />
            {t(UI_LABELS.hero.eyebrow)}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-[#FFFFFF] px-2.5 py-1 text-xs font-medium text-[#475569] dark:border-[#1E293B] dark:bg-[#111827] dark:text-[#94A3B8]">
            <MapPin className="h-3.5 w-3.5 text-[#1D6396] dark:text-[#38BDF8]" />
            {t(PROFILE_DATA.location)}
          </span>
        </motion.div>

        {/* Main Hero Grid */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Executive Identity & Value Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: 0.04 }}
            className="lg:col-span-7 xl:col-span-8"
          >
            <h1 className="text-3xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F1F5F9] sm:text-5xl lg:text-[50px] lg:leading-[1.12]">
              {PROFILE_DATA.fullName}
            </h1>

            <p className="mt-3 font-mono text-xs font-semibold tracking-wide text-[#1D6396] dark:text-[#38BDF8] sm:text-sm md:text-base">
              {PROFILE_DATA.roles}
            </p>

            {/* Academic & English Credential Strip */}
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#0F172A] dark:border-[#1E293B] dark:bg-[#111827] dark:text-[#F1F5F9] sm:text-sm">
                <GraduationCap className="h-4 w-4 shrink-0 text-[#0F2744] dark:text-[#38BDF8]" />
                <span>{t(PROFILE_DATA.academicStatus)}</span>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 font-mono text-xs font-medium text-[#475569] dark:border-[#1E293B] dark:bg-[#111827] dark:text-[#94A3B8]">
                <Award className="h-3.5 w-3.5 shrink-0 text-[#1D6396] dark:text-[#38BDF8]" />
                <span>EPrT 513 • CEFR B1</span>
              </div>
            </div>

            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8] sm:text-base sm:leading-7">
              {t(PROFILE_DATA.valueProposition)}
            </p>

            {/* Core Domain Chips */}
            <div className="mt-5 flex flex-wrap gap-1.5">
              {[
                'Cloud BI & ETL',
                'Semantic Model & DAX',
                'IT Business Analysis (FSD/BPMN)',
                'Parallel SDLC & PMBOK',
                'SAP ERP (MM & HCM)',
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 font-mono text-[11px] font-medium text-[#0F2744] dark:border-[#1E293B] dark:bg-[#111827] dark:text-[#F1F5F9]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Action CTA & Quick Profile Links */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#enterprise"
                className="inline-flex items-center gap-2 rounded-md bg-[#0F2744] px-5 py-2.5 text-sm font-semibold text-white shadow-exec transition-colors hover:bg-[#1D6396] dark:bg-[#38BDF8] dark:text-[#0B1120] dark:hover:bg-[#38BDF8]/90"
              >
                <span>{t(UI_LABELS.hero.exploreEnterprise)}</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE_DATA.cvUrl}
                download="CV-Muhammad-Hanif-Naufal.pdf"
                className="inline-flex items-center gap-2 rounded-md border border-[#0F2744]/25 bg-[#F8FAFC] px-4 py-2.5 text-sm font-semibold text-[#0F2744] transition-colors hover:border-[#0F2744] hover:bg-[#FFFFFF] dark:border-[#38BDF8]/35 dark:bg-[#111827] dark:text-[#F1F5F9] dark:hover:border-[#38BDF8]"
              >
                <Download className="h-4 w-4" />
                <span>{t(UI_LABELS.hero.downloadCv)}</span>
              </a>

              <div className="flex items-center gap-2">
                <a
                  href={PROFILE_DATA.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-2.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#1D6396] hover:text-[#1D6396] dark:border-[#1E293B] dark:bg-[#111827] dark:text-[#F1F5F9] dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3 w-3 opacity-60" />
                </a>

                <a
                  href={PROFILE_DATA.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-2.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#1D6396] hover:text-[#1D6396] dark:border-[#1E293B] dark:bg-[#111827] dark:text-[#F1F5F9] dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                  <ExternalLink className="h-3 w-3 opacity-60" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Executive Portrait & Dossier Card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.34, delay: 0.1 }}
            className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none xl:col-span-4"
          >
            <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 shadow-exec dark:border-[#1E293B] dark:bg-[#111827]">
              {/* Framed Executive Portrait */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-[#0F2744]/15 bg-[#E2E8F0] dark:border-[#38BDF8]/20 dark:bg-[#0B1120]">
                <img
                  src={PROFILE_DATA.profilePhotoUrl}
                  alt={`${PROFILE_DATA.fullName} — Executive Portrait`}
                  loading="eager"
                  className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                />

                {/* Subtle Bottom Gradient & Status Strip */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F2744]/95 via-[#0F2744]/65 to-transparent px-4 pt-10 pb-3.5 text-white">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white/95">
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      {lang === 'id' ? 'Siap Rekrutmen Profesional' : 'Available for Opportunities'}
                    </span>
                    <span className="rounded bg-white/15 px-2 py-0.5 font-mono text-[10px] font-bold backdrop-blur-sm">
                      GPA 3.53
                    </span>
                  </div>
                </div>
              </div>

              {/* Compact Enterprise Experience Caption Below Portrait */}
              <div className="mt-3 rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-3 dark:border-[#1E293B] dark:bg-[#0B1120]">
                <div className="flex items-start gap-2.5">
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#0F2744] text-white dark:bg-[#111827] dark:text-[#38BDF8] dark:ring-1 dark:ring-[#1E293B]">
                    <Building2 className="h-3.5 w-3.5" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-[#0F172A] dark:text-[#F1F5F9]">
                      PT Pertamina Patra Niaga
                    </p>
                    <p className="truncate text-[11px] font-medium text-[#475569] dark:text-[#94A3B8]">
                      Information System Analyst Intern • Subfungsi PISD
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4 KPI Impact Strip Cards */}
        <div className="mt-12">
          <div className="mb-3 flex items-center gap-3">
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#64748B] dark:text-[#94A3B8]">
              {t(UI_LABELS.hero.impactStripTitle)}
            </span>
            <div className="h-px flex-1 bg-[#E2E8F0] dark:bg-[#1E293B]" />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HERO_KPIS.map((kpi, idx) => (
              <motion.div
                key={kpi.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ duration: 0.28, delay: idx * 0.05 }}
                className="group relative flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 shadow-exec transition-all hover:border-[#1D6396]/50 hover:bg-[#FFFFFF] dark:border-[#1E293B] dark:bg-[#111827] dark:hover:border-[#38BDF8]/40"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-[#64748B] dark:text-[#94A3B8]">
                      0{idx + 1}
                    </span>
                    <span className="rounded border border-[#1D6396]/25 bg-[#0F2744]/5 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#1D6396] dark:border-[#38BDF8]/30 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]">
                      {t(kpi.badge)}
                    </span>
                  </div>

                  <CountUpMetric item={kpi} lang={lang} />

                  <p className="mt-2.5 text-xs font-semibold leading-snug text-[#0F172A] dark:text-[#F1F5F9] sm:text-[13px]">
                    {t(kpi.label)}
                  </p>
                </div>

                <p className="mt-3 border-t border-[#E2E8F0] pt-2.5 text-[11px] leading-relaxed text-[#64748B] dark:border-[#1E293B] dark:text-[#94A3B8]">
                  {t(kpi.sublabel)}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
