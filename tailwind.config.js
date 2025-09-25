/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'app-bg': 'hsl(220 100% 98%)',
        'app-text': 'hsl(220 10% 20%)',
        'app-accent': 'hsl(130 70% 50%)',
        'app-primary': 'hsl(220 100% 50%)',
        'app-surface': 'hsl(0 0% 100%)',
      },
      spacing: {
        'app-sm': '8px',
        'app-md': '12px',
        'app-lg': '24px',
      },
      borderRadius: {
        'app-sm': '6px',
        'app-md': '10px',
        'app-lg': '16px',
      },
      boxShadow: {
        'app-card': '0 4px 16px hsla(220, 10%, 10%, 0.1)',
      },
      transitionTimingFunction: {
        'app': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      transitionDuration: {
        'app-fast': '100ms',
        'app-base': '200ms',
      },
    },
  },
  plugins: [],
}