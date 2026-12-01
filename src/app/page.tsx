import { sampleRecords } from "@/data/sampleRecords";
import { addStudyRecord, filterByCategory, findById,getTotalMinutes } from "@/lib/studyRecordOperations";
import StudyRecordList from "./components/StudyRecordList";
import StudyRecordItem from "./components/StudyRecordItem";

const addedRecords = addStudyRecord(sampleRecords, 
  {
    id : "addedId-1",
    title : "addedTitle-1",
    category : "nextjs",
    minutes : 60
  });
const filteredCategoryRecords = filterByCategory(sampleRecords, "typescript");
const foundRecord = findById(sampleRecords, "sa");
const totalMinutes = getTotalMinutes(sampleRecords);
const categoryTotalMinutes = getTotalMinutes(filteredCategoryRecords);

export default function Home() {
  return (
    <main>
      <h1>学習記録の処理結果</h1>

      <section>
        <h2>元の学習記録</h2>
        {sampleRecords.length > 0 ? (
          <StudyRecordList records={sampleRecords}/>
        ): (
          <p>該当する学習記録がありません</p>
        )}          
      </section>

      <section>
        <h2>カテゴリで絞り込んだ結果（typescript）</h2>
        {filteredCategoryRecords.length > 0 ? (
          <StudyRecordList records={filteredCategoryRecords}/>
        ) : (
          <p>該当する学習記録がありません</p>
        )}
      </section>

      <section>
      <h2>記録を追加した結果</h2>
        {addedRecords.length > 0 ? (
          <StudyRecordList records={addedRecords}/>
        ) : (
          <p>該当する学習記録がありません</p>
        )}
      </section>

      <section>
        <h2>IDで検索した結果</h2>
        {foundRecord !== undefined ? (
          <ul>
            <StudyRecordItem record={foundRecord}/>
          </ul>
        ) : (
          <p>該当する学習記録がありません</p>
        )}
      </section>

      <section>
        <h2>学習時間の合計</h2>
        <p>全記録：{totalMinutes}分</p>
        <p>typescript：{categoryTotalMinutes}分</p>
      </section>
    </main>
  );
}