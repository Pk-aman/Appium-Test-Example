class BrowserPage {
  // Locators
  get browserIcon() {
    return $(
      '//android.widget.FrameLayout[@content-desc="Browser"]//android.widget.ImageView[@resource-id="com.example.QAapp:id/icon"]'
    );
  }

  get websiteField() {
    return $("id:com.example.QAapp:id/websiteName");
  }

  get findButton() {
    return $("id:com.example.QAapp:id/findButton");
  }

  // Actions
  async clickBrowserIcon() {
    await this.browserIcon.click();
    console.log("✅ Browser clicked");
  }

  async enterWebsiteURL(url) {
    await this.websiteField.setValue(url);
    console.log(`✅ URL entered: ${url}`);
  }

  async clickFindButton() {
    await this.findButton.click();
    console.log("✅ FIND clicked");
  }

  async openWebsite(url) {
    await this.clickBrowserIcon();
    await this.enterWebsiteURL(url);
  }

  async switchToNativeContext() {
    const currentContext = await browser.getContext();
    if (currentContext !== 'NATIVE_APP') {
      const contexts = await browser.getContexts();
      console.log("Available contexts:", contexts);
      const nativeContext = contexts.find(context => 
        context.includes('NATIVE_APP')
      );
      await browser.switchContext(nativeContext);
      console.log(`✅ Switched to native context: ${nativeContext}`);
    }
  }
}

module.exports = new BrowserPage();
