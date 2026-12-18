# Task Manager — Laptop / Desktop App (Electron)

Offline-first Task Manager for **Windows, macOS, and Linux** built on the exact same UI as the mobile app, with **100% local storage** and **background system-tray alarms**.

- **Zero Cloud / Zero Database**: Tasks stay on your laptop in local storage, with built-in **Export / Import JSON** backup.
- **Alarms Fire When Window Is Closed**: Clicking the window close (`×`) button minimizes the app to the **system tray** so reminders still trigger native OS notifications on time. Use **Quit Completely** from the tray icon to exit fully.

## Run Locally on Your Laptop
Requires **Node.js** (v18 or newer).

```bash
cd task_manager_laptop
npm install
npm start
```

## Build an Installable App (.exe / .dmg / .AppImage)
```bash
npm run dist
```
The installer and portable app will be created inside the `dist/` folder:
- **Windows**: `Task Manager Setup.exe` & portable `.exe`
- **macOS**: `Task Manager.dmg`
- **Linux**: `Task Manager.AppImage`
