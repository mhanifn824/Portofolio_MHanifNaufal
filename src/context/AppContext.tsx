import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { EnterpriseTabId, Language, LocalizedString, PortfolioProject } from '../types/portfolio';

type Theme = 'light' | 'dark';

interface AppContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  theme: Theme;
  toggleTheme: () => void;
  t: (text: LocalizedString) => string;
  activeEnterpriseTab: EnterpriseTabId;
  setActiveEnterpriseTab: (tab: EnterpriseTabId) => void;
  selectedProject: PortfolioProject | null;
  setSelectedProject: (project: PortfolioProject | null) => void;
  activeSkill: string | null;
  setActiveSkill: (skill: string | null) => void;
  toastMessage: string | null;
  triggerToast: (msg: string) => void;
  navigateToEnterpriseTab: (tabId: EnterpriseTabId) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>('id');
  const [theme, setTheme] = useState<Theme>('light');
  const [activeEnterpriseTab, setActiveEnterpriseTab] = useState<EnterpriseTabId>('ewtp-balongan');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [activeSkill, setActiveSkill] = useState<string | null>('Power BI (Desktop & Cloud)');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const t = useCallback(
    (text: LocalizedString) => {
      return text[lang];
    },
    [lang]
  );

  const triggerToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const navigateToEnterpriseTab = useCallback((tabId: EnterpriseTabId) => {
    setActiveEnterpriseTab(tabId);
    const el = document.getElementById('enterprise');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        theme,
        toggleTheme,
        t,
        activeEnterpriseTab,
        setActiveEnterpriseTab,
        selectedProject,
        setSelectedProject,
        activeSkill,
        setActiveSkill,
        toastMessage,
        triggerToast,
        navigateToEnterpriseTab,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextValue => {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
};
