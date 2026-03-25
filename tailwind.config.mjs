/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          bg:       '#080808',
          surface:  '#111111',
          elevated: '#1a1a1a',
          border:   'rgba(255,255,255,0.08)',
          accent:   '#f97316',
          'accent-hover': '#ea6c00',
        },
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'sans-serif'],
        body:    ['"Inter"', 'sans-serif'],
      },
      boxShadow: {
        'glow-orange': '0 0 40px rgba(249,115,22,0.18)',
        'glow-orange-sm': '0 0 20px rgba(249,115,22,0.12)',
      },
    },
  },
  plugins: [],
};
