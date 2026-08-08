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
        antigravity: {
          bg: '#FAFAF8',
          card: '#FFFFFF',
          surface: '#F4F4F0',
          border: '#EBEBE6',
          borderHover: '#D0D0C8',
          heading: '#1A1A1A',
          body: '#5F5F5F',
          muted: '#8E8E8E',
          red: '#FF4B4B',
          orange: '#FF8C00',
          yellow: '#FFC700',
          blue: '#4F46E5',
          purple: '#8B5CF6',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['JetBrains Mono', 'Menlo', 'monospace'],
      },
      boxShadow: {
        'antigravity-card': '0 4px 20px rgba(0, 0, 0, 0.05), 0 1px 3px rgba(0, 0, 0, 0.02)',
        'antigravity-hover': '0 16px 36px rgba(0, 0, 0, 0.08), 0 4px 12px rgba(0, 0, 0, 0.04)',
        'antigravity-pill': '0 4px 12px rgba(0, 0, 0, 0.06)',
        'antigravity-glow': '0 0 25px rgba(0, 0, 0, 0.08)',
      },
      borderRadius: {
        '3xl': '1.5rem',
        '4xl': '2rem',
        '5xl': '2.5rem',
      }
    },
  },
  plugins: [],
}
