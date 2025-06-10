/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}"
  ],
  theme: {
    extend: {
      colors: {
        primary: '#00B4D8',   // Azzurro vivo
        secondary: '#0077B6', // Blu profondo
        accent: '#CAF0F8',    // Azzurro chiaro per sfondi o bordi
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'], // Font moderno
      },
      animation: {
        fadeInUp: 'fadeInUp 0.8s ease-out forwards',
        slideIn: 'slideIn 0.8s ease-out forwards',
        zoomIn: 'zoomIn 0.6s ease-out forwards',
        bounceIn: 'bounceIn 0.8s ease-out forwards',
        backgroundMove: 'backgroundMove 10s ease infinite',
        pulseSlow: 'pulse 12s ease-in-out infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        zoomIn: {
          '0%': { opacity: '0', transform: 'scale(0.8)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        bounceIn: {
          '0%, 20%, 40%, 60%, 80%, 100%': {
            animationTimingFunction: 'cubic-bezier(0.215, 0.610, 0.355, 1.000)',
          },
          '0%': {
            opacity: '0',
            transform: 'scale3d(0.3, 0.3, 0.3)'
          },
          '20%': {
            transform: 'scale3d(1.1, 1.1, 1.1)'
          },
          '40%': {
            transform: 'scale3d(0.9, 0.9, 0.9)'
          },
          '60%': {
            opacity: '1',
            transform: 'scale3d(1.03, 1.03, 1.03)'
          },
          '80%': {
            transform: 'scale3d(0.97, 0.97, 0.97)'
          },
          '100%': {
            opacity: '1',
            transform: 'scale3d(1, 1, 1)'
          }
        },
        backgroundMove: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        }
      },
    },
  },
  plugins: [],
};
