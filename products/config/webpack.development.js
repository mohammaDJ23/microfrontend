const { merge } = require('webpack-merge');
const commonConfig = require('./webpack.common');
const webpack = require('webpack');
const path = require("path");
const dotenv = require('dotenv').config({
  path: path.resolve(__dirname, '../.env.development'),
});

module.exports = merge(commonConfig, {
  mode: 'development',
  devServer: {
    port: process.env.PORT,
    historyApiFallback: true,
  },
  plugins: [
    new webpack.DefinePlugin({
      'process.env': JSON.stringify(dotenv.parsed),
    }),
  ],
  output: {
    publicPath: process.env.DOMAIN + process.env.PUBLIC_PATH,
  },
});
