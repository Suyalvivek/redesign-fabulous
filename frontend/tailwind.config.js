/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      typography: (theme) => ({
        DEFAULT: {
          css: {
            color: theme('colors.gray.400'),
            fontSize: '1.125rem',
            lineHeight: '1.8',
            maxWidth: 'none',
            h1: {
              color: theme('colors.white'),
              fontWeight: '800',
              letterSpacing: theme('letterSpacing.tight'),
              fontFamily: theme('fontFamily.heading').join(', '),
            },
            h2: {
              color: theme('colors.white'),
              fontWeight: '700',
              letterSpacing: theme('letterSpacing.tight'),
              marginTop: '2em',
              marginBottom: '1em',
              fontFamily: theme('fontFamily.heading').join(', '),
            },
            h3: {
              color: theme('colors.white'),
              fontWeight: '600',
              fontFamily: theme('fontFamily.heading').join(', '),
            },
            strong: {
              color: theme('colors.white'),
              fontWeight: '700',
            },
            a: {
              color: '#FF3366',
              textDecoration: 'none',
              fontWeight: '600',
              '&:hover': {
                color: '#FF6B6B',
                textDecoration: 'underline',
              },
            },
            blockquote: {
              borderLeftColor: '#FF3366',
              color: theme('colors.gray.300'),
              fontStyle: 'italic',
              backgroundColor: 'rgba(255, 51, 102, 0.05)',
              padding: '1.5rem',
              borderRadius: '0 1rem 1rem 0',
            },
            code: {
              color: '#FF3366',
              backgroundColor: 'rgba(255, 51, 102, 0.1)',
              padding: '0.2rem 0.4rem',
              borderRadius: '0.25rem',
              fontWeight: '600',
            },
            'code::before': { content: 'none' },
            'code::after': { content: 'none' },
            li: {
              marginTop: '0.5em',
              marginBottom: '0.5em',
            },
          },
        },
      }),
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
        heading: ['Outfit', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        'brand-red': '#ef4444',
        'brand-purple': '#8b5cf6',
        background: '#0A0A0F',
        primary: {
          DEFAULT: '#FF3366',
          foreground: '#FFFFFF',
        }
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