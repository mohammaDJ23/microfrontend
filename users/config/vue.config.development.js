const { merge } = require('webpack-merge');
const commonConfig = require('./vue.config.common');

module.exports = merge(commonConfig, {
  configureWebpack: {
    mode: 'development',
  },
  publicPath: process.env.DOMAIN + process.env.PUBLIC_PATH,
  devServer: {
    port: process.env.PORT,
    historyApiFallback: true,
  },
});
