/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        pitch: '#0d6b40',
        charcoal: '#050b14',
        accent: '#38bdf8',
      },
    },
  },
  plugins: [],
};
