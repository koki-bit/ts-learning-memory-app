import { Category } from "./category"

export type StudyRecord = {
    id : string;
    title : string;
    category : Category;
    minutes : number;
    memo ?: string;  
};

export type NewStudyRecord = Omit<StudyRecord, "id">;