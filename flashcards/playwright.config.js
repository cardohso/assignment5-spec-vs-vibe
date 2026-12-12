const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: 'tests',
  projects: [
    { name: 'mobile', use: { viewport: { width: 375, height: 667 } } },
    { name: 'desktop', use: { viewport: { width: 1280, height: 800 } } },
  ],
});
