/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        legal: '0 20px 80px rgba(168, 85, 247, 0.25)',
        gold: '0 20px 80px rgba(251, 191, 36, 0.18)'
      },
      animation: {
        scan: 'scan 4s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite'
      },
      keyframes: {
        scan: {
          '0%,100%': { transform: 'translateY(-40%)', opacity: '0.1' },
          '50%': { transform: 'translateY(220%)', opacity: '0.45' }
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' }
        }
      }
    },
  },
  plugins: [],
};
