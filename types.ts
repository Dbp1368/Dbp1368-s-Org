import React from "react";

export interface ThemeConfig {
  primary: string;
  secondary: string;
  border: string;
  name: string;
  icon: React.ReactNode;
  chart: string[];
}

export interface TeacherFeedback {
  general_comment: string;
  handwriting_comment: string;
  praise: string;
  improvement: string;
  level: "Chuẩn (A+)" | "Đạt (A)" | "Chưa đạt (C)";
}

export interface EvaluationRow {
  criteria: string;
  remark: string;
  suggestion: string;
}

export interface StructureAnalysis {
  has_intro: boolean;
  has_body: boolean;
  has_conclusion: boolean;
  missing_warning?: string;
}

export interface DetailedScore {
  intro: number;
  body: number;
  conclusion: number;
  presentation: number;
  total: number;
}

export interface EvaluationResult {
  assessmentType?: "regular" | "periodic";
  assessmentPeriod?: string; // New field: e.g., "Giữa kì I"
  maxScore?: number;
  structure_analysis: StructureAnalysis;
  evaluation_table: EvaluationRow[];
  corrected_text: string;
  original_text?: string;
  teacher_feedback: TeacherFeedback;
  scores: DetailedScore;
}

export interface SavedRecord {
  id: number;
  timestamp: string;
  studentName: string;
  studentClass: string;
  inputType: "text" | "image";
  assignmentTopic: string;
  assignmentGenre: string;
  assignmentRubric: string;
  assessmentType: "regular" | "periodic";
  assessmentPeriod?: string; // New field
  maxScore?: number;
  essayContent: string;
  result: EvaluationResult;
}

export interface ClassInfo {
  className: string;
  students: string[];
  rawDraft: string;
  topic: string;
  rubric: string;
  genre: string;
  assessmentType: "regular" | "periodic";
  assessmentPeriod?: string; // New field
  maxScore?: number;
  schoolLogo: string | null;
  schoolName: string;
  schoolYear: string;
  competitionName: string;
  provinceName: string;
}

export interface ImageFile {
  id: number;
  mimeType: string;
  data: string; // Base64
  preview: string;
  name: string;
}

export interface CurriculumStandard {
  grade: string;
  topic: string;
  requirements: string[];
}

export interface RubricLevel {
  criteria: string;
  good: string;
  pass: string;
  improvement: string;
}

// Extend Window for SpeechRecognition
declare global {
  interface Window {
    webkitSpeechRecognition: any;
    SpeechRecognition: any;
  }
}
