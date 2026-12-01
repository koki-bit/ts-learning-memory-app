import { StudyRecord } from "@/types/studyRecord"

type StudyRecordItemProps = {
    record: StudyRecord;
}

export default function StudyRecordItem(
    { record }: StudyRecordItemProps
) {
    return (
        <li key={record.id}>
            <p>タイトル：{record.title}</p>
            <p>カテゴリ：{record.category}</p>
            {record.minutes >= 0 && (
                <p>学習時間：{record.minutes}分</p>
            )}
            {record.memo !== undefined && (
                <p>メモ：{record.memo}</p>
            )}
        </li>
    )
    
}