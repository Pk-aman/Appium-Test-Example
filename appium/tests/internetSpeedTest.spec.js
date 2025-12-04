const BrowserPage = require("../pages/BrowserPage.js");
const WebViewPage = require("../pages/WebViewPage.js");

describe("Test Internet Speed", () => {

  before(async () => {
    await BrowserPage.openWebsite("https://testmy.net/");
  });

  beforeEach(async () => {
    await BrowserPage.switchToNativeContext();
    await BrowserPage.clickFindButton();
    await WebViewPage.switchToWebView();
    await WebViewPage.clickTestButton();
  });

  it("Test Download Speed", async () => {
    const speed = await WebViewPage.testDownloadSpeed();
    console.log("Download Speed:", speed);
  });

  it("Test Upload Speed", async () => {
    const speed = await WebViewPage.testUploadSpeed();
    console.log("Upload Speed:", speed);
  });

  it("Test Combined Speed", async () => {
    const speeds = await WebViewPage.testCombinedSpeed();
    console.log(`Combined Speed:\n Download Speed: ${speeds[0]} Upload Speed: ${speeds[1]}`)
  });

  it("Test Latency Speed", async () => {
    const latency = await WebViewPage.testLatencySpeed();
    console.log(`Latency Speed: ${latency} ms`);
  });

});
