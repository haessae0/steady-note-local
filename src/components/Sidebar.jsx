import React from 'react';
import {FolderOpen, FolderPlus, Plus, Settings} from "lucide-react";

export const Sidebar = ({isOpen}) => {
    return (
        <aside
            className={`${isOpen ? 'w-64' : 'w-0'} bg-gray-50 dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transition-all duration-300 flex flex-col flex-shrink-0 overflow-hidden`}
        >
            <div
                className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between shrink-0 h-14">
                <span className="font-bold text-gray-600 dark:text-gray-300 flex items-center gap-2 text-sm">
                    <FolderOpen size={18}/> 내 문서함
                </span>
                <div className="flex items-center gap-1">
                    <button
                        className="p-1.5 hover:bg-gray-200 dark:hover:bg-gray-700 rounded text-gray-500 dark:text-gray-400 transition-colors"
                        title="새 폴더"
                    >
                        <FolderPlus size={18}/>
                    </button>
                    <button
                        className="p-1.5 hover:bg-gray-200 dark:hover:bg-gray-700 rounded text-gray-500 dark:text-gray-400 transition-colors"
                        title="새 노트"
                    >
                        <Plus size={18}/>
                    </button>
                </div>
            </div>
            <div>
                asddas
            </div>
            <div className="border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 shrink-0">
                <button
                    className="w-full p-3 text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors flex items-center gap-2"
                >
                    <Settings size={16}/>
                    <span>설정</span>
                </button>
                <div className="px-3 pb-3 text-xs text-gray-400 dark:text-gray-500">
                    총 개의 항목
                </div>
            </div>
        </aside>
    )
};