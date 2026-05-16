import { defineConfig } from "cypress";
import createBundler from "@bahmutov/cypress-esbuild-preprocessor";
import { addCucumberPreprocessorPlugin } from "@badeball/cypress-cucumber-preprocessor";
import { createEsbuildPlugin } from "@badeball/cypress-cucumber-preprocessor/esbuild";

export default defineConfig({
  e2e: {
    baseUrl: "https://practicesoftwaretesting.com",
    // هيقرأ ملفات الـ feature مباشرة من فولدر e2e الرئيسي
    specPattern: "cypress/e2e/**/*.feature", 
    // مسار ملف الـ support file الأساسي والمباشر
    supportFile: "cypress/support/e2e.js",
    async setupNodeEvents(on, config) {
      const bundler = createBundler({
        plugins: [createEsbuildPlugin(config)],
      });

      on("file:preprocessor", bundler);
      await addCucumberPreprocessorPlugin(on, config);

      return config;
    },
  },
});