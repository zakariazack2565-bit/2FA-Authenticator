const { app, BrowserWindow, session } = require("electron");
const path = require("node:path");

function createWindow() {
  const win = new BrowserWindow({
    width: 1180,
    height: 820,
    minWidth: 760,
    minHeight: 620,
    backgroundColor: "#090b10",
    title: "2FA Live Code",
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true
    }
  });

  if (app.isPackaged) {
    win.loadFile(path.join(__dirname, "../dist/index.html"));
  } else {
    win.loadURL("http://127.0.0.1:5173");
  }

  win.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
  win.webContents.on("will-navigate", (event, url) => {
    const allowed = app.isPackaged
      ? url.startsWith("file://")
      : url.startsWith("http://127.0.0.1:5173");
    if (!allowed) event.preventDefault();
  });
}

app.whenReady().then(() => {
  // QR camera scanning is the only privileged device capability exposed.
  session.defaultSession.setPermissionRequestHandler((_webContents, permission, callback, details) => {
    const allowed = permission === "media" && Array.isArray(details.mediaTypes) && details.mediaTypes.includes("video");
    callback(allowed);
  });
  session.defaultSession.setPermissionCheckHandler((_webContents, permission, _origin, details) => {
    return permission === "media" && Array.isArray(details.mediaTypes) && details.mediaTypes.includes("video");
  });
  session.defaultSession.webRequest.onBeforeRequest((details, callback) => {
    const allowedLocal = details.url.startsWith("file://") ||
      details.url.startsWith("data:") ||
      details.url.startsWith("blob:");
    const allowedDev = !app.isPackaged && details.url.startsWith("http://127.0.0.1:5173");
    callback({ cancel: !(allowedLocal || allowedDev) });
  });
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
