/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        dark: {
          900: '#080B14',
          800: '#0D1117',
          700: '#161B27',
          600: '#1E2535',
          500: '#252E40',
        },
        brand: {
          400: '#7C6DFA',
          500: '#6C5CE7',
          600: '#5A4BD1',
        },
        accent: {
          green: '#00D4AA',
          red:   '#FF4B6E',
          blue:  '#00A8FF',
          gold:  '#FFD166',
        }
      },
      animation: {
        'pulse-slow': 'pulse 2.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer':    'shimmer 1.8s linear infinite',
        'float':      'float 6s ease-in-out infinite',
        'glow':       'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition:  '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
        glow: {
          '0%':   { boxShadow: '0 0 5px rgba(124,109,250,0.3)' },
          '100%': { boxShadow: '0 0 20px rgba(124,109,250,0.7), 0 0 40px rgba(124,109,250,0.3)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
