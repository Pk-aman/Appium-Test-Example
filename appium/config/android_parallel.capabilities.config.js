exports.config = {
    user: process.env.LT_USERNAME,
    key: process.env.LT_ACCESS_KEY,
    
    updateJob: false,
    specs: ["../tests/internetSpeedTest.spec.js"],  // Moved to root level
    exclude: [],
  
    capabilities: [
      {
        "lt:options": {
          // LambdaTest-specific capabilities
          build: "Test internet speed",
          name: "Thread 1 - Internet speed Parallel Test",
          isRealMobile: true,
          devicelog: true,
          visual: true,
          platformName: "Android",
          deviceName: ".*",
          app: process.env.LT_APP_ID,
        }
      },
      {
        "lt:options": {
          // LambdaTest-specific capabilities
          build: "Test internet speed",
          name: "Thread 2 - Internet speed Parallel Test",
          isRealMobile: true,
          devicelog: true,
          visual: true,
          platformName: "Android",
          deviceName: ".*",
          app: process.env.LT_APP_ID,
        }
      },
    ],
  
    logLevel: "info",
    coloredLogs: true,
    screenshotPath: "./errorShots/",
    baseUrl: "https://mobile-hub.lambdatest.com",
    waitforTimeout: 10000,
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
  