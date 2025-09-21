const { app, BrowserWindow, ipcMain, globalShortcut } = require("electron");
const { exec } = require("child_process");

(() => {
  const createWindow = () => {
    const win = new BrowserWindow({
      width: 700,
      height: 500,
      fullscreen: true,
      webPreferences: {
        nodeIntegration: true,
        contextIsolation: true,
      },
    });

    win.loadFile("index.html");

    win.webContents.on("context-menu", (e) => {
      e.preventDefault();
    });

    win.webContents.on("before-input-event", (event, input) => {
      if (input.key === "Alt") {
        event.preventDefault();
      }

      if (input.control || input.alt || input.meta) {
        if (input.alt && input.key === "F4") {
          event.preventDefault();
          createRiceShowerWindow();
          return;
        }
      }
    });

    return win;
  };

  const createRiceShowerWindow = () => {
    const riceWin = new BrowserWindow({
      width: 800,
      height: 600,
      fullscreen: false,
      alwaysOnTop: true,
      webPreferences: {
        nodeIntegration: true,
        contextIsolation: false,
      },
    });

    const riceShowerHTML = `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
    </head>
    <body>
        <div class="container">
            <div class="tenor-gif-embed" data-postid="10643718067804200180" data-share-method="host" data-aspect-ratio="1.01633" data-width="100%">
                <a href="https://tenor.com/view/rice-shower-gif-10643718067804200180">Rice Shower Meme</a>
                from <a href="https://tenor.com/search/rice+shower-memes">Rice Shower Memes</a>
            </div>
            <script type="text/javascript" async src="https://tenor.com/embed.js"></script>
        </div>
    </body>
    </html>
    `;

    riceWin.loadURL(
      `data:text/html;charset=utf-8,${encodeURIComponent(riceShowerHTML)}`
    );

    riceWin.on("close", (e) => {
      e.preventDefault();
      console.log("Rice Shower window cannot be closed!");
    });

    return riceWin;
  };

  const registerGlobalShortcuts = () => {
    globalShortcut.register("Alt+Tab", () => {
      console.log("Alt+Tab blocked");
      return false;
    });

    globalShortcut.register("CommandOrControl+Escape", () => {
      console.log("Windows key blocked");
      return false;
    });

    globalShortcut.register("Ctrl+Alt+Delete", () => {
      console.log("Ctrl+Alt+Del blocked");
      return false;
    });

    globalShortcut.register("Ctrl+Shift+Escape", () => {
      console.log("Task Manager blocked");
      return false;
    });

    globalShortcut.register("F12", () => {
      console.log("F12 blocked");
      return false;
    });

    // globalShortcut.register("Ctrl+Shift+I", () => {
    //   console.log("Dev Tools blocked");
    //   return false;
    // });
  };

  ipcMain.handle("shutdown-windows", () => {
    exec("shutdown /s /t 0", (error) => {
      if (error) {
        console.error("Shutdown error:", error);
        console.log("Closing application instead");
        app.quit();
      }
    });
  });

  ipcMain.handle("close-app", () => {
    app.quit();
  });

  app.on("ready", () => {
    createWindow();
    registerGlobalShortcuts();
  });

  app.on("will-quit", () => {
    globalShortcut.unregisterAll();
  });
})();
