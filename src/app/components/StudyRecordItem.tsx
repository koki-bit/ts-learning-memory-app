import { StudyRecord } from "@/types/studyRecord"

type StudyRecordItemProps = {
    record: StudyRecord;
    onEdit: (record: StudyRecord) => void;
    onDelete: (record: StudyRecord) => void;
}

export default function StudyRecordItem(
    { record, onEdit, onDelete }: StudyRecordItemProps
) {
    return (
        <li className="study-record">
            <h3 className="study-record-title">{record.title}</h3>

            <p>カテゴリ：{record.category}</p>

            {record.minutes >= 0 && (
            <p>学習時間：{record.minutes}分</p>
            )}

            {record.memo && (
            <p className="study-record-memo">メモ：{record.memo}</p>
            )}

            <div className="study-record-actions">
                <button className="edit-button" type="button" onClick={() => onEdit(record)}>
                    編集
                </button>

                <button className="delete-button" type="button" onClick={() => onDelete(record)}>
                    削除
                </button>
            </div>
        </li>
    );
    
}
