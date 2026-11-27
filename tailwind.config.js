module.exports = {
  content: ['src/views/**/*.twig', 'src/assets/js/**/*.js'],
  theme: { extend: {
    colors: { sama: { ink:'#1f1f1f', red:'#d7262f', soft:'#f6f2f0', line:'#ececec', white:'#ffffff' } },
    fontFamily: { body: ['"Tajawal"', 'sans-serif'] },
  } },
  plugins: [require('@salla.sa/twilight-tailwind-theme')],
};
