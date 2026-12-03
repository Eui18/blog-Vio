import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Superficies base cálidas y editoriales
        cream: {
          50: '#FDFBF8',
          100: '#F8F4EE',
          200: '#EFE8DD',
          300: '#E2D7C7',
        },
        // Lavanda y morado suave
        lavender: {
          50: '#F6F3FC',
          100: '#ECE6F8',
          200: '#D9CEF2',
          300: '#BFAEE6',
          400: '#9E87D4',
          500: '#7D63BC',
          700: '#4F3B82',
          900: '#271D42',
        },
        // Rosa pastel y rosa empolvado
        sakura: {
          50: '#FDF4F7',
          100: '#FAE6EE',
          200: '#F3CDD9',
          300: '#E5AEC1',
          400: '#D189A3',
          600: '#A65674',
        },
        // Verde salvia y verde bosque (contrastes principales)
        sage: {
          50: '#F2F6F3',
          100: '#E2ECE5',
          200: '#C4D8CA',
          300: '#9EBEA8',
          400: '#769F83',
          500: '#548063',
        },
        forest: {
          700: '#2E4C3B',
          800: '#223A2C',
          900: '#17281E',
          950: '#0F1B14',
        },
        // Azul suave complementario
        skysoft: {
          50: '#F1F6FB',
          100: '#E1ECF7',
          200: '#C3DAEF',
          400: '#7FA9D6',
          600: '#4674A6',
        },
      },
      fontFamily: {
        sans: ['var(--font-plus-jakarta)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-fraunces)', 'Georgia', 'serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
      },
      boxShadow: {
        editorial: '0 8px 28px -6px rgba(34, 58, 44, 0.08), 0 2px 8px -2px rgba(125, 99, 188, 0.06)',
        'editorial-hover':
          '0 16px 36px -8px rgba(34, 58, 44, 0.14), 0 4px 14px -3px rgba(125, 99, 188, 0.12)',
        pixel: '4px 4px 0px rgba(46, 76, 59, 0.22)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      keyframes: {
        sway: {
          '0%, 100%': { transform: 'rotate(-2.5deg)' },
          '50%': { transform: 'rotate(2.5deg)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-7px)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.35', transform: 'scale(0.92)' },
          '50%': { opacity: '1', transform: 'scale(1.12)' },
        },
      },
      animation: {
        sway: 'sway 6s ease-in-out infinite',
        'float-slow': 'floatSlow 5.5s ease-in-out infinite',
        twinkle: 'twinkle 3.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;