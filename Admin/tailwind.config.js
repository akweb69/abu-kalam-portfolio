/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        admin: {
          bg: '#0f172a',
          card: '#1e293b',
          border: '#334155',
          primary: '#6366f1',
        },
      },
    },
  },
  plugins: [],
};
