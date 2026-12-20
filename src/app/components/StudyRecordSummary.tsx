type Props = { 
    count: number; 
    totalMinutes: number;
};

export default function StudyRecordSummary({ count, totalMinutes }: Props) {
  return (
    <p aria-live="polite">
        表示中の記録 {count} 件 / 合計 {totalMinutes} 分
    </p>
  );
}