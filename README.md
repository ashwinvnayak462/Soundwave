# Soundwave

A lightweight, Spotify-inspired music player for your own audio files. The app stores imported tracks and playlists in this browser on this device.
https://ashwinvnayak462.github.io/Soundwave/

## Use it

1. Put these files on a static web host that serves the site over HTTPS.
2. Open the site on your phone and add it to your Home Screen (Safari: **Share → Add to Home Screen**; Chrome: **Install app** or **Add to Home screen**).
3. Open Soundwave and choose **Add your music** to import audio files. Create playlists and use the heart buttons to save favorites.
4. After the first online visit, the app shell is cached for offline use. Imported songs are stored locally and can play offline.

The browser may ask permission to use device storage. Clearing the browser's site data also clears this library. Audio format support depends on the phone's browser.

## Android APK

**[Download Soundwave-debug.apk](https://github.com/ashwinvnayak462/Soundwave/releases/download/v1.0.0/Soundwave-debug.apk)**

The repository includes a Capacitor Android wrapper.

```powershell
npm ci
npm run android:debug
```

The generated debug APK is written to `android/app/build/outputs/apk/debug/app-debug.apk`.

GitHub Actions also builds `Soundwave-debug.apk` after pushes to `main`; download it from the workflow run's **Artifacts** section.

