"use client";

import { sampleRecords } from "@/data/sampleRecords";
import { StudyRecord } from "@/types/studyRecord";
import { useState } from "react";
import StudyRecordList from "./StudyRecordList";
import { addStudyRecord, getTotalMinutes } from "@/lib/studyRecordOperations";

// 必要な型・関数・データをimportする

export default function StudyRecordApp() {

  const [records, setRecords] = useState<StudyRecord[]>(sampleRecords)

  const count = records.length;

  const total = getTotalMinutes(records);

  function handleAddRecord() {
    const newRecord: StudyRecord = {
        id: crypto.randomUUID(),
        title: "useStateの学習",
        category: "react",
        minutes: 30
    };

    setRecords(prevRecords =>
        addStudyRecord(prevRecords, newRecord)
    );
  }

  function handleReset() {
    setRecords(sampleRecords);
  }

  return (
    <div>
      <h1>学習記録アプリ</h1>

      {records.length > 0 ? (
        <StudyRecordList records={records}/>
      ) : (
        <p>該当する学習記録がありません</p>
      )}

      <button onClick={handleAddRecord}>
        サンプル記録を追加
      </button>

      <br />

      <button onClick={handleReset}>
        リセット
      </button>

      <p>記録数：{count}</p>
      <p>合計時間：{total}</p>


    </div>
  );
}