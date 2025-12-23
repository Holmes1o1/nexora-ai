// tailwind.config.js
module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}'
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0b0f1a',
        card: '#0f1724',
        accentBuy: '#21c55d',
        accentSell: '#ef4444'
      }
    }
  },
  plugins: []
};
