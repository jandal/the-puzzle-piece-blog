/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#13ec80',
        'background-light': '#f6f8f7',
        'background-dark': '#102219',
        'text-light': '#0d1b14',
        'text-dark': '#e8f3ee',
        'muted-light': '#4c9a73',
        'muted-dark': '#8fcba7',
        'border-light': '#e0e6e3',
        'border-dark': '#2a3c33',
        'placeholder-light': '#6b8277',
        'placeholder-dark': '#8a9f94',
      },
      fontFamily: {
        display: ['Plus Jakarta Sans', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '0.25rem',
        lg: '0.5rem',
        xl: '0.75rem',
        full: '9999px',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}
