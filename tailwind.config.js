/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#EEF8F5', 100: '#D5EEE7', 200: '#ABDDCF', 300: '#77C4B0', 400: '#3FA48C',
          500: '#1E8A72', 600: '#0E6B5C', 700: '#0C574B', 800: '#0B463D', 900: '#093A33', 950: '#05241F',
        },
        accent: { 400: '#F6BE5E', 500: '#F2A93B', 600: '#D98E1F' },
        sand: { 50: '#FBF9F5', 100: '#F7F4EE', 200: '#EDE7DB', 300: '#DED5C4' },
        ink: { 400: '#6B7A7F', 600: '#3B4A4F', 900: '#0F1F24' },
      },
      boxShadow: {
        card: '0 1px 2px rgba(15,31,36,.04), 0 4px 16px rgba(15,31,36,.04)',
        lift: '0 10px 30px -10px rgba(11,70,61,.35)',
      },
      keyframes: {
        pulseRing: { '0%,100%': { boxShadow: '0 0 0 0 rgba(242,169,59,.55)' }, '50%': { boxShadow: '0 0 0 22px rgba(242,169,59,0)' } },
        flash: { '0%,100%': { opacity: '1' }, '50%': { opacity: '.35' } },
        rise: { from: { opacity: '0', transform: 'translateY(8px)' }, to: { opacity: '1', transform: 'none' } },
      },
      animation: {
        pulseRing: 'pulseRing 1.4s ease-in-out infinite',
        flash: 'flash .6s ease-in-out 4',
        rise: 'rise .35s ease-out both',
      },
    },
  },
  plugins: [],
}
