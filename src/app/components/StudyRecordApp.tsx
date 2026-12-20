"use client";

import { useState } from "react";
import { NewStudyRecord, StudyRecord } from "@/types/studyRecord";
import { sampleRecords } from "@/data/sampleRecords";
import StudyRecordList from "./StudyRecordList";
import { addStudyRecord, filterByCategory, getTotalMinutes } from "@/lib/studyRecordOperations";
import StudyRecordForm from "./StudyRecordForm";
import StudyRecordSummary from "./StudyRecordSummary";
import CategoryFilter, { CategoryFilterValue } from "./CategoryFilter";
// 必要な型・コンポーネント・関数をimportする

export default function StudyRecordApp() {
  const [records, setRecords] =
    useState<StudyRecord[]>(sampleRecords);

  const [selectedCategory, setSelectedCategory] =
  useState<CategoryFilterValue>("all");

  const visibleRecords =
    selectedCategory === "all"
      ? records
      : filterByCategory(records, selectedCategory);
  const totalMinutes = getTotalMinutes(visibleRecords);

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
        <CategoryFilter value={selectedCategory} onChange={setSelectedCategory} />
        <StudyRecordSummary count={visibleRecords.length} totalMinutes={totalMinutes} />
        {visibleRecords.length === 0 ? (
          <p>このカテゴリの学習記録はありません。</p>
        ) : (
          <StudyRecordList records={visibleRecords} />
        )}
      </section>
      
    </div>
    
  );
}