# CorePulse
HIIT and core workout timer for Android and Windows.

## Build on GitHub
1. Create a new repository.
2. Unzip, then put the CONTENTS of the `corepulse` folder in the repository root on the `main` branch.
   The hidden `.github` folder must be included. GitHub Desktop or git is the most reliable way:

       git init -b main
       git add .
       git commit -m "CorePulse"
       git remote add origin YOUR_REPO_URL
       git push -u origin main

3. Open **Actions**, then **Build apps** (use **Run workflow** if it has not started).
4. When a job succeeds, download its file under **Artifacts** and unzip it.
   - Android: `app-debug.apk`. Allow installs from your file app when Android asks.
   - Windows: Setup (installer) and Portable `.exe` files.

## Publish a downloadable release
The **Publish release** workflow builds both apps and attaches them to a GitHub Release (Releases page, right-hand side of the repository). Start it by pushing a version tag:

    git tag v1.0.0
    git push origin v1.0.0

Use a new tag (v1.0.1, v1.1.0...) for each release.

## Notes
- The APK is a debug build for testing, not for the Play Store. A store release needs your own signing key and an app bundle.
- Each GitHub build may use a different debug key, so you may need to uninstall before updating. This erases saved workouts.
- The EXE files are unsigned, so Windows may show a SmartScreen warning.
- App icons are in `android-res/` and `build/icon.ico`; logo files are in `branding/`. Fonts load online, with fallbacks offline.
- Edit the app in `www/index.html`.
- After a successful build, run `npm install` locally and commit `package-lock.json` to keep versions repeatable.

## Local use
`npm install`, then `npm start` (desktop preview) or `npm run build:win` (on Windows).
