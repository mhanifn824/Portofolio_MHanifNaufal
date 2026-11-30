import React from 'react';
import { PROFILE_DATA } from '../data/portfolioData';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { lang } = useApp();

  return (
    <footer className="border-t border-[#E2E8F0] bg-[#FFFFFF] py-8 dark:border-[#1E293B] dark:bg-[#0B1120]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div>
          <p className="text-sm font-bold text-[#0F172A] dark:text-[#F1F5F9]">
            {PROFILE_DATA.fullName}
          </p>
          <p className="mt-0.5 font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
            {PROFILE_DATA.roles}
          </p>
        </div>

        <p className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
          © {new Date().getFullYear()} {PROFILE_DATA.fullName} •{' '}
          {lang === 'id'
            ? 'S1 Sistem Informasi — Telkom University Jakarta'
            : 'Information Systems — Telkom University Jakarta'}
        </p>
      </div>
    </footer>
  );
};
