"use client";

import { useEffect, useState } from "react";
import { NewStudyRecord, StudyRecord } from "@/types/studyRecord";
import { sampleRecords } from "@/data/sampleRecords";
import StudyRecordList from "./StudyRecordList";
import { addStudyRecord, deleteStudyRecord, filterByCategory, getTotalMinutes, saveStudyRecord } from "@/lib/studyRecordOperations";
import StudyRecordForm from "./StudyRecordForm";
import StudyRecordSummary from "./StudyRecordSummary";
import CategoryFilter, { CategoryFilterValue } from "./CategoryFilter";
import StudyRecordEditForm from "./StudyRecordEditForm";
import StudyRecordDeleteModal from "./StudyRecordDeleteModal";
// 必要な型・コンポーネント・関数をimportする

const KEY = "study-records:v1";

function parseRecords(raw: string): StudyRecord[] {
  const data: unknown = JSON.parse(raw);
  if (!Array.isArray(data) || !data.every(item =>
    item !== null && typeof item === "object" &&
    typeof item.id === "string" &&
    typeof item.title === "string" &&
    ["typescript", "react", "nextjs", "sql"].includes(item.category) &&
    Number.isFinite(item.minutes) && item.minutes >= 0 &&
    (
      item.memo === undefined || typeof item.memo === "string")
  )) {
    throw new Error("学習記録の形式が違います");
  }
  return data;
}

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
  };

  type ModalState =
    | { type: "edit"; record: StudyRecord }
    | { type: "delete"; record: StudyRecord }
    | null;

  const [modal, setModal] = useState<ModalState>(null);

  function handleClickEditRecord(record: StudyRecord) {
    setModal({ type: "edit", record });
  };

  function handleSaveRecord(record: StudyRecord) {
    setRecords((prevRecords) =>
      saveStudyRecord(prevRecords, record)
    );
    setModal(null);
  };

  function handleClickDeleteRecord(record: StudyRecord) {
    setModal({ type: "delete", record });
  }

  function handleDeleteRecord(id: string) {
    setRecords((prevRecords) =>
      deleteStudyRecord(prevRecords, id)
    );
    setModal(null);
  };

  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw !== null) {
        // マウント後にブラウザの保存データをstateへ復元するため
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setRecords(parseRecords(raw));
      }
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    if (status !== "ready") return;

    const timer = window.setTimeout(() => {
      console.log("保存対象", records.length, "件");
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [records, status]);

  useEffect(() => {
    if (status !== "ready") return;
    try {
      localStorage.setItem(KEY, JSON.stringify(records));
    } catch {
      // 保存失敗を画面に通知し、以降の保存を停止するため
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStatus("error");
    }
  }, [records,status]);

  if (status === "loading") return <p>読み込み中...</p>;

  return (
    <div className="study-app">
      {status === "error" && (
        <p role="alert">保存先が利用できません。変更後はこの画面だけに残ります。</p>
      )}
      <StudyRecordForm onAdd={handleAddRecord} />
      
      <section aria-labelledby="record-list-heading">
        <h2 id="record-list-heading" className="record-list-title">
          学習記録一覧
        </h2>

        <CategoryFilter
          value={selectedCategory}
          onChange={setSelectedCategory}
        />

        <StudyRecordSummary
          count={visibleRecords.length}
          totalMinutes={totalMinutes}
        />

        {visibleRecords.length === 0 ? (
          <p>このカテゴリの学習記録はありません。</p>
        ) : (
          <StudyRecordList
            records={visibleRecords}
            onEdit={handleClickEditRecord}
            onDelete={handleClickDeleteRecord}
          />
        )}
      </section>

      {modal?.type === "edit" && (
        <StudyRecordEditForm
          key={modal.record.id}
          record={modal.record}
          onSave={handleSaveRecord}
          onCancel={() => setModal(null)}
        />
      )}

      {modal?.type === "delete" && (
        <StudyRecordDeleteModal
          record={modal.record}
          onDelete={handleDeleteRecord}
          onCancel={() => setModal(null)}
        />
      )}
      
    </div>
    
  );
}