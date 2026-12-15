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
    <div className="study-app">
      <StudyRecordForm onAdd={handleAddRecord} />
      <section aria-labelledby="record-list-heading">
        <h2 id="record-list-heading" className="record-list-title">
            学習記録一覧
        </h2>
        <StudyRecordList records={records}/>
      </section>
      <StudyRecordList records={records} />
    </div>
  );
}