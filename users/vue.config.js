const { defineConfig } = require('@vue/cli-service');

const configs = {
  development: require('./config/vue.config.development'),
  production: require('./config/vue.config.production'),
};

const configName = process.env.VUE_CLI_CONFIG;
const selectedConfig = configs[configName];

module.exports = defineConfig(selectedConfig);
