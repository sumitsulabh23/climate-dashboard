/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'storm-blue': {
          50: '#e6f0ff',
          100: '#b3d9ff',
          200: '#80c2ff',
          300: '#4dabff',
          400: '#1a94ff',
          500: '#0077e6',
          600: '#005fb3',
          700: '#004780',
          800: '#002f4d',
          900: '#00171a',
        },
        'dark-bg': '#0a0f1c',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(0, 119, 230, 0.5)',
        'glow-sm': '0 0 10px rgba(0, 119, 230, 0.3)',
      },
    },
  },
  plugins: [],
}

