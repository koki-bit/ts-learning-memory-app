"use client";

import { useState } from "react";
import { NewStudyRecord, StudyRecord } from "@/types/studyRecord";
import { sampleRecords } from "@/data/sampleRecords";
import StudyRecordList from "./StudyRecordList";
import { addStudyRecord } from "@/lib/studyRecordOperations";
import StudyRecordForm from "./StudyRecordForm";
// 必要な型・コンポーネント・関数をimportする

export default function StudyRecordApp() {
  const [records, setRecords] =
    useState<StudyRecord[]>(sampleRecords);

  function handleAddRecord(record: NewStudyRecord) {
    const id = crypto.randomUUID();
    const newRecord: StudyRecord = {
        ...record,
        id,
    };
    setRecords((prevRecords) =>
        addStudyRecord(prevRecords, newRecord)
    )
  }

  return (
    <div>
      <StudyRecordForm onAdd={handleAddRecord} />
      <StudyRecordList records={records} />
    </div>
  );
}