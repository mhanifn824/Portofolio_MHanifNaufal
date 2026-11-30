/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0F2744',
          dark: '#0A1B30',
          light: '#16375E',
        },
        steel: {
          DEFAULT: '#1D6396',
          light: '#2979B3',
          dark: '#154B73',
        },
        surface: {
          light: '#FFFFFF',
          muted: '#F8FAFC',
          dark: '#0B1120',
          cardDark: '#111827',
        },
        ink: {
          DEFAULT: '#0F172A',
          secondary: '#475569',
          muted: '#64748B',
          dark: '#F1F5F9',
          darkSecondary: '#94A3B8',
        },
        line: {
          light: '#E2E8F0',
          dark: '#1E293B',
        },
        skyExec: {
          DEFAULT: '#38BDF8',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        exec: '0 1px 3px 0 rgba(15, 23, 42, 0.04), 0 4px 16px -2px rgba(15, 39, 68, 0.05)',
        execHover: '0 8px 24px -4px rgba(15, 39, 68, 0.09), 0 2px 6px -1px rgba(15, 23, 42, 0.04)',
      },
    },
  },
  plugins: [],
};
