const {app, BrowserWindow} = require('electron');
const path = require('path');

// 윈도우 창 생성하는 함수
function createWindow() {
    const win = new BrowserWindow({
        width: 1600,
        height: 1200,
        backgroundColor: '#ffffff',
        icon: path.join(__dirname, 'assets/icon.png'),
        webPreferences: {
            preload: path.join(__dirname, 'preload.cjs'),
            contextIsolation: true, // 보안을 위해 격리 활성화
            nodeIntegration: false, // 보안을 위해 Node 통합 비활성화
        },
    });

    // 개발인지 운영인지 환경 세팅
    if (process.env.VITE_DEV_SERVER_URL) {
        win.loadURL(process.env.VITE_DEV_SERVER_URL);
        win.webContents.openDevTools();
    } else {
        win.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
    }
}

// 앱이 준비되면 실행되는 곳
app.whenReady().then(() => {
    createWindow();

    app.on('activate', () => {
        // Mac에서 앱이 닫혀있어도 클릭하면 다시 활성화
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });
});

// 모든 윈도우가 닫히면 앱 종료 - Mac 제외
app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});