/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        heading: ['Manrope', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        'brand-red': '#ef4444',
        'brand-purple': '#8b5cf6',
        background: '#0A0A0F',
      },
      animation: {
        'light-scan': 'light-scan 5s linear infinite',
        'spin-slow': 'spin 20s linear infinite',
        'spin-reverse-slow': 'spin-reverse 15s linear infinite',
      },
      keyframes: {
        'light-scan': {
          '0%': { backgroundPosition: '-100% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'spin-reverse': {
          'from': { transform: 'rotate(360deg)' },
          'to': { transform: 'rotate(0deg)' },
        }
      },
      backgroundImage: {
        'gradient-text-shine': 'linear-gradient(115deg, #9ca3af 0%, #ffffff 50%, #9ca3af 100%)',
      },
    },
  },
  plugins: [],
};