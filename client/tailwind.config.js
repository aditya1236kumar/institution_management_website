/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          primary: 'var(--brand-primary, #1E40AF)',
          'primary-hover': 'var(--brand-primary-hover, #1D4ED8)',
          'primary-light': 'var(--brand-primary-light, #EFF6FF)',
          secondary: 'var(--brand-secondary, #0D9488)',
          accent: 'var(--brand-accent, #F59E0B)',
        },
      },
    },
  },
  plugins: [],
}

