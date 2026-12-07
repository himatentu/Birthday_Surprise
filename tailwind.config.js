/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html"],
  theme: {
    extend: {
      colors: {
        pastelPink: '#ffd1dc',
        pastelCream: '#fdfd96',
        deepRose: '#ff6b6b',
        gold: '#ffd700',
      },
      fontFamily: {
        header: ['Pacifico', 'cursive'],
        body: ['Nunito', 'sans-serif'],
      },
    },
  },
  plugins: [],
}