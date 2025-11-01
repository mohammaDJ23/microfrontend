const { defineConfig } = require('@vue/cli-service');
const { ModuleFederationPlugin } = require('webpack').container;
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = defineConfig({
  transpileDependencies: true,
  configureWebpack: {
    output: {
      filename: '[name].[contenthash].js',
    },
    plugins: [
      new ModuleFederationPlugin({
        name: 'users',
        filename: 'remoteEntry.js',
        exposes: {
          './App': './src/main.js',
        },
        shared: {
          vue: {
            singleton: true,
            eager: true,
            requiredVersion: '^3.2.45'
          },
        },
      }),
      new HtmlWebpackPlugin({
        template: "./public/index.html",
      }),
    ],
    optimization: {
      splitChunks: false,
    },
  },
});
