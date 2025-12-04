exports.config = {
  user: process.env.LT_USERNAME,
  key: process.env.LT_ACCESS_KEY,

  updateJob: false,
  specs: ["../tests/internetSpeedTest.spec.js"],  // Fixed path
  exclude: [],

  // Remove commonCapabilities - move everything to lt:options
  capabilities: [
    {
      "lt:options": {
        // LambdaTest-specific capabilities go here
        build: "Test internet speed",
        devicelog: true,
        visual: true,
        deviceName: ".*",
        name: "Test internet speed",
        isRealMobile: true,
        app: process.env.LT_APP_ID,
        platformName: "Android",
        enableCustomTranslation: true,
      }
    },
  ],

  logLevel: "info",
  coloredLogs: true,
  screenshotPath: "./errorShots/",
  baseUrl: "https://mobile-hub.lambdatest.com",
  waitforTimeout: 20000,
  connectionRetryTimeout: 90000,
  connectionRetryCount: 3,
  path: "/wd/hub",
  hostname: process.env.LT_GRID_URL || "mobile-hub.lambdatest.com",
  port: 80,

  framework: "mocha",
  mochaOpts: {
    ui: "bdd",
    timeout: 50000,
  },
};
