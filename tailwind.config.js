// tailwind.config.js
const defaultTheme = require('tailwindcss/defaultTheme')
const colors = require('tailwindcss/colors')

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: colors.emerald,
        accent: {
          red: '#DC2626',
          orange: '#F97316',
        },
        neutral: {
          'light': '#F9FAFB',
          'dark': '#0F172A',
        }
      }
    }
  },
  plugins: [],
};
