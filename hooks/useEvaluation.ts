import React, { useState, useEffect } from "react";
import { performOCR, gradeEssay } from "../services/geminiService";
import {
  ImageFile,
  EvaluationResult,
  SavedRecord,
  DetailedScore,
} from "../types";

interface UseEvaluationProps {
  onEvaluationComplete: (record: SavedRecord) => void;
  studentList: string[];
  studentClass: string;
  assignmentTopic: string;
  assignmentGenre: string;
  assignmentRubric: string;
  assessmentType?: "regular" | "periodic"; // Optional prop
  assessmentPeriod?: string; // Optional prop
  maxScore?: number; // Optional prop
  setAssignmentRubric: (val: string | ((prev: string) => string)) => void;
  usageLimit: number;
  usageCount: number;
  incrementUsage: () => void;
}

export const useEvaluation = ({
  onEvaluationComplete,
  studentList,
  studentClass,
  assignmentTopic,
  assignmentGenre,
  assignmentRubric,
  assessmentType = "regular", // Default
  assessmentPeriod = "",
  maxScore = 5,
  setAssignmentRubric,
  usageLimit,
  usageCount,
  incrementUsage,
}: UseEvaluationProps) => {
  // --- UI State ---
  const [selectedStudentIndex, setSelectedStudentIndex] = useState(-1);
  const [essayContent, setEssayContent] = useState("");
  const [selectedImages, setSelectedImages] = useState<ImageFile[]>([]);
  const [attachedFile, setAttachedFile] = useState<{
    name: string;
    type: string;
  } | null>(null);

  // Note: showMobileModal state is removed as it's now handled by the activeTab in Workspace

  // --- Processing State ---
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isRubricScanning, setIsRubricScanning] = useState(false);
  const [isMatrixScanning, setIsMatrixScanning] = useState(false);
  const [validationErrors, setValidationErrors] = useState<
    Record<string, boolean>
  >({});

  // --- Result State ---
  const [result, setResult] = useState<EvaluationResult | null>(null);
  const [showResultModal, setShowResultModal] = useState(false);
  const [isResultLocked, setIsResultLocked] = useState(false);

  // --- Logic Handlers ---
  const handleStudentSelect = (index: number, existingRecord?: SavedRecord) => {
    setSelectedStudentIndex(index);
    setError(null);
    setAttachedFile(null);
    setSelectedImages([]);
    setResult(null);
    setIsResultLocked(false);

    if (existingRecord) {
      setResult(existingRecord.result);
      setEssayContent(
        existingRecord.essayContent ||
          (existingRecord.result && existingRecord.result.original_text) ||
          "",
      );
      setIsResultLocked(true);
      setShowResultModal(true);
    } else {
      setEssayContent("");
      setShowResultModal(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAttachedFile({ name: file.name, type: file.type });
      setEssayContent((prev) => prev + `\n[File Attached: ${file.name}]`);
    }
  };

  const handleRubricFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsRubricScanning(true);
    try {
      const reader = new FileReader();
      reader.onload = async () => {
        const result = reader.result as string;
        const match = result.match(/^data:(.+);base64,/);
        const mimeType = match ? match[1] : file.type;
        const base64Data = result.split(",")[1];

        const imageFile: ImageFile = {
          id: 0,
          mimeType,
          data: base64Data,
          preview: "",
          name: file.name,
        };

        const text = await performOCR([imageFile]);
        setAssignmentRubric((prev: string) => {
          const prefix = prev ? prev + "\n\n" : "";
          return prefix + `[NỘI DUNG TỪ FILE RUBRIC: ${file.name}]\n${text}`;
        });
      };
      reader.readAsDataURL(file);
    } catch (err: any) {
      alert("Lỗi khi đọc file dàn ý: " + err.message);
    } finally {
      setIsRubricScanning(false);
      e.target.value = "";
    }
  };

  const handleMatrixFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsMatrixScanning(true);
    try {
      const reader = new FileReader();
      reader.onload = async () => {
        const result = reader.result as string;
        const match = result.match(/^data:(.+);base64,/);
        const mimeType = match ? match[1] : file.type;
        const base64Data = result.split(",")[1];

        const imageFile: ImageFile = {
          id: 0,
          mimeType,
          data: base64Data,
          preview: "",
          name: file.name,
        };

        const text = await performOCR([imageFile]);
        setAssignmentRubric((prev: string) => {
          const prefix = prev ? prev + "\n\n" : "";
          return prefix + `[MA TRẬN ĐIỂM TỪ FILE: ${file.name}]\n${text}`;
        });
      };
      reader.readAsDataURL(file);
    } catch (err: any) {
      alert("Lỗi khi đọc file ma trận: " + err.message);
    } finally {
      setIsMatrixScanning(false);
      e.target.value = "";
    }
  };

  const onOCR = async () => {
    setLoading(true);
    setError(null);
    try {
      const text = await performOCR(selectedImages);
      setEssayContent(text);
      setSelectedImages([]);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const onGrade = async () => {
    // 1. Check Usage Limit
    if (usageCount >= usageLimit) {
      setError(
        "ĐÃ HẾT LƯỢT SỬ DỤNG MIỄN PHÍ. Vui lòng liên hệ Admin để mở thêm.",
      );
      return;
    }

    const errors: Record<string, boolean> = {};
    if (!assignmentGenre) errors.genre = true;
    if (!assignmentTopic.trim()) errors.topic = true;
    if (!assignmentRubric.trim()) errors.rubric = true;
    setValidationErrors(errors);

    if (Object.keys(errors).length > 0) {
      setError("Vui lòng nhập đủ các trường đánh dấu đỏ (Khung màu đỏ) ở bước THIẾT LẬP (Đề bài/Rubric)!");
      return;
    }

    if (selectedStudentIndex === -1) {
      setError("Vui lòng chọn học sinh.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await gradeEssay(
        studentList[selectedStudentIndex],
        studentClass,
        assignmentGenre,
        assignmentTopic,
        assignmentRubric,
        essayContent,
        selectedImages,
        assessmentType, // Pass type to service
        maxScore, // Pass scale
        assessmentPeriod, // Pass period
      );
      setResult(res);
      setShowResultModal(true);
      setIsResultLocked(false);
      incrementUsage(); // Deduct Usage
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveRecord = () => {
    if (!result || selectedStudentIndex === -1) return;
    const currentName = studentList[selectedStudentIndex].trim();
    const newRecord: SavedRecord = {
      id: Date.now(),
      timestamp: new Date().toLocaleString("vi-VN"),
      studentName: currentName,
      studentClass: studentClass || "N/A",
      inputType: selectedImages.length > 0 ? "image" : "text",
      assignmentTopic,
      assignmentGenre,
      assignmentRubric,
      assessmentType: assessmentType,
      assessmentPeriod: assessmentPeriod,
      maxScore: maxScore,
      essayContent,
      result,
    };
    onEvaluationComplete(newRecord);
    setIsResultLocked(true);
  };

  const updateFeedback = (field: string, value: string) => {
    setResult((prev) =>
      prev
        ? {
            ...prev,
            teacher_feedback: { ...prev.teacher_feedback, [field]: value },
          }
        : null,
    );
  };

  const updateEvaluationRow = (
    index: number,
    field: "remark" | "suggestion",
    value: string,
  ) => {
    setResult((prev) => {
      if (!prev) return null;
      const newTable = [...prev.evaluation_table];
      newTable[index] = { ...newTable[index], [field]: value };
      return { ...prev, evaluation_table: newTable };
    });
  };

  const updateScores = (newScores: DetailedScore) => {
    setResult((prev) => (prev ? { ...prev, scores: newScores } : null));
  };

  const resetEvaluationState = () => {
    setSelectedStudentIndex(-1);
    setResult(null);
    setEssayContent("");
    setSelectedImages([]);
    setAttachedFile(null);
    setError(null);
  };

  return {
    selectedStudentIndex,
    setSelectedStudentIndex,
    essayContent,
    setEssayContent,
    selectedImages,
    setSelectedImages,
    attachedFile,
    setAttachedFile, // Expose setAttachedFile if needed for clearing
    loading,
    error,
    validationErrors,
    setValidationErrors,
    result,
    showResultModal,
    setShowResultModal,
    isResultLocked,
    setIsResultLocked,
    isRubricScanning,
    isMatrixScanning,
    // showMobileModal - Removed
    // setShowMobileModal - Removed
    handleStudentSelect,
    handleFileUpload,
    handleRubricFileUpload,
    handleMatrixFileUpload,
    removeAttachedFile: () => setAttachedFile(null),
    handleOCR: onOCR,
    handleGrade: onGrade,
    handleSaveRecord,
    updateFeedback,
    updateEvaluationRow,
    updateScores, // Exported new function
    resetEvaluationState,
  };
};
