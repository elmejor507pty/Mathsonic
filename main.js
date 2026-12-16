const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const fs = require('fs');
const { autoUpdater } = require('electron-updater');

app.disableHardwareAcceleration();

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true
    },
    title: 'MathSonic'
  });

  win.loadFile('index.html');
  win.setMenuBarVisibility(false);

  win.webContents.on('fatal-error', (event) => {
    event.preventDefault();
  });

  // Mensajes de actualización
  win.webContents.on('did-finish-load', () => {
    // Se comprueba al iniciar la app (ver app.whenReady)
  });
}

app.whenReady().then(() => {
  createWindow();

  // Verificar actualizaciones al iniciar (descarga en segundo plano si existe una nueva versión)
  if (app.isPackaged) {
    autoUpdater.checkForUpdatesAndNotify().catch((err) => {
      console.log('Error al buscar actualizaciones:', err);
    });
  }

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// Eventos del auto-updater
autoUpdater.on('update-available', (info) => {
  console.log('Actualización disponible:', info.version);
});

autoUpdater.on('update-not-available', () => {
  console.log('No hay actualizaciones disponibles');
});

autoUpdater.on('error', (err) => {
  console.log('Error al buscar actualizaciones:', err);
});

autoUpdater.on('download-progress', (progressObj) => {
  console.log('Descargando:', Math.round(progressObj.percent));
});

autoUpdater.on('update-downloaded', (info) => {
  console.log('Actualización descargada', info);
  // Preguntar al usuario si quiere instalar
  const win = BrowserWindow.getAllWindows()[0];
  win.webContents.once('did-finish-load', () => {
    win.webContents.send('update-downloaded', info);
  });
});

ipcMain.handle('show-save-dialog', async () => {
  const win = BrowserWindow.getFocusedWindow();
  const result = await dialog.showSaveDialog(win, {
    defaultPath: 'mathsonic.wav',
    filters: [
      { name: 'WAV Audio', extensions: ['wav'] }
    ]
  });
  return result;
});

ipcMain.on('save-file', async (event, { name, data }) => {
  const result = await dialog.showSaveDialog(BrowserWindow.fromWebContents(event.sender), {
    defaultPath: name || 'mathsonic.wav',
    filters: [
      { name: 'WAV Audio', extensions: ['wav'] },
      { name: 'JSON Project', extensions: ['json'] }
    ]
  });

  if (!result.canceled && result.filePath) {
    try {
      if (data instanceof Blob) {
        const buffer = await data.arrayBuffer();
        fs.writeFileSync(result.filePath, Buffer.from(buffer));
      } else {
        fs.writeFileSync(result.filePath, data);
      }
      event.sender.send('save-complete', { success: true, path: result.filePath });
    } catch (err) {
      event.sender.send('save-complete', { success: false, error: err.message });
    }
  } else {
    event.sender.send('save-complete', { success: false, canceled: true });
  }
});

ipcMain.handle('quit-and-install', async () => {
  autoUpdater.quitAndInstall();
});