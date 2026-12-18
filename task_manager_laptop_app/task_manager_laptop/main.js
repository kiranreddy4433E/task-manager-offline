const { app, BrowserWindow, Tray, Menu, Notification, ipcMain, nativeImage } = require('electron');
const path = require('path');

let mainWindow = null;
let tray = null;
let isQuitting = false;
let syncedTasks = [];
const firedKeys = new Set();

// Built-in 16x16 blue PNG icon so Tray works without external icon files
const TRAY_ICON_DATA_URL =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAACQkWg2AAAAKklEQVR42mNkYPjPgB8wMDQ0MDD8J1IDIz49mDQwMjDg04NJAxEaaAEA9xYEQe7jH9YAAAAASUVORK5CYII=';

function parseTaskDateTime(dateStr, timeStr) {
  if (!dateStr || !timeStr) return null;
  const [y, m, d] = String(dateStr).split('-').map(Number);
  const [hh, mm] = String(timeStr).split(':').map(Number);
  if (!y || !m || !d || Number.isNaN(hh) || Number.isNaN(mm)) return null;
  return new Date(y, m - 1, d, hh, mm, 0, 0);
}

function showMainWindow(bringToFront) {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  if (mainWindow.isMinimized()) mainWindow.restore();
  mainWindow.show();
  mainWindow.focus();
  if (bringToFront) {
    // Briefly set alwaysOnTop so Windows brings the alarm modal above other apps
    mainWindow.setAlwaysOnTop(true);
    setTimeout(() => {
      if (mainWindow && !mainWindow.isDestroyed()) {
        mainWindow.setAlwaysOnTop(false);
      }
    }, 1500);
  }
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1120,
    height: 760,
    minWidth: 420,
    minHeight: 560,
    title: 'Task Manager',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      backgroundThrottling: false // Keep alarm audio & timers active even when hidden in tray
    }
  });

  mainWindow.loadFile(path.join(__dirname, 'www', 'index.html'));

  // Closing the window hides it to the system tray so alarms still fire on time
  mainWindow.on('close', (event) => {
    if (!isQuitting) {
      event.preventDefault();
      mainWindow.hide();
    }
  });
}

function createTray() {
  const icon = nativeImage.createFromDataURL(TRAY_ICON_DATA_URL);
  tray = new Tray(icon);
  tray.setToolTip('Task Manager — Offline Alarms Active');

  const menu = Menu.buildFromTemplate([
    { label: 'Open Task Manager', click: () => showMainWindow(false) },
    { type: 'separator' },
    {
      label: 'Quit Completely',
      click: () => {
        isQuitting = true;
        app.quit();
      }
    }
  ]);
  tray.setContextMenu(menu);
  tray.on('double-click', () => showMainWindow(false));
}

function checkBackgroundAlarms() {
  const nowMs = Date.now();
  const MAX_CATCHUP_MS = 10 * 60 * 1000; // Catch up alarms up to 10 min late if PC slept/lagged

  for (const task of syncedTasks) {
    if (
      !task ||
      task.completed ||
      !task.reminderEnabled ||
      !task.time ||
      task.alarmFired
    ) {
      continue;
    }

    const due = parseTaskDateTime(task.date, task.time);
    if (!due) continue;

    const diffMs = nowMs - due.getTime();
    const key = `${task.id}@${task.date}T${task.time}`;

    // Fire when due time is reached (and within catch-up window so old tasks don't spam on launch)
    if (diffMs >= 0 && diffMs <= MAX_CATCHUP_MS && !firedKeys.has(key)) {
      firedKeys.add(key);

      // 1. Show native OS notification
      if (Notification.isSupported()) {
        try {
          const notif = new Notification({
            title: 'Task Reminder',
            body: `${task.text} (${task.time})`,
            silent: false,
            urgency: 'critical'
          });
          notif.on('click', () => showMainWindow(true));
          notif.show();
        } catch (_) {}
      }

      // 2. Pop the app window up and trigger the Snooze / Complete / Dismiss modal + repeating chime
      showMainWindow(true);
      if (mainWindow && !mainWindow.isDestroyed()) {
        mainWindow.webContents.send('alarm:triggered', task);
      }
    }
  }
}

ipcMain.on('tasks:sync', (_event, tasks) => {
  if (Array.isArray(tasks)) {
    syncedTasks = tasks;
  }
});

ipcMain.on('alarm:reset', (_event, taskId) => {
  const prefix = `${taskId}@`;
  for (const k of Array.from(firedKeys)) {
    if (k.startsWith(prefix)) firedKeys.delete(k);
  }
});

ipcMain.on('window:focus', () => showMainWindow(true));

ipcMain.on('notify:show', (_event, payload) => {
  if (Notification.isSupported() && payload) {
    try {
      const notif = new Notification({
        title: String(payload.title || 'Task Reminder'),
        body: String(payload.body || ''),
        silent: false
      });
      notif.on('click', () => showMainWindow(true));
      notif.show();
    } catch (_) {}
  }
});

// Single-instance lock so launching again focuses existing window
const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', () => showMainWindow(false));

  app.whenReady().then(() => {
    if (process.platform === 'win32') {
      app.setAppUserModelId('com.chandrakiran.taskmanager.desktop');
    }
    createWindow();
    createTray();
    setInterval(checkBackgroundAlarms, 2000);
  });
}

app.on('before-quit', () => {
  isQuitting = true;
});
