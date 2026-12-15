"use client";

import { Category } from "@/types/category";
import { NewStudyRecord } from "@/types/studyRecord";
import { useState } from "react";
import type { SubmitEvent } from "react";

function isCategory(value: string): value is Category {
    return (
        value === "typescript" ||
        value === "react" ||
        value === "nextjs" ||
        value === "sql"
    );
}

type StudyRecordFormProps = {
  onAdd: (record: NewStudyRecord) => void;
};

export default function StudyRecordForm({
  onAdd
}: StudyRecordFormProps) {

  const [title, setTitle] = useState<string>("");
  const [category, setCategory] = useState<Category>("react");
  const [minutes, setMinutes] = useState<string>("");
  const [memo, setMemo] = useState<string | undefined>("");

  const [error, setError] = useState<string>("");

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (title.trim() === "") {
        setError("タイトルを入力してください");
        return;
    }

    if (minutes.trim() === "") {
        setError("学習時間を入力してください");
        return;
    }

    const numericMinutes = Number(minutes);

    if (
        !Number.isFinite(numericMinutes) ||
        numericMinutes < 0
    ) {
        setError("学習時間は0以上の数値を入力してください");
        return;
    }

    const newStudyRecord:NewStudyRecord = {
        title: title.trim(),
        category,
        minutes: numericMinutes,
        memo
    };

    onAdd(newStudyRecord);

    setTitle("");
    setCategory("react");
    setMinutes("");
    setMemo("");
    setError("");
  }

  return (
    <form className="study-form" onSubmit={handleSubmit} noValidate>
      <h2 className="study-form-title">学習記録を追加</h2>

      <div className="form-field">
        <label htmlFor="title">タイトル：</label>
            <input 
                id="title" 
                type="text" 
                value={title} 
                onChange={(event) => setTitle(event.target.value)}
            />
      </div>
      
      <div className="form-field">
        <label htmlFor="category">カテゴリ：</label>
        <select 
            id="category"
            value={category}
            onChange={(event) => {
                const value = event.target.value;

                if (isCategory(value)) {
                    setCategory(value);
                }
            }}
        >
            <option value="typescript">TypeScript</option>
            <option value="react">React</option>
            <option value="nextjs">Next.js</option>
            <option value="sql">SQL</option>
        </select>
      </div>
      
      <div className="form-field">
        <label htmlFor="minutes">学習時間：</label>
        <input 
            id="minutes" 
            type="text"
            value={minutes}
            onChange={(event) => setMinutes(event.target.value)} 
        />
      </div>
      
      <div className="form-field">
        <label htmlFor="memo">メモ：</label>
        <textarea 
            id="memo" 
            rows={4}
            value={memo}
            onChange={(event) => setMemo(event.target.value)}
        />
      </div>
      

      {error !== "" && (
        <p className="form-error" role="alert">{error}</p>
      )}

      <button className="submit-button" type="submit">
        追加する
      </button>
    </form>
  );
}