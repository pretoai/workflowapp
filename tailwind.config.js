/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FF9DC6',
          dark: '#FF80B7',
          light: '#FFBAD9',
        },
        navy: {
          DEFAULT: '#1B2B65',
          dark: '#151F45',
          light: '#2A407A',
        },
        text: {
          primary: '#333333',
          secondary: '#666666',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Roboto', 'sans-serif'],
        devanagari: ['Mukta', 'sans-serif'],
      },
      fontSize: {
        'heading-xl': ['2.5rem', { lineHeight: '1.2', fontWeight: '700' }],
        'heading-lg': ['2rem', { lineHeight: '1.3', fontWeight: '600' }],
        'heading-md': ['1.5rem', { lineHeight: '1.4', fontWeight: '600' }],
      }
    },
  },
  plugins: [],
  // Important to prevent conflicts with Ant Design
  corePlugins: {
    preflight: false,
  },
} 