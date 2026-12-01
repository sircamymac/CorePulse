const { app, BrowserWindow, shell } = require('electron');
const path = require('path');
function createWindow() {
  const win = new BrowserWindow({
    width: 480, height: 860, minWidth: 360, minHeight: 640,
    backgroundColor: '#07090c', autoHideMenuBar: true,
    webPreferences: { nodeIntegration: false, contextIsolation: true, sandbox: true, backgroundThrottling: false }
  });
  // open only the Ask Google and Ask Claude links, in the user's own browser
  win.webContents.setWindowOpenHandler(({ url }) => {
    const ok = ['https://www.google.com/search?', 'https://claude.ai/new?'].some(p => url.startsWith(p));
    if (ok) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.loadFile(path.join(__dirname, '..', 'www', 'index.html'));
}
app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
