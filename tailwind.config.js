export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F7F4F0',
        plum: '#403747',
        muted: '#8B78A1',
        mauve: '#8B78A1',
        lavender: '#8B78A1',
        'light-lavender': '#C9B8E8',
        lilac: '#E9E1EF',
        butter: '#E8C978',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
