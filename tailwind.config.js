/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        pitch: '#0c5c36',
        'pitch-dark': '#083623',
        accent: '#1ea7ff',
        night: '#061321',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(255,255,255,0.2), 0 12px 30px rgba(0,0,0,0.25)',
      },
    },
  },
  plugins: [],
};
