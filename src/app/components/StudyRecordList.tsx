import { StudyRecord } from "@/types/studyRecord";
import StudyRecordItem from "./StudyRecordItem";

type StudyRecordListProps = {
  records: StudyRecord[];
  onEdit: (record: StudyRecord) => void;
  onDelete: (record: StudyRecord) => void;
};

export default function StudyRecordList(
    { records, onEdit, onDelete }: StudyRecordListProps
) {
    return (
        <ul className="study-record-list">
            {records.map((record) => (
                <StudyRecordItem 
                    key={record.id}
                    record={record}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            ))}
        </ul>
    )
    
}