const { merge } = require('webpack-merge');
const commonConfig = require('./webpack.common');
const webpack = require('webpack');
const path = require("path");
const { ModuleFederationPlugin } = require("webpack").container;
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
    new ModuleFederationPlugin({
      name: "container",
      remotes: {
        dashboard: `dashboard@${process.env.DASHBOARD_DOMAIN}${process.env.DASHBOARD_PUBLIC_PATH}remoteEntry.js`,
        products: `products@${process.env.PRODUCTS_DOMAIN}${process.env.PRODUCTS_PUBLIC_PATH}remoteEntry.js`,
        users: `users@${process.env.USERS_DOMAIN}${process.env.USERS_PUBLIC_PATH}remoteEntry.js`,
      },
      shared: {
        react: { singleton: true, eager: true, requiredVersion: "^18.2.0" },
        "react-dom": { singleton: true, eager: true, requiredVersion: "^18.2.0" },
        "react-router-dom": { singleton: true, eager: true, requiredVersion: "^6.8.0" },
      },
    }),
    new webpack.DefinePlugin({
      'process.env': JSON.stringify(dotenv.parsed),
    }),
  ],
  output: {
    publicPath: process.env.PUBLIC_PATH,
  },
});
