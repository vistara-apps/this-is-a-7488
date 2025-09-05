/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'app-bg': 'hsl(220, 15%, 95%)',
        'app-accent': 'hsl(130, 60%, 45%)',
        'app-primary': 'hsl(210, 80%, 50%)',
        'app-surface': 'hsl(220, 15%, 100%)',
      },
      spacing: {
        'app-sm': '8px',
        'app-md': '12px',
        'app-lg': '20px',
      },
      borderRadius: {
        'app-sm': '6px',
        'app-md': '10px',
        'app-lg': '16px',
      },
      boxShadow: {
        'app-card': '0 8px 24px hsla(210, 50%, 10%, 0.12)',
      },
      animation: {
        'pulse-record': 'pulse 2s cubic-bezier(0.22,1,0.36,1) infinite',
      }
    },
  },
  plugins: [],
}