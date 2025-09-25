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
      boxShadow: {
        'card': '0 4px 16px hsla(220, 10%, 10%, 0.1)',
      },
      borderRadius: {
        'app-lg': '16px',
        'app-md': '10px',
        'app-sm': '6px',
      },
    },
  },
  plugins: [],
}