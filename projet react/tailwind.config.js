/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#1a3a2a', light: '#2d6a4f' },
        accent:  { DEFAULT: '#d4a853', light: '#f0c87a' },
        cream:   { DEFAULT: '#faf8f3', dark: '#f2ede0' },
      },
      fontFamily: {
        sans:  ['DM Sans', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}
