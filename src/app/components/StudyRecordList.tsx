import { StudyRecord } from "@/types/studyRecord";
import StudyRecordItem from "./StudyRecordItem";

type StudyRecordListProps = {
  records: StudyRecord[];
};

export default function StudyRecordList(
    { records }: StudyRecordListProps
) {
    return (
        <ul className="study-record-list">
            {records.map((record) => (
                <StudyRecordItem 
                    key={record.id}
                    record={record}
                />
            ))}
        </ul>
    )
    
}