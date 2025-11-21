const {contextBridge} = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
    // 앞으로 기능상 필요한 부분을 선언하는 곳
});