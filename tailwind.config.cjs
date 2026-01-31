/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        asphalt: '#0f172a',
        sun: '#ffb347',
        brake: '#ff5b5b',
        lane: '#f7f3ea',
        sky: '#d9f2ff',
        steel: '#1f2937',
      },
      fontFamily: {
        display: ['Archivo Black', 'sans-serif'],
        body: ['Manrope', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 30px rgba(255, 179, 71, 0.25)',
        neon: '0 10px 40px rgba(15, 23, 42, 0.25)',
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(circle at 20% 10%, rgba(255,179,71,0.35), transparent 45%), radial-gradient(circle at 80% 0%, rgba(255,91,91,0.25), transparent 45%), linear-gradient(120deg, #f7f3ea 0%, #d9f2ff 50%, #ffffff 100%)',
        'road-stripe': 'repeating-linear-gradient(90deg, rgba(15,23,42,0.15) 0 10px, transparent 10px 30px)',
      },
    },
  },
  plugins: [],
};
