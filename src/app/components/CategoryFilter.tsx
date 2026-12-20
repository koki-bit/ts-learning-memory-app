import type { Category } from "@/types/category";

export type CategoryFilterValue = "all" | Category;

type Props = {
    value: CategoryFilterValue;
    onChange: (next: CategoryFilterValue) => void;
};

const options: {value: CategoryFilterValue; label: string}[] = [
    {value: "all", label: "すべて"},
    {value: "typescript", label: "TypeScript"},
    {value: "react", label: "React"},
    {value: "nextjs", label: "Next.js"},
    {value: "sql", label: "SQL"},
];

export default function CategoryFilter({ value, onChange }: Props) {
    return (
        <fieldset>
            <legend>表示するカテゴリ</legend>
            {options.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={option.value === value}
                  onClick={() => onChange(option.value)}
                >
                    {option.value === value ? "✓ " : ""}
                    {option.label}
                </button>
            ))}
        </fieldset>
    );
}


