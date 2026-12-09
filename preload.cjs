const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('jarvis', {
  ask: (message) => ipcRenderer.invoke('jarvis:ask', message)
});
