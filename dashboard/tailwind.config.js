module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace']
      },
      colors: {
        cream: '#F6F3E7',
        'cream-card': '#FAF8F0',
        forest: '#122217',
        'forest-dark': '#0B150E',
        lime: '#A3E635',
        'lime-hover': '#92E619',
        'lime-neon': '#88DB16',
        border: '#122217',
      },
      boxShadow: {
        'neo': '4px 4px 0px #122217',
        'neo-sm': '2px 2px 0px #122217',
        'neo-lg': '6px 6px 0px #122217',
        'neo-lime': '4px 4px 0px #88DB16',
        'neo-light': '4px 4px 0px rgba(255, 255, 255, 0.2)'
      }
    }
  },
  plugins: []
};
