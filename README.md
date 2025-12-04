# Internet Speed Test – Appium + WebdriverIO + LambdaTest

This project is an end-to-end mobile automation suite built with **Appium** and **WebdriverIO** to validate internet speed flows inside a sample Android app and its embedded webview. It opens a browser inside the app, navigates to `https://testmy.net/`, runs different types of speed tests, and logs the measured values from the webview to the console.

---

## Purpose

- Automate an **Android native + webview hybrid** flow for internet speed testing.  
- Validate four internet speed scenarios: **Download**, **Upload**, **Combined**, and **Latency**.  
- Demonstrate running the same tests in **2 parallel sessions on LambdaTest**.

---

## Test Case Overview

Each test case starts from the main app screen, launches the embedded browser, opens `https://testmy.net/`, switches to the webview, triggers the test, and prints the measured value in the console.

### Scenarios

1. **Download Speed Test**  
2. **Upload Speed Test**  
3. **Combined Speed Test**  
4. **Latency Test**

All four tests are executed against the same flow and can be run in **parallel** on LambdaTest.

---

## Manual Test Steps (Automated by Script)

These are the exact steps the automation reproduces:

1. In the **bottom navigation bar**, click the **Browser** icon (first icon from the left).  
2. Click the **"Enter web-name"** textbox.  
3. Type `https://testmy.net/`.  
4. Click the **FIND** button.  
5. Collapse the keyboard (if visible).  
6. Click **TEST MY INTERNET**.  
7. Click the **DOWNLOAD** button and wait until the speed is displayed (for example: `101.7 MB/s`).  
8. Capture the speed value and print it to the console.  
9. Repeat steps 7–8 for the remaining buttons:  
   - **UPLOAD**  
   - **COMBINED**  
   - **LATENCY**

There are a total of **4 test cases**: `DOWNLOAD`, `UPLOAD`, `COMBINED`, and `LATENCY`, and they are designed to run with **2 parallels on LambdaTest**.

---

## Requirements

- **Node.js** (LTS, e.g. 18+).  
- **npm**.  
- A **LambdaTest** account with:
  - `LT_USERNAME`  
  - `LT_ACCESS_KEY`  
  - `LT_APP_ID` for the uploaded Android app (or use the sample app id from config).  
- Java + Android tooling if you plan to work with Appium locally (LambdaTest itself supplies devices).  
- Stable internet connection.

---

## Local Setup

1. **Clone the repository**

```
git clone <your-repo-url>
cd example-test
```

2. **Install dependencies**

```
npm install
```

3. **Set environment variables**

On macOS/Linux:

```
export LT_USERNAME=<your-lt-username>
export LT_ACCESS_KEY=<your-lt-access-key>
export LT_APP_ID=<your-uploaded-app-id> # optional if using default
```


On Windows (PowerShell):

```
setx LT_USERNAME "<your-lt-username>"
setx LT_ACCESS_KEY "<your-lt-access-key>"
setx LT_APP_ID "<your-uploaded-app-id>"
```


4. **Verify config files**

- `appium/config/android_single.capabilities.config.js` – single-device execution.  
- `appium/config/android_parallel.capabilities.config.js` – 2 parallel sessions.

---

## How to Run Tests

### Single Android Session

Runs all 4 test cases sequentially on a single real device in LambdaTest.

```
npm run SingleAndroidApp
```


### Parallel Execution (2 Sessions)

Runs the same test suite in **2 parallel sessions** on LambdaTest.

```
npm run parallel
```


Both scripts are configured in `package.json` and use the respective WebdriverIO config files under `appium/config/`.

---

## Implementation Notes

- **Framework**: WebdriverIO + Mocha.  
- **Pattern**: Page Object Model (POM).  
  - `BrowserPage.js`: native app locators and actions (bottom nav browser icon, URL field, FIND button, native context handling).  
  - `WebViewPage.js`: webview context switching, `TEST MY INTERNET`, and all speed/latency locators and actions.  
- **Context management**:  
  - Before each test, the script ensures it is in the native context, clicks **FIND**, then switches to the `WEBVIEW` context to interact with `testmy.net`.  
- **Logging**:  
  - Download, Upload, Combined speeds and Latency values are printed to the console in each respective test.

























