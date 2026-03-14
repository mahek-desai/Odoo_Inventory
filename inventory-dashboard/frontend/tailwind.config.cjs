module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#7c3aed', // purple
        accent: '#fb923c', // orange
        cyan: '#06b6d4',
        glass: 'rgba(255,255,255,0.06)'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui']
      },
      boxShadow: {
        'neon-lg': '0 0 25px rgba(80,120,255,0.12)'
      }
    }
  },
  plugins: []
};
