/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#0B5E55',
          secondary: '#1A936F',
          accent: '#F4B400',
          bg: '#F8FAFC',
          dark: '#0F172A',
          charcoal: '#111827'
        }
      },
      borderRadius: {
        '2xl': '20px',
        '3xl': '24px',
        '4xl': '32px'
      },
      boxShadow: {
        'soft': '0 10px 30px -10px rgba(11, 94, 85, 0.08), 0 4px 6px -2px rgba(0, 0, 0, 0.03)',
        'soft-lg': '0 25px 50px -12px rgba(11, 94, 85, 0.14), 0 8px 12px -4px rgba(0, 0, 0, 0.04)',
        'gold': '0 12px 30px -8px rgba(244, 180, 0, 0.35)'
      }
    },
  },
  plugins: [],
}
