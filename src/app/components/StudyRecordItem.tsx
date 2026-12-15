import { StudyRecord } from "@/types/studyRecord"

type StudyRecordItemProps = {
    record: StudyRecord;
}

export default function StudyRecordItem(
    { record }: StudyRecordItemProps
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
        </li>
    );
    
}