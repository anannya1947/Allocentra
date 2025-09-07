/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#1f66ff',
          dark: '#114ad8',
          light: '#eaf1ff'
        }
      },
      boxShadow: {
        soft: '0 8px 24px rgba(16,24,40,0.08)'
      },
      borderRadius: {
        '2xl': '1rem'
      }
    },
  },
  plugins: [],
}
