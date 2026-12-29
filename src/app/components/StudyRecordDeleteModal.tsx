import { StudyRecord } from "@/types/studyRecord";
import { useEffect, useRef } from "react";

type StudyRecordDeleteModalProps = {
    record: StudyRecord;
    onDelete: (id: string) => void;
    onCancel: () => void;
};

export default function StudyRecordDeleteModal(
    { record, onDelete, onCancel }: StudyRecordDeleteModalProps
) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;

        dialog?.showModal();

        return () => {
            dialog?.close();
        };
    }, []);

    return (
        <dialog ref={dialogRef} onCancel={onCancel} className="study-record">
            
            <h3 className="study-record-title">学習記録の削除</h3>
            <p>「{record.title}」を削除してもよろしいですか？</p>

            <p>この操作は取り消せません。</p>

            <div className="study-record-actions">
                <button className="edit-button" type="button" onClick={onCancel}>
                    キャンセル
                </button>

                <button className="delete-button" type="button" onClick={() => onDelete(record.id)}>
                    削除
                </button>
            </div>
        </dialog>
    )
}