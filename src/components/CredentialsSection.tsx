import React from 'react';
import {
  Award,
  CheckCircle2,
  ExternalLink,
  FileBadge,
  GraduationCap,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  CERTIFICATIONS_LIST,
  EDUCATION_LIST,
  LEADERSHIP_LIST,
  UI_LABELS,
} from '../data/portfolioData';

export const CredentialsSection: React.FC = () => {
  const { t } = useApp();

  const eprtCert = CERTIFICATIONS_LIST.find((c) => c.isOfficialLanguageTest);
  const udemyCerts = CERTIFICATIONS_LIST.filter((c) => !c.isOfficialLanguageTest);

  return (
    <section
      id="certifications"
      className="border-b border-[#E2E8F0] bg-[#FFFFFF] py-16 dark:border-[#1E293B] dark:bg-[#0B1120] sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-widest text-[#1D6396] dark:text-[#38BDF8]">
            <Award className="h-3.5 w-3.5" />
            {t(UI_LABELS.credentials.eyebrow)}
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F1F5F9] sm:text-3xl">
            {t(UI_LABELS.credentials.title)}
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Education & Leadership */}
          <div className="space-y-8 lg:col-span-5">
            {/* Academic Background */}
            <div>
              <div className="mb-4 flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-[#0F2744] dark:text-[#38BDF8]" />
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#0F2744] dark:text-[#38BDF8]">
                  {t(UI_LABELS.credentials.educationTitle)}
                </h3>
              </div>

              <div className="space-y-4">
                {EDUCATION_LIST.map((edu) => (
                  <div
                    key={edu.institution}
                    className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 shadow-exec dark:border-[#1E293B] dark:bg-[#111827]"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h4 className="text-base font-bold text-[#0F172A] dark:text-[#F1F5F9]">
                          {edu.institution}
                        </h4>
                        <p className="mt-0.5 text-sm font-semibold text-[#1D6396] dark:text-[#38BDF8]">
                          {t(edu.degree)}
                        </p>
                      </div>
                      <span className="rounded border border-[#E2E8F0] bg-[#FFFFFF] px-2.5 py-1 font-mono text-xs font-medium text-[#475569] dark:border-[#1E293B] dark:bg-[#0B1120] dark:text-[#94A3B8]">
                        {t(edu.period)}
                      </span>
                    </div>

                    {edu.highlight && (
                      <div className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-[#0F2744] px-2.5 py-1 font-mono text-xs font-bold text-white dark:bg-[#38BDF8] dark:text-[#0B1120]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>{t(edu.highlight)}</span>
                      </div>
                    )}

                    {edu.details && (
                      <p className="mt-3 text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                        {t(edu.details)}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Leadership & Organizational Experience */}
            <div>
              <div className="mb-4 flex items-center gap-2">
                <Users className="h-4 w-4 text-[#0F2744] dark:text-[#38BDF8]" />
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#0F2744] dark:text-[#38BDF8]">
                  {t(UI_LABELS.credentials.leadershipTitle)}
                </h3>
              </div>

              {LEADERSHIP_LIST.map((lead) => (
                <div
                  key={lead.event}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 shadow-exec dark:border-[#1E293B] dark:bg-[#111827]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-[#1D6396] dark:text-[#38BDF8]">
                      {lead.event}
                    </span>
                    <span className="rounded border border-[#E2E8F0] bg-[#FFFFFF] px-2 py-0.5 font-mono text-xs text-[#475569] dark:border-[#1E293B] dark:bg-[#0B1120] dark:text-[#94A3B8]">
                      {lead.year}
                    </span>
                  </div>
                  <h4 className="mt-1.5 text-base font-bold text-[#0F172A] dark:text-[#F1F5F9]">
                    {t(lead.role)}
                  </h4>
                  <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                    {lead.organization}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                    {t(lead.description)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Official EPrT Certificate + 3 Clickable Udemy Certifications */}
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-2">
              <FileBadge className="h-4 w-4 text-[#0F2744] dark:text-[#38BDF8]" />
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#0F2744] dark:text-[#38BDF8]">
                {t(UI_LABELS.credentials.certificationsTitle)}
              </h3>
            </div>

            <div className="space-y-4">
              {/* Official EPrT Certificate Card (No external link, official doc number & sub-scores) */}
              {eprtCert && (
                <div className="rounded-xl border border-[#0F2744]/30 bg-[#F8FAFC] p-5 shadow-exec dark:border-[#38BDF8]/35 dark:bg-[#111827] sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-[#0F2744] px-2.5 py-1 font-mono text-[11px] font-bold text-white dark:bg-[#38BDF8] dark:text-[#0B1120]">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      {eprtCert.statusBadge ? t(eprtCert.statusBadge) : ''}
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
                      {t(eprtCert.date)}
                    </span>
                  </div>

                  <h4 className="mt-3 text-base font-extrabold text-[#0F172A] dark:text-[#F1F5F9] sm:text-lg">
                    {eprtCert.title}
                  </h4>
                  <p className="mt-0.5 text-sm font-medium text-[#1D6396] dark:text-[#38BDF8]">
                    {eprtCert.issuer}
                  </p>

                  {/* Sub-score Breakdown */}
                  {eprtCert.subScores && (
                    <div className="mt-4 grid grid-cols-3 gap-2.5">
                      {eprtCert.subScores.map((sub) => (
                        <div
                          key={sub.label}
                          className="rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-3 text-center dark:border-[#1E293B] dark:bg-[#0B1120]"
                        >
                          <span className="block font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                            {sub.label}
                          </span>
                          <span className="mt-0.5 block font-mono text-lg font-extrabold text-[#0F2744] dark:text-[#F1F5F9]">
                            {sub.score}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Official Document Number & Validity */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] pt-3.5 text-xs dark:border-[#1E293B]">
                    <div>
                      <span className="text-[#64748B] dark:text-[#94A3B8]">
                        {t(UI_LABELS.credentials.officialDocLabel)}:{' '}
                      </span>
                      <span className="font-mono font-bold text-[#0F172A] dark:text-[#F1F5F9]">
                        {eprtCert.credentialId}
                      </span>
                    </div>
                    <span className="font-mono font-semibold text-[#1D6396] dark:text-[#38BDF8]">
                      {t(eprtCert.durationOrValidity)}
                    </span>
                  </div>
                </div>
              )}

              {/* 3 Clickable Udemy Verification Cards */}
              <div className="grid grid-cols-1 gap-4">
                {udemyCerts.map((cert) => (
                  <a
                    key={cert.id}
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]/80 p-5 transition-all hover:-translate-y-0.5 hover:border-[#1D6396] hover:bg-[#FFFFFF] hover:shadow-execHover dark:border-[#1E293B] dark:bg-[#111827] dark:hover:border-[#38BDF8]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[#1D6396] dark:text-[#38BDF8]">
                        {cert.issuer}
                      </span>
                      <div className="flex items-center gap-2 font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                        <span>{t(cert.date)}</span>
                        <span>•</span>
                        <span>{t(cert.durationOrValidity)}</span>
                      </div>
                    </div>

                    <h4 className="mt-2 text-base font-bold text-[#0F172A] transition-colors group-hover:text-[#0F2744] dark:text-[#F1F5F9] dark:group-hover:text-[#38BDF8]">
                      {cert.title}
                    </h4>

                    <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] pt-3 dark:border-[#1E293B]">
                      <span className="break-all font-mono text-[11px] text-[#475569] dark:text-[#94A3B8]">
                        {t(UI_LABELS.credentials.credentialIdLabel)}: {cert.credentialId}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#0F2744] group-hover:text-[#1D6396] dark:text-[#38BDF8]">
                        <span>{t(UI_LABELS.credentials.verifyCredential)}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
