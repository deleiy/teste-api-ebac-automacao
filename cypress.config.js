const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: "xqcjyf",

  e2e: {
    setupNodeEvents(on, config) {
      return config;
    },

    baseUrl: "https://serverest.dev",
  },
});