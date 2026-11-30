import React, { useEffect, useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { PROFILE_DATA, UI_LABELS } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'summary', labelKey: 'summary' as const },
  { id: 'enterprise', labelKey: 'enterprise' as const },
  { id: 'projects', labelKey: 'projects' as const },
  { id: 'competencies', labelKey: 'competencies' as const },
  { id: 'certifications', labelKey: 'certifications' as const },
  { id: 'contact', labelKey: 'contact' as const },
];

export const Navbar: React.FC = () => {
  const { lang, setLang, theme, toggleTheme, t } = useApp();
  const [activeSection, setActiveSection] = useState<string>('summary');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const section = document.getElementById(NAV_ITEMS[i].id);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(NAV_ITEMS[i].id);
          break;
        }
      }

      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E2E8F0] bg-[#FFFFFF]/95 backdrop-blur-md transition-colors duration-200 dark:border-[#1E293B] dark:bg-[#0B1120]/95 print:hidden">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand Identity with Avatar */}
        <a
          href="#summary"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('summary');
          }}
          className="flex min-w-0 items-center gap-3 focus:outline-none"
        >
          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-md border border-[#1D6396]/40 bg-[#0F2744] ring-1 ring-[#0F2744]/15 dark:border-[#38BDF8]/40 dark:ring-[#38BDF8]/20">
            <img
              src={PROFILE_DATA.avatarPhotoUrl}
              alt={PROFILE_DATA.fullName}
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div className="min-w-0">
            <span className="block truncate text-sm font-bold tracking-tight text-[#0F172A] dark:text-[#F1F5F9]">
              Muhammad Hanif Naufal
            </span>
            <span className="hidden truncate font-mono text-[11px] text-[#475569] dark:text-[#94A3B8] xl:block">
              Data • Business Analysis • IT PM
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors xl:px-3 xl:text-[13px] ${
                  isActive
                    ? 'bg-[#F8FAFC] text-[#0F2744] ring-1 ring-[#E2E8F0] dark:bg-[#111827] dark:text-[#38BDF8] dark:ring-[#1E293B]'
                    : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:bg-[#111827] dark:hover:text-[#F1F5F9]'
                }`}
              >
                {t(UI_LABELS.nav[item.labelKey])}
              </a>
            );
          })}
        </nav>

        {/* Controls: Language, Theme, Download CV, Mobile Trigger */}
        <div className="flex shrink-0 items-center gap-2">
          {/* Bilingual Switcher */}
          <div
            role="group"
            aria-label="Language Switcher"
            className="inline-flex items-center rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-0.5 font-mono text-xs dark:border-[#1E293B] dark:bg-[#111827]"
          >
            <button
              type="button"
              onClick={() => setLang('id')}
              className={`rounded px-2 py-1 font-semibold transition-colors ${
                lang === 'id'
                  ? 'bg-[#0F2744] text-white dark:bg-[#38BDF8] dark:text-[#0B1120]'
                  : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`rounded px-2 py-1 font-semibold transition-colors ${
                lang === 'en'
                  ? 'bg-[#0F2744] text-white dark:bg-[#38BDF8] dark:text-[#0B1120]'
                  : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
              }`}
            >
              EN
            </button>
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Activate Dark Mode' : 'Activate Light Mode'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] transition-colors hover:border-[#1D6396] dark:border-[#1E293B] dark:bg-[#111827] dark:text-[#F1F5F9] dark:hover:border-[#38BDF8]"
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4 text-[#38BDF8]" />}
          </button>

          {/* Primary CTA (Desktop / Tablet) */}
          <a
            href={PROFILE_DATA.cvUrl}
            download="CV-Muhammad-Hanif-Naufal.pdf"
            className="hidden items-center gap-1.5 rounded-md bg-[#0F2744] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D6396] dark:bg-[#38BDF8] dark:text-[#0B1120] dark:hover:bg-[#38BDF8]/90 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{t(UI_LABELS.nav.downloadCv)}</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] dark:border-[#1E293B] dark:bg-[#111827] dark:text-[#F1F5F9] lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Subtle Executive Scroll Progress Indicator */}
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-[#0F2744] transition-[width] duration-100 dark:bg-[#38BDF8]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            className="overflow-hidden border-t border-[#E2E8F0] bg-[#FFFFFF] dark:border-[#1E293B] dark:bg-[#0B1120] lg:hidden"
          >
            <div className="space-y-1 px-4 py-3">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`block rounded-md px-3 py-2 text-sm font-semibold ${
                      isActive
                        ? 'bg-[#F8FAFC] text-[#0F2744] dark:bg-[#111827] dark:text-[#38BDF8]'
                        : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:bg-[#111827] dark:hover:text-[#F1F5F9]'
                    }`}
                  >
                    {t(UI_LABELS.nav[item.labelKey])}
                  </a>
                );
              })}

              <div className="pt-2 sm:hidden">
                <a
                  href={PROFILE_DATA.cvUrl}
                  download="CV-Muhammad-Hanif-Naufal.pdf"
                  className="flex w-full items-center justify-center gap-2 rounded-md bg-[#0F2744] px-4 py-2.5 text-sm font-semibold text-white dark:bg-[#38BDF8] dark:text-[#0B1120]"
                >
                  <Download className="h-4 w-4" />
                  <span>{t(UI_LABELS.nav.downloadCv)}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
