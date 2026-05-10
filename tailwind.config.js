/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        luxury: {
          gold: '#C9A961',
          darkGold: '#A68B4A',
          cream: '#FAF8F3',
          charcoal: '#1A3A3A',
          lightGray: '#F5F3EE',
          purple: '#2C5F5F',
          darkPurple: '#1A3A3A',
          roseGold: '#C9A961',
          lightPurple: '#E8E5DC',
          teal: '#2C5F5F',
          darkTeal: '#1A3A3A',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
