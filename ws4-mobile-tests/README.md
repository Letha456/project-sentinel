# WS4 · Mobile automation (URG Mobile App)

Automated tests for the URG Mobile App — Sauce Labs My Demo App (native Android,
`com.saucelabs.mydemoapp.android`) — using WebdriverIO, Appium and the UiAutomator2 driver.

## What you need
- Node 22, Java 17, Android Studio (with an emulator)
- An Android emulator running (`adb devices` shows `emulator-5554  device`)

## Setup
```
npm ci
npm run app:download      # saves the APK to app/ (git-ignored)
```
Install the app on the emulator once:
```
adb install app/mda-2.3.0-27.apk
```

## Run the tests
```
npm run test:android
```
One file:
```
npx wdio run config/wdio.android.conf.ts --spec test/specs/smoke.spec.ts
```

## Cold-start performance
Measures start-up time 10 times with `adb shell am start -W`:
```
npm run perf:coldstart
```
Results print to the console and save to `reports/performance/cold-start.csv`.
Compare the average against **NFR-08** (ask the lead for the target).

## Layout
- `config/` — shared config, plus one per platform (Android, iOS)
- `test/pageobjects/` — page objects; `select()` picks the Android or iOS locator, so the layer is shared
- `test/specs/` — the tests
- `scripts/` — app download and cold-start measurement
- `reports/` — JUnit results, screenshots on failure, Appium log (git-ignored)

## Notes
- iOS config is included so the page objects are cross-platform; it is not run here (needs a Mac).
- The APK and reports are git-ignored; CI downloads the app with `npm run app:download`.
