/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#10162F',
          dark: '#0a0d1f',
          light: '#1a2040',
        },
        secondary: {
          DEFAULT: '#FFFFFF',
          dark: '#f5f5f5',
        },
        accent: {
          DEFAULT: '#1B9C85',
          dark: '#158f77',
          light: '#22b599',
        },
        premium: {
          DEFAULT: '#D4AF37',
          dark: '#b8962f',
          light: '#e0c04f',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Open Sans', 'sans-serif'],
        heading: ['Montserrat', 'sans-serif'],
      },
      borderRadius: {
        'bossiz': '16px',
      },
      transitionDuration: {
        'bossiz': '300ms',
      },
      boxShadow: {
        'bossiz': '0 4px 6px rgba(0, 0, 0, 0.1)',
        'bossiz-lg': '0 10px 15px rgba(0, 0, 0, 0.1)',
      },
    },
  },
  plugins: [],
}
