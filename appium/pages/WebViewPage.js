class WebViewPage {
  // Locators
  get testButton() {
    return $('#testBtnMn');
  }

  get downloadButton() {
    return $('//a[contains(text(), "Download")][@role="button"]');
  }

  get uploadButton() {
    return $('//a[contains(text(), "Upload")][@role="button"]');
  }

  get combinedButton() {
    return $('//a[contains(text(), "Combined")][@role="button"]');
  }

  get latencyButton() {
    return $('//a[contains(text(), "Latency")][@role="button"]');
  }

  get downloadSpeed() {
    return $('//h2[contains(@title, "MB/s")]');
  }

  get uploadSpeed() {
    return $('.color23');
  }

  get combinedSpeeds() {
    return $$("#home h3[title*='MB/s']");
  }

  get latencyResult() {
    return $('#averageALL');
  }

  // Actions
  async switchToWebView() {
    await browser.pause(3000);

    const contexts = await browser.getContexts();
    console.log("Available contexts:", contexts);

    const webviewContext = contexts.find(context => 
      context.includes('WEBVIEW')
    );
    
    if (!webviewContext) {
      console.log("❌ No webview context found");
      throw new Error("No webview context available");
    }

    await browser.switchContext(webviewContext);
    console.log(`✅ Switched to webview: ${webviewContext}`);
  }

  async clickTestButton() {
    await this.testButton.click();
    console.log("✅ Test button clicked");
  }

  async testDownloadSpeed() {
    await this.downloadButton.click();
    console.log("✅ Download button clicked");

    await this.downloadSpeed.waitForDisplayed({ timeout: 300000 });
    const speedText = await this.downloadSpeed.getText();
    return speedText;
  }

  async testUploadSpeed() {
    await this.uploadButton.click();
    console.log("✅ Upload button clicked");

    await this.uploadSpeed.waitForDisplayed({ timeout: 300000 });
    const speedText = await this.uploadSpeed.getText();
    return speedText;
  }

  async testCombinedSpeed() {
    await this.combinedButton.click();
    console.log("✅ Combined button clicked");

    await browser.pause(20000);

    const speeds = await this.combinedSpeeds;

    if (speeds.length > 0) {
      await speeds[0].waitForDisplayed({ timeout: 300000 });
      
      const speedResults = [];
      for (const speed of speeds) {
        const speedText = await speed.getText();
        speedResults.push(speedText);
      }
      return speedResults;
    } else {
      console.log("No speed elements found");
      return [];
    }
  }

  async testLatencySpeed() {
    await this.latencyButton.click();
    console.log("✅ Latency button clicked");

    await browser.pause(5000);

    await this.latencyResult.waitForDisplayed({ timeout: 300000 });
    const latencyText = await this.latencyResult.getText();
    return latencyText;
  }
}

module.exports = new WebViewPage();
