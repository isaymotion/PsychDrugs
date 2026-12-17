# Publishing PsychDrugs to the App Store and Google Play

The web app in this repo is the whole app. Capacitor wraps it for iOS and Android, so one code base serves GitHub Pages, iPhone/iPad and Android.

## Release rule

Only drugs with `status: "reviewed"` ship. `npm run build:release` copies only those into the native apps and refuses to build if any shipped entry lacks a review date or a source URL, or still mentions a textbook. Unreviewed entries (`seed`, `draft`) stay in the web development build with a banner.

## One-time setup on the Mac

1. Install Node.js 24 LTS or newer (Capacitor 9 needs it), Xcode, and Android Studio.
2. Clone the repo, then in its folder:
   ```
   npm install
   npm run build
   npx cap add ios
   npx cap add android
   npx @capacitor/assets generate --assetPath build/assets --iconBackgroundColor "#1C536E" --splashBackgroundColor "#1C536E"
   ```
   The last line makes every icon and splash size from `build/assets/`.
3. Commit the new `ios/` and `android/` folders.

## iOS (App Store Connect)

1. `npm run sync:release`, then `npm run ios` (opens Xcode).
2. Signing & Capabilities: your team; bundle ID `io.github.isaymotion.psychdrugs`. Add **Push Notifications** only if asked; local reminders do not need it.
3. Set Version (e.g. 1.0.0) and Build (1, 2, 3…).
4. Product → Archive → Distribute App → App Store Connect. Test it in TestFlight first.
5. In App Store Connect: new app, primary category **Education** (secondary: Medical), age rating questionnaire, privacy policy URL `https://isaymotion.github.io/PsychDrugs/privacy.html`, App Privacy: **Data Not Collected**.
6. Review notes: say it is a study and review reference for health professionals, not a prescribing tool, that every entry lists its FDA-label sources and review date, and that it works fully offline.

## Android (Play Console)

1. `npm run sync:release`, then `npm run android` (opens Android Studio).
2. Build → Generate Signed App Bundle (.aab). Keep the upload key safe; losing it blocks updates.
3. Play Console: create the app, then **Closed testing** with 15–20 testers. A personal account created after Nov 13, 2023 needs at least 12 testers opted in for 14 days in a row before it can apply for production.
4. Store listing, Data safety (**no data collected or shared**), content rating, target audience (adults), Health apps declaration (reference/education).

## Paid / Pro unlock (later)

Sign the Paid Apps Agreement (tax and bank) in App Store Connect, enroll in the App Store Small Business Program, and set up a Google payments profile. Add in-app purchases with a Capacitor purchases plugin (for example RevenueCat) once the free and Pro split is decided.

## Every update

Bump `version` in `package.json`, `APP_META.version` in `data/app-meta.js`, `VERSION` in `sw.js`, add a What's new entry, run `make_offline_list.py`, then `npm run sync:release` and archive/build again with a higher build number.
