/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { ink:'#2D2522', cream:'#FBF8F3', blush:'#F4E8E2', wine:'#7A3E43', gold:'#C9A66B' },
      fontFamily: { sans:['Manrope','sans-serif'], serif:['Cormorant Garamond','serif'] },
      boxShadow: { soft:'0 20px 50px rgba(45,37,34,.10)' }
    }
  },
  plugins: []
}
