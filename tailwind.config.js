/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    container: { center: true, padding: '1rem' },
    extend: {
      fontFamily: {
        sans: ['Nunito', 'ui-sans-serif', 'system-ui', 'PingFang TC', 'Noto Sans TC', 'Hiragino Sans', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#FAF6F1',
          100: '#F3ECE3',
          200: '#E9DFD2',
          300: '#DCCDB9',
          400: '#CBB79D',
          500: '#B89F7A', // 奶茶
          600: '#A38566', // 主要按鈕底色（對比佳）
          700: '#8A6F55',
        },
        ink: '#0f172a',
      },
      boxShadow: { soft: '0 10px 30px rgba(0,0,0,0.06)', lift: '0 20px 50px rgba(16,24,40,0.08)' },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-6px)' } },
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        fadeUp: { '0%': { opacity: 0, transform: 'translateY(10px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
      },
      animation: { float: 'float 6s ease-in-out infinite', marquee: 'marquee 20s linear infinite', fadeUp: 'fadeUp .6s ease forwards' },
    },
  },
  plugins: [],
}