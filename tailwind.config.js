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
          DEFAULT: '#C0392B',
          50: '#FDF2F1',
          100: '#FADBD8',
          200: '#F5B7B1',
          300: '#EC7063',
          400: '#E74C3C',
          500: '#C0392B',
          600: '#A93226',
          700: '#922B21',
          800: '#7B241C',
          900: '#641E16',
        },
        brand: {
          red: '#C0392B',
          darkRed: '#922B21',
          lightBg: '#FDF8F7',
        }
      },
    },
  },
  plugins: [],
}
