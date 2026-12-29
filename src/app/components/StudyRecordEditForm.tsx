import { Category } from "@/types/category";
import { StudyRecord } from "@/types/studyRecord"
import { SubmitEvent, useEffect, useRef, useState } from "react";

function isCategory(value: string): value is Category {
    return (
        value === "typescript" ||
        value === "react" ||
        value === "nextjs" ||
        value === "sql"
    );
}

type StudyRecordEditFormProps = {
    record: StudyRecord;
    onSave: (record: StudyRecord) => void;
    onCancel: () => void;
}

export default function StudyRecordEditForm ({
    record,
    onSave,
    onCancel
}: StudyRecordEditFormProps) {

    const [title, setTitle] = useState<string>(record.title);
    const [category, setCategory] = useState<Category>(record.category);
    const [minutes, setMinutes] = useState<string>(String(record.minutes));
    const [memo, setMemo] = useState<string | undefined>(record.memo ?? "");

    const [error, setError] = useState<string>("");

    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;

        dialog?.showModal();

        return () => {
            dialog?.close();
        };
    }, []);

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

        const newStudyRecord:StudyRecord = {
            id: record.id,
            title: title.trim(),
            category,
            minutes: numericMinutes,
            memo
        };

        onSave(newStudyRecord);
    }

    return (
        <dialog ref={dialogRef} onCancel={onCancel} className="edit-dialog" aria-labelledby="edit-dialog-title">
            <form className="study-form" onSubmit={handleSubmit} noValidate>
                <h2 id="edit-dialog-title" className="study-form-title">学習記録を編集</h2>

                <div className="form-field">
                    <label htmlFor="edit-title">タイトル：</label>
                    <input
                        id="edit-title"
                        type="text"
                        value={title}
                        onChange={(event) => setTitle(event.target.value)}
                    />
                </div>

                <div className="form-field">
                    <label htmlFor="edit-category">カテゴリ：</label>
                    <select
                        id="edit-category"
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
                    <label htmlFor="edit-minutes">学習時間：</label>
                    <input
                        id="edit-minutes"
                        type="text"
                        value={minutes}
                        onChange={(event) => setMinutes(event.target.value)}
                    />
                </div>

                <div className="form-field">
                    <label htmlFor="edit-memo">メモ：</label>
                    <textarea
                        id="edit-memo"
                        rows={4}
                        value={memo}
                        onChange={(event) => setMemo(event.target.value)}
                    />
                </div>

                {error !== "" && (
                    <p className="form-error" role="alert">{error}</p>
                )}

                <button className="submit-button" type="submit">
                    変更を保存
                </button>

                <button className="cancel-button" type="button" onClick={onCancel}>
                    キャンセル
                </button>
            </form>
        </dialog>
        
    )

}