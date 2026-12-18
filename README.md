# Offline Task Manager (Desktop & Android)

A 100% offline-first **Date & Week Day Task Manager** with local on-device storage (no cloud, no database) and exact reminder alarms for both **Windows/macOS/Linux (Electron)** and **Android (Capacitor)**.

## Features
- **100% Local Storage:** Tasks live in `localStorage` and custom audio clips live in `IndexedDB`.
- **Day, Week & All Views:** Built-in calendar date picker, 7-day weekly grid, quick-timer chips (`+10m`, `+30m`, `+1h`, `+3h`), priorities, live search, and status filters.
- **Offline Alarms:** Repeating alarm sound with **Complete**, **Snooze 5m**, and **Dismiss** modal plus a built-in **Test Alarm** button.
- **Custom Alarm Audio:** Choose between **Sci-Fi HUD Alert**, **Classic Chime**, or upload your own **MP3/WAV/OGG** clip saved locally in `IndexedDB`.
- **Light / Dark Theme & JSON Backup:** Export and import tasks anytime as local JSON.

## Download Android APK
Download the latest **`app-debug.apk`** from the [**Releases**](../../releases) tab and tap it on your Android phone to install. Allow **Notifications** and **Alarms & reminders** on first launch.

## Run Locally

### Laptop App (Electron)
```bash
cd laptop
npm install
npm start