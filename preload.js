const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  saveFile: (name, blob) => ipcRenderer.send('save-file', { name, data: blob }),
  onSaveComplete: (callback) => ipcRenderer.on('save-complete', (_event, result) => callback(result)),
  onUpdateDownloaded: (callback) => ipcRenderer.on('update-downloaded', (_event, info) => callback(info)),
  quitAndInstall: () => ipcRenderer.invoke('quit-and-install')
});