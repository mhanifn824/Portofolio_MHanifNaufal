import React from 'react';
import {
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PROFILE_DATA, UI_LABELS } from '../data/portfolioData';

export const ContactSection: React.FC = () => {
  const { lang, t, triggerToast } = useApp();

  const copyToClipboard = async (value: string, label: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = value;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      triggerToast(`${label} — ${t(UI_LABELS.contact.copiedToast)}`);
    } catch {
      triggerToast(t(UI_LABELS.contact.copiedToast));
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#F8FAFC] py-16 dark:bg-[#0B1120] sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-exec dark:border-[#1E293B] dark:bg-[#111827] sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* Left Heading & Direct Copy Actions */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-widest text-[#1D6396] dark:text-[#38BDF8]">
                <Mail className="h-3.5 w-3.5" />
                {t(UI_LABELS.contact.eyebrow)}
              </span>

              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F1F5F9] sm:text-3xl">
                {t(UI_LABELS.contact.title)}
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8] sm:text-base">
                {t(UI_LABELS.contact.subtitle)}
              </p>

              <div className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                <MapPin className="h-4 w-4 text-[#1D6396] dark:text-[#38BDF8]" />
                <span>{t(PROFILE_DATA.location)}</span>
              </div>

              {/* Copy Email & Copy Phone Cards */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#1E293B] dark:bg-[#0B1120]">
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                      Email
                    </span>
                    <span className="block truncate font-mono text-xs font-bold text-[#0F172A] dark:text-[#F1F5F9] sm:text-sm">
                      {PROFILE_DATA.email}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(PROFILE_DATA.email, PROFILE_DATA.email)}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-[#0F2744] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D6396] dark:bg-[#38BDF8] dark:text-[#0B1120] dark:hover:bg-[#38BDF8]/90"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span>{t(UI_LABELS.contact.copyEmail)}</span>
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#1E293B] dark:bg-[#0B1120]">
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                      {lang === 'id' ? 'Telepon / WhatsApp' : 'Phone / WhatsApp'}
                    </span>
                    <span className="block truncate font-mono text-xs font-bold text-[#0F172A] dark:text-[#F1F5F9] sm:text-sm">
                      {PROFILE_DATA.phoneRaw}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(PROFILE_DATA.phoneRaw, PROFILE_DATA.phoneRaw)}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[#0F2744] bg-[#FFFFFF] px-3 py-2 text-xs font-semibold text-[#0F2744] transition-colors hover:bg-[#0F2744] hover:text-white dark:border-[#38BDF8] dark:bg-[#111827] dark:text-[#38BDF8] dark:hover:bg-[#38BDF8] dark:hover:text-[#0B1120]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>{t(UI_LABELS.contact.copyPhone)}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right External Channels & CV Download */}
            <div className="space-y-3 lg:col-span-5">
              <a
                href={PROFILE_DATA.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4 transition-all hover:border-[#1D6396] hover:bg-[#FFFFFF] dark:border-[#1E293B] dark:bg-[#0B1120] dark:hover:border-[#38BDF8]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F2744] text-white dark:bg-[#111827] dark:text-[#38BDF8]">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-sm font-bold text-[#0F172A] dark:text-[#F1F5F9]">
                      WhatsApp Direct
                    </span>
                    <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                      +62 877-7340-4591
                    </span>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-[#64748B] dark:text-[#94A3B8]" />
              </a>

              <a
                href={PROFILE_DATA.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4 transition-all hover:border-[#1D6396] hover:bg-[#FFFFFF] dark:border-[#1E293B] dark:bg-[#0B1120] dark:hover:border-[#38BDF8]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1D6396] text-white">
                    <Linkedin className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-sm font-bold text-[#0F172A] dark:text-[#F1F5F9]">
                      LinkedIn
                    </span>
                    <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                      in/muhammad-hanif-naufal-0ba686288
                    </span>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-[#64748B] dark:text-[#94A3B8]" />
              </a>

              <a
                href={PROFILE_DATA.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4 transition-all hover:border-[#1D6396] hover:bg-[#FFFFFF] dark:border-[#1E293B] dark:bg-[#0B1120] dark:hover:border-[#38BDF8]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F172A] text-white dark:bg-[#1E293B]">
                    <Github className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-sm font-bold text-[#0F172A] dark:text-[#F1F5F9]">
                      GitHub
                    </span>
                    <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                      github.com/mhanifn824
                    </span>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-[#64748B] dark:text-[#94A3B8]" />
              </a>

              <a
                href={PROFILE_DATA.cvUrl}
                download="CV-Muhammad-Hanif-Naufal.pdf"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F2744] px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#1D6396] dark:bg-[#38BDF8] dark:text-[#0B1120] dark:hover:bg-[#38BDF8]/90"
              >
                <Download className="h-4 w-4" />
                <span>{t(UI_LABELS.nav.downloadCv)}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
