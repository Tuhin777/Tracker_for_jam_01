/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Light Mode - Soft Pastel Lavender
        light: {
          bg: '#F8F6FF',
          surface: '#FFFFFF',
          primary: '#C4B5FD',
          secondary: '#A78BFA',
          accent: '#8B5CF6',
          text: '#1F2937',
          'text-secondary': '#6B7280',
          border: '#E9D5FF',
        },
        // Dark Mode - Deep Midnight Neon
        dark: {
          bg: '#0F0A1F',
          surface: '#1A1332',
          primary: '#7C3AED',
          secondary: '#A78BFA',
          accent: '#C084FC',
          text: '#F9FAFB',
          'text-secondary': '#D1D5DB',
          border: '#4C1D95',
        },
      },
      backgroundImage: {
        'gradient-light': 'linear-gradient(135deg, #C4B5FD 0%, #A78BFA 100%)',
        'gradient-dark': 'linear-gradient(135deg, #7C3AED 0%, #C084FC 100%)',
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'glass-light': '0 8px 32px 0 rgba(196, 181, 253, 0.2)',
        'glass-dark': '0 8px 32px 0 rgba(124, 58, 237, 0.3)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'bounce-slow': 'bounce 3s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
