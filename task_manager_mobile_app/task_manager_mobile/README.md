# Task Manager (Offline Mobile App)

Your original **Date & Week Day Views** Task Manager upgraded into a **100% offline, one-install Android app** using **Capacitor** and **@capacitor/local-notifications**.

- **Zero Cloud / Zero Database**: Everything is stored locally on your phone (`localStorage`), just like the built-in Calculator, Alarm, or Sticky Notes apps.
- **Works When Closed or Locked**: When you enable a reminder on a task, it schedules a native Android OS alarm (`allowWhileIdle: true` + `isExactNotification: true`) so your phone rings/notifies on time even if the app is swiped away or the screen is off.

---

## How to Build & Install the APK on Your Phone

### Prerequisites
1. **Node.js** (v18 or newer)
2. **Android Studio** (with Android SDK installed)

### Step-by-Step Build
1. Extract this ZIP folder and open a terminal inside it:
   ```bash
   cd task_manager_mobile
   npm install
   ```
2. Add the Android native project:
   ```bash
   npx cap add android
   ```
3. Open `android/app/src/main/AndroidManifest.xml` and paste the 4 `<uses-permission>` lines from `android-manifest-permissions.xml` right inside `<manifest ...>` (above `<application>`):
   ```xml
   <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />
   <uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM" />
   <uses-permission android:name="android.permission.USE_EXACT_ALARM" />
   <uses-permission android:name="android.permission.WAKE_LOCK" />
   ```
4. Sync the web code into Android and open Android Studio:
   ```bash
   npx cap sync android
   npx cap open android
   ```
5. In Android Studio:
   - Connect your Android phone via USB (with **USB Debugging** enabled) and click **Run ▶** to install directly, **OR**
   - Go to **Build → Build Bundle(s) / APK(s) → Build APK(s)**, copy the generated `app-debug.apk` to your phone, and tap it to install.

### First Launch on Phone
- Allow **Notifications** when prompted (Android 13+).
- If your phone asks for **Alarms & reminders** permission, allow it so reminders fire at the exact minute even in Doze/battery-saver mode.
