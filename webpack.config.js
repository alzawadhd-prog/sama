const path = require('path');
const MiniCss = require('mini-css-extract-plugin');
module.exports = {
  entry: { app: ['./src/assets/js/app.js', './src/assets/styles/app.scss'] },
  output: { path: path.resolve(__dirname, 'public'), filename: '[name].js', clean: true },
  module: { rules: [{ test: /\.s?css$/, use: [MiniCss.loader, 'css-loader', 'postcss-loader', 'sass-loader'] }] },
  plugins: [new MiniCss({ filename: '[name].css' })],
};
