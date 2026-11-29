import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Base
        background: '#0b1120',
        surface: '#1e293b',
        card: '#273449',
        border: '#334155',
        foreground: '#f1f5f9',
        muted: '#94a3b8',
        subtle: '#64748b',
        accent: '#818cf8',

        // Override blue scale → premium indigo
        blue: {
          50:  '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',   // was blue-400 → indigo-400
          500: '#6366f1',   // was blue-500 → indigo-500
          600: '#4f46e5',   // was blue-600 → indigo-600
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
        },

        // Override indigo scale slightly warmer
        indigo: {
          400: '#a78bfa',   // violet tint
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
        },

        // Keep green for success indicators but softer
        green: {
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out',
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'fade-in-down': 'fadeInDown 0.8s ease-out forwards',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'gradient': 'gradientMove 8s ease infinite alternate',
        'float': 'float 6s ease-in-out infinite',
        'blob': 'blob 10s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        gradientMove: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '100% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        blob: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '50%': { transform: 'translate(50px, -50px) scale(1.1)' },
        },
      },
    },
  },
  plugins: [],
}

export default config