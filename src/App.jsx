import React from 'react';
import './App.css';
import {Sidebar} from './components/Sidebar';

function App() {
    return (
        <div className="flex h-screen overflow-hidden bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100">
            <div
                className="flex h-screen w-full overflow-hidden"
                style={{
                    fontFamily: '"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, Roboto, "Helvetica Neue", "Segoe UI", "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", sans-serif'
                }}
            >
                <style>{`@import url("https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css");`}</style>

                <Sidebar isOpen={true}/>
            </div>
        </div>
    );
}

export default App;