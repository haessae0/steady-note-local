import {useState} from "react";

// 폴더 및 파일 드래그 앤 드랍 기능 관리
export const useDragAndDrop = (fileSystem, moveItem, setFileSystem) => {
    // 드래그 중인 아이템의 ID 값 저장
    const [draggedItemId, setDraggedItemId] = useState(null);

    // 드래그 중인 아이템이 가리키고 있는 폴더 ID
    const [dragOverFolderId, setDragOverFolderId] = useState(null);

    // 1. 드래그 시작 상태 처리
    const handleDragStart = (e, item, isRenaming) => {
        // 이름 변경 중인 경우 드래그 방지
        if (isRenaming) {
            e.preventDefault();
            return;
        }
        setDragOverFolderId(item.id);
        e.dataTransfer.effectAllowed = "move"; // 드래그 효과 설정
        e.dataTransfer.setData("text/plain", item.id);
    };

    // 2. 드래그 아이템이 다른 폴더 위로 지나갈 때 호출
    const handleDragOver = (e, folderId) => {
        e.preventDefault();
        if (draggedItemId === folderId) return; // 자기 위로 드래그 하는 경우 무시

        e.dataTransfer.dropEffect = "move";

        // UI 표시용 - 현재 위로 이동 중인 폴더 ID 업데이트
        if (folderId !== dragOverFolderId) setDragOverFolderId(folderId);
    };

    // 3. 특정 폴더 위에 Drop 할 경우
    const handleDropOnFolder = async (e, targetFolderId) => {
        e.preventDefault();
        setDragOverFolderId(null);

        if (!draggedItemId) return; // 드래그 중인 아이템 없는 경우 종료

        // 순환 참조 검사
        if (!checkValidMove(fileSystem, draggedItemId, targetFolderId)) {
            window.alert("폴더를 자기 자신이나 하위 폴더로 이동할 수 없습니다.");
            setDraggedItemId(null);
            return;
        }

        // 현재 폴더와 대상 폴더가 다른 경우 이동 처리
        const currentItem = fileSystem.find(f => f.id === draggedItemId);
        if (currentItem && currentItem.parentI !== targetFolderId) {
            await moveItem(draggedItemId, targetFolderId); // 이동 처리

            // UI 업데이트
            const updateFS = fileSystem.map(item => {
                if (item.id === targetFolderId) return {...item, isOpen: true};
                if (item.id === draggedItemId) return {...item, parentId: targetFolderId};
                return item;
            });
            setFileSystem(updatedFS);
        }
        setDraggedItemId(null);
    };
};