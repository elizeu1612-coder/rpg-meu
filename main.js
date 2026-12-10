// Janela de PC: 1920x1080, tela cheia, aceleração por GPU. F11 alterna tela cheia, Esc sai dela.
const { app, BrowserWindow, Menu } = require("electron");
const path = require("path");

app.commandLine.appendSwitch("ignore-gpu-blocklist");
app.commandLine.appendSwitch("enable-gpu-rasterization");
app.commandLine.appendSwitch("force_high_performance_gpu");
app.commandLine.appendSwitch("autoplay-policy", "no-user-gesture-required");

function createWindow() {
  const win = new BrowserWindow({
    width: 1920, height: 1080, fullscreen: true, backgroundColor: "#000000",
    autoHideMenuBar: true, title: "Elemental Dungeon Survivors 3D",
    icon: path.join(__dirname, "icon.png"),
    webPreferences: { backgroundThrottling: false, contextIsolation: true }
  });
  Menu.setApplicationMenu(null);
  win.loadFile(path.join(__dirname, "index.html"));
  win.webContents.on("before-input-event", (e, input) => {
    if (input.type !== "keyDown") return;
    if (input.key === "F11") { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); }
    if (input.key === "Escape" && win.isFullScreen()) win.setFullScreen(false);
  });
}

app.whenReady().then(createWindow);
app.on("window-all-closed", () => app.quit());
