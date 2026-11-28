/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        pampa: {
          green: '#04400F',
          red: '#C62828',
          yellow: '#E8B923',
          light: '#F5F5F5',
          muted: '#666666',
        },
      },
      fontFamily: {
        sans: ['Montserrat', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif'],
      },
      maxWidth: {
        store: '1440px',
      },
      letterSpacing: {
        brand: '0.18em',
      },
    },
  },
  plugins: [],
}
