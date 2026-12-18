const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('desktopAPI', {
  syncTasks: (tasks) => ipcRenderer.send('tasks:sync', tasks),
  showNotification: (title, body) => ipcRenderer.send('notify:show', { title, body }),
  focusWindow: () => ipcRenderer.send('window:focus'),
  clearFiredKey: (taskId) => ipcRenderer.send('alarm:reset', taskId),
  onAlarmTriggered: (callback) => {
    ipcRenderer.removeAllListeners('alarm:triggered');
    ipcRenderer.on('alarm:triggered', (_event, task) => callback(task));
  }
});
