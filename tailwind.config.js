/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        figtree: ['Figtree', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        base: 'var(--color-bg)',
        primary: 'var(--color-primary)',
        dark: 'var(--color-dark)',
        neon: 'var(--color-neon)',
        orange: 'var(--color-orange)',
      },
      transitionTimingFunction: {
        premium: 'cubic-bezier(0.25, 1, 0.5, 1)',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(218, 255, 2, 0.2), 0 20px 45px rgba(104, 91, 199, 0.2)',
      },
    },
  },
  plugins: [],
}

