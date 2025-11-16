/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        beige: {
          light: '#FFF8E7',
          DEFAULT: '#F5F5DC',
          dark: '#E1DAC0',
        },
        gold: {
          DEFAULT: '#BAA06A',
          light: '#C5B07D',
        },
        brown: {
          DEFAULT: '#554C3B',
          light: '#A09B8C',
        },
        error: '#B34620',
      },
    },
  },
  plugins: [],
};
