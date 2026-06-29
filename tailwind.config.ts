import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          green: '#1A7A4A',
          'green-light': '#22A05B',
          'green-dark': '#0F5233',
          'green-pale': '#E8F5EE',
          'green-mid': '#C8E6D4',
          yellow: '#F5A623',
          'yellow-pale': '#FEF5E4',
          'yellow-dark': '#B45309',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '1rem' }],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.25rem',
        '4xl': '1.5rem',
      },
      boxShadow: {
        card: '0 1px 4px rgba(0,0,0,.04), 0 4px 20px rgba(0,0,0,.05)',
        'card-md': '0 4px 12px rgba(0,0,0,.08), 0 12px 40px rgba(0,0,0,.06)',
        'green-glow': '0 4px 20px rgba(26,122,74,.25)',
        'green-glow-lg': '0 8px 32px rgba(26,122,74,.35)',
        'yellow-glow': '0 4px 24px rgba(245,166,35,.35)',
      },
      animation: {
        'pulse-dot': 'pulse-dot 2s ease-in-out infinite',
        'fade-up': 'fade-up 0.45s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 0.3s ease both',
        'dot-blink': 'dot-blink 1s ease-in-out infinite',
      },
      keyframes: {
        'pulse-dot': {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to: { opacity: '1', transform: 'none' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'dot-blink': {
          '0%, 100%': { opacity: '0.2', transform: 'scale(0.6)' },
          '50%': { opacity: '1', transform: 'scale(1.2)' },
        },
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(150deg, #081912 0%, #0D2B1A 45%, #0F3320 100%)',
        'dark-green': 'linear-gradient(135deg, #0D2B1A, #1A4A2E)',
        'savings-gradient': 'linear-gradient(135deg, #0D2B1A, #1A4A2E)',
        'sys-rec': 'linear-gradient(160deg, #091A0F 0%, #0D2B1A 50%, #122615 100%)',
      },
    },
  },
  plugins: [],
}

export default config
