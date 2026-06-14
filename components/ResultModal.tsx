import React, { useState, useRef, useEffect } from "react";
import {
  BookOpen,
  Printer,
  Lock,
  Unlock,
  Save,
  Edit3,
  ListChecks,
  CheckCircle,
  X,
  Wand2,
  PenLine,
  AlertCircle,
  ArrowLeft,
  ZoomIn,
  ZoomOut,
  Pencil,
  Check,
  Award,
  Calculator,
  AlertTriangle,
  Search,
  Droplets,
} from "lucide-react";
import {
  SavedRecord,
  ThemeConfig,
  EvaluationResult,
  DetailedScore,
} from "../types";
import { COMMON_TYPOS } from "../constants";
import { handlePrintReceipt } from "../utils/printUtils";

interface ResultModalProps {
  result: EvaluationResult;
  studentName: string;
  studentClass: string;
  essayContent: string;
  themeConfig: ThemeConfig;
  onClose: () => void;
  onSaveAndLock: () => void;
  isLocked: boolean;
  setIsLocked: (val: boolean) => void;
  updateFeedback: (field: string, value: string) => void;
  updateEvaluationRow: (
    index: number,
    field: "remark" | "suggestion",
    value: string,
  ) => void;
  updateScores: (newScores: DetailedScore) => void;
  schoolLogo: string | null;
  schoolName: string;
  schoolYear: string;
  teacherName: string;
  currentThemeKey: string;
  assignmentTopic: string;
}

const checkSpelling = (text: string) => {
  if (!text) return [];
  return text.split(/(\s+)/).map((word, i) => {
    const cleanWord = word.toLowerCase().replace(/[.,?!]/g, "");
    if (COMMON_TYPOS[cleanWord]) {
      return (
        <span
          key={i}
          className="text-red-600 decoration-wavy underline decoration-red-600 cursor-help font-bold"
          title={`Gợi ý: ${COMMON_TYPOS[cleanWord]}`}
        >
          {word}
        </span>
      );
    }
    return word;
  });
};

const IconToolbar = ({ onInsert }: { onInsert: (icon: string) => void }) => {
  const ICONS = [
    "🌟",
    "👏",
    "🌹",
    "💯",
    "💡",
    "⚠️",
    "📝",
    "📌",
    "⚡",
    "🌱",
    "❤️",
    "🎓",
  ];
  return (
    <div className="flex gap-1 mb-2 p-1.5 bg-gray-50 rounded-lg border border-gray-200 w-fit shadow-sm">
      {ICONS.map((icon) => (
        <button
          key={icon}
          onClick={(e) => {
            e.preventDefault();
            onInsert(icon);
          }}
          className="text-lg hover:scale-125 transition-transform px-1 hover:bg-white rounded text-gray-900"
          title="Chèn nhanh biểu tượng"
        >
          {icon}
        </button>
      ))}
    </div>
  );
};

const EditableCell = ({
  value,
  onSave,
  themeConfig,
}: {
  value: string;
  onSave: (val: string) => void;
  themeConfig: ThemeConfig;
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tempValue, setTempValue] = useState(value);

  const handleInsert = (icon: string) => {
    setTempValue((prev) => prev + (prev ? " " : "") + icon);
  };

  if (isEditing) {
    return (
      <div
        className="flex flex-col space-y-2 w-full animate-fadeIn p-3 border-2 border-dashed rounded-lg relative mt-1"
        style={{ backgroundColor: themeConfig.secondary, borderColor: themeConfig.primary }}
      >
        <div className="flex justify-between items-center mb-1">
          <span className="text-[10px] font-black uppercase text-gray-900 flex items-center bg-white px-2 py-0.5 rounded border shadow-sm">
            <Edit3 size={12} className="mr-1" /> Chỉnh sửa trực tiếp
          </span>
          <IconToolbar onInsert={handleInsert} />
        </div>
        <textarea
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 text-base leading-relaxed bg-white shadow-inner text-gray-900 font-['Times_New_Roman'] font-medium"
          style={
            {
              borderColor: themeConfig.border,
              "--tw-ring-color": themeConfig.primary,
            } as React.CSSProperties
          }
          value={tempValue}
          onChange={(e) => setTempValue(e.target.value)}
          rows={5}
          autoFocus
        />
        <div className="flex justify-end space-x-2 pt-1">
          <button
            onClick={() => {
              setIsEditing(false);
              setTempValue(value);
            }}
            className="px-3 py-1.5 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-800 transition font-bold text-xs uppercase"
          >
            Hủy bỏ
          </button>
          <button
            onClick={() => {
              onSave(tempValue);
              setIsEditing(false);
            }}
            className="px-4 py-1.5 rounded-lg text-white shadow-md transition hover:scale-105 font-bold text-xs flex items-center uppercase"
            style={{ backgroundColor: themeConfig.primary }}
          >
            <Save size={14} className="mr-1.5" /> Lưu thay đổi
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="group relative w-full hover:bg-gray-50 rounded-lg p-2 -m-2 transition-all border border-transparent hover:border-gray-200 hover:shadow-sm text-gray-900 font-['Times_New_Roman']">
      <div
        className="text-justify whitespace-pre-wrap cursor-pointer"
        onClick={() => {
          setTempValue(value);
          setIsEditing(true);
        }}
        title="Bấm để chỉnh sửa nội dung này"
      >
        {value}
      </div>
      <button
        onClick={(e) => {
          e.stopPropagation();
          setTempValue(value);
          setIsEditing(true);
        }}
        className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity p-1.5 bg-white shadow-sm border rounded-full transition-colors" style={{ color: themeConfig.primary }}
        title="Chỉnh sửa"
      >
        <Pencil size={14} />
      </button>
    </div>
  );
};

export const ResultModal: React.FC<ResultModalProps> = ({
  result,
  studentName,
  studentClass,
  essayContent,
  themeConfig,
  onClose,
  onSaveAndLock,
  isLocked,
  setIsLocked,
  updateFeedback,
  updateEvaluationRow,
  updateScores,
  schoolLogo,
  schoolName,
  schoolYear,
  teacherName,
  currentThemeKey,
  assignmentTopic,
}) => {
  // Tabs: 'essay' | 'evaluation'
  const [tab, setTab] = useState<"essay" | "evaluation">("evaluation");
  const [ecoPrintMode, setEcoPrintMode] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1); // 1 = 100%

  // Check assessment type
  const isPeriodic = result.assessmentType === "periodic";
  const currentMaxScore = result.maxScore || 10;

  // Logic for handling score updates
  const handleScoreChange = (type: keyof DetailedScore, value: string) => {
    if (!result.scores) return;
    const numVal = parseFloat(value) || 0;

    const newScores = { ...result.scores, [type]: numVal };
    // Recalculate total
    const total =
      newScores.intro +
      newScores.body +
      newScores.conclusion +
      newScores.presentation;
    // Round to 2 decimal places to avoid float errors
    newScores.total = Math.round(total * 100) / 100;

    updateScores(newScores);
  };

  // Refs for focusing inputs
  const generalCommentRef = useRef<HTMLTextAreaElement>(null);
  const handwritingRef = useRef<HTMLInputElement>(null);
  const praiseRef = useRef<HTMLInputElement>(null);
  const improvementRef = useRef<HTMLInputElement>(null);

  const handleZoom = (direction: "in" | "out") => {
    if (direction === "in") setZoomLevel((prev) => Math.min(prev + 0.1, 1.5));
    else setZoomLevel((prev) => Math.max(prev - 0.1, 0.8));
  };

  const handleFeedbackInsert = (field: string, icon: string) => {
    const currentVal = (result.teacher_feedback as any)[field] || "";
    updateFeedback(field, currentVal + (currentVal ? " " : "") + icon);
  };

  const RenderCorrectedText = () => {
    const text = result.corrected_text || essayContent || "";
    const warning = result.structure_analysis?.missing_warning;

    // Strict Off-Topic Detection based on score <= 1.0
    const isOffTopic = isPeriodic && result.scores?.total <= 1.0;

    // Split by newlines to handle paragraphs
    const paragraphs = text.split("\n");

    return (
      <div
        className="bg-white px-2 py-8 min-h-full font-['Times_New_Roman'] leading-loose relative text-gray-900"
        style={{ fontSize: `${zoomLevel * 1.5}rem` }} // Base size increased to 1.5rem (text-2xl)
      >
        <div className="max-w-4xl mx-auto space-y-6">
          {isOffTopic && (
            <div className="p-4 border-l-4 border-red-600 bg-red-50 text-red-800 font-bold font-sans text-lg flex items-center shadow-md rounded-r-lg animate-pulse">
              <AlertTriangle size={32} className="mr-3 shrink-0" />
              <div>
                <div className="uppercase font-black text-xl">
                  LẠC ĐỀ - KHÔNG TÍNH ĐIỂM NỘI DUNG
                </div>
                <div className="text-sm font-normal text-red-700 mt-1">
                  Hệ thống ghi nhận điểm số tượng trưng (0.5 - 1.0 điểm) để phản
                  ánh việc tham gia làm bài.
                </div>
              </div>
            </div>
          )}

          {!isOffTopic && warning && (
            <div className="p-4 border-l-4 border-orange-500 bg-orange-50 text-orange-800 font-bold font-sans text-sm flex items-start shadow-sm rounded-r-lg">
              <AlertCircle size={20} className="mr-3 mt-0.5 shrink-0" />
              <span>CẢNH BÁO CẤU TRÚC: {warning}</span>
            </div>
          )}

          <div className="space-y-4 text-justify">
            {paragraphs.map((paragraph, pIndex) => {
              if (!paragraph.trim()) return <br key={pIndex} />;

              // Parse XML-like tags within the paragraph
              const parts = paragraph.split(
                /(<comment-tag.*?<\/comment-tag>)/g,
              );

              return (
                <p
                  key={pIndex}
                  className="indent-10"
                  style={{ textJustify: "inter-word" }}
                >
                  {parts.map((part, index) => {
                    if (part.startsWith("<comment-tag")) {
                      const contentMatch = part.match(/>(.*?)<\/comment-tag>/);
                      const textMatch = part.match(/text=['"](.*?)['"]/);
                      return (
                        <span
                          key={index}
                          className="decoration-wavy underline decoration-blue-600 group relative cursor-help font-bold text-gray-900"
                        >
                          {contentMatch ? contentMatch[1] : ""}
                          <span className="invisible group-hover:visible absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 bg-gray-900 text-white text-base p-3 rounded shadow-lg z-50 text-center font-sans leading-snug">
                            {textMatch ? textMatch[1] : "Gợi ý"}
                            <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-gray-900"></div>
                          </span>
                        </span>
                      );
                    }
                    return <span key={index}>{checkSpelling(part)}</span>;
                  })}
                </p>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="absolute inset-0 z-50 bg-slate-50 flex flex-col animate-fadeIn overflow-hidden">
      {/* 1. HEADER ROW: Identity & Actions */}
      <div className="bg-white border-b shadow-sm flex-shrink-0 z-20 relative py-3 px-6">
        <div className="w-full max-w-7xl mx-auto flex justify-between items-center">
          {/* Left: Identity Box */}
          <div className="flex items-center gap-4">
            <div
              className="px-5 py-2 rounded-xl border-2 flex flex-col"
              style={{
                borderColor: themeConfig.secondary,
                backgroundColor: themeConfig.secondary + "30",
              }}
            >
              <div className="text-[10px] font-bold text-gray-700 uppercase tracking-widest flex items-center mb-0.5">
                <BookOpen size={12} className="mr-1.5" /> KẾT QUẢ ĐÁNH GIÁ
              </div>
              <div
                className="text-xl font-black uppercase tracking-tight"
                style={{ color: themeConfig.primary }}
              >
                {studentName}
              </div>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-4">
            {/* Group 1: Print */}
            <div className="flex items-center bg-gray-50 rounded-lg p-1 border border-gray-200 shadow-sm">
              <div className="flex items-center px-2 border-r border-gray-200">
                <span className="text-[10px] font-bold text-gray-900 mr-2 uppercase">
                  Tiết kiệm mực
                </span>
                <button
                  onClick={() => setEcoPrintMode(!ecoPrintMode)}
                  className={`w-8 h-4 rounded-full p-0.5 transition-colors ${ecoPrintMode ? "bg-green-500" : "bg-gray-300"}`}
                >
                  <div
                    className={`w-3 h-3 bg-white rounded-full shadow-sm transform transition-transform ${ecoPrintMode ? "translate-x-4" : ""}`}
                  ></div>
                </button>
              </div>
              <button
                onClick={() =>
                  handlePrintReceipt(
                    result,
                    studentName,
                    studentClass,
                    schoolLogo,
                    schoolName,
                    schoolYear,
                    assignmentTopic,
                    teacherName,
                    currentThemeKey,
                    ecoPrintMode,
                  )
                }
                className="px-3 py-1.5 ml-1 rounded-md bg-white font-bold text-xs uppercase flex items-center transition" style={{ color: themeConfig.primary }}
              >
                <Printer size={16} className="mr-2" /> IN PHIẾU
              </button>
            </div>

            {/* Group 2: Save */}
            <div className="flex items-center gap-2">
              <div
                className={`px-3 py-1.5 rounded-lg border text-[10px] font-bold uppercase flex items-center ${isLocked ? "bg-green-50 border-green-200 text-green-700" : "bg-gray-50 border-gray-200 text-gray-900"}`}
              >
                {isLocked ? (
                  <Lock size={12} className="mr-1.5" />
                ) : (
                  <Unlock size={12} className="mr-1.5" />
                )}
                {isLocked ? "Đã khóa" : "Chưa khóa"}
              </div>
              <button
                onClick={isLocked ? () => setIsLocked(false) : onSaveAndLock}
                className={`px-4 py-2.5 rounded-xl text-white font-bold text-xs uppercase shadow-md hover:shadow-lg hover:-translate-y-0.5 flex items-center transition ${isLocked ? "bg-gray-400" : ""}`}
                style={{
                  backgroundColor: isLocked ? undefined : themeConfig.primary,
                }}
              >
                <Save size={16} className="mr-2" />{" "}
                {isLocked ? "MỞ KHÓA" : "LƯU & KHÓA"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. NAVIGATION ROW */}
      <div className="bg-white border-b border-gray-200 px-6 py-2 flex justify-center flex-shrink-0 z-10">
        <div className="w-full max-w-7xl flex justify-between items-center">
          <div className="flex space-x-2">
            <button
              onClick={() => setTab("essay")}
              className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase flex items-center transition-all border-2 ${tab === "essay" ? "bg-white shadow-sm" : "bg-transparent border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50"}`}
              style={{
                borderColor:
                  tab === "essay" ? themeConfig.primary : "transparent",
                color: tab === "essay" ? themeConfig.primary : undefined,
              }}
            >
              <Edit3 size={16} className="mr-2" /> BÀI LÀM
            </button>
            <button
              onClick={() => setTab("evaluation")}
              className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase flex items-center transition-all border-2 ${tab === "evaluation" ? "bg-white shadow-sm" : "bg-transparent border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50"}`}
              style={{
                borderColor:
                  tab === "evaluation" ? themeConfig.primary : "transparent",
                color: tab === "evaluation" ? themeConfig.primary : undefined,
              }}
            >
              <ListChecks size={16} className="mr-2" /> ĐÁNH GIÁ CHI TIẾT
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="h-6 w-px bg-gray-200 mx-2"></div>
            {/* Zoom Controls moved here for better layout balance */}
            <div className="flex items-center bg-gray-50 rounded-lg p-1 border border-gray-100 mr-2">
              <button
                onClick={() => handleZoom("out")}
                className="p-1.5 hover:bg-white rounded shadow-sm transition text-gray-700 hover:text-gray-900"
              >
                <ZoomOut size={14} />
              </button>
              <span className="text-[10px] font-bold text-gray-900 w-8 text-center">
                {Math.round(zoomLevel * 100)}%
              </span>
              <button
                onClick={() => handleZoom("in")}
                className="p-1.5 hover:bg-white rounded shadow-sm transition text-gray-700 hover:text-gray-900"
              >
                <ZoomIn size={14} />
              </button>
            </div>

            <button
              onClick={onClose}
              className="px-4 py-2 hover:bg-gray-100 text-gray-700 hover:text-gray-900 rounded-lg transition text-xs font-bold uppercase flex items-center border border-gray-200 hover:border-gray-300"
            >
              <ArrowLeft size={16} className="mr-2" /> QUAY LẠI
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden bg-slate-50 p-6 flex justify-center">
        {/* CONTENT TAB 2: ESSAY */}
        {tab === "essay" && (
          <div className="w-full max-w-5xl bg-white rounded shadow-lg overflow-y-auto p-8 animate-fadeIn">
            <RenderCorrectedText />
          </div>
        )}

        {/* CONTENT TAB 3: EVALUATION */}
        {tab === "evaluation" && (
          <div
            className="w-full max-w-5xl bg-white rounded shadow-lg overflow-y-auto p-8 animate-fadeIn text-gray-900 font-['Times_New_Roman']"
            style={{ fontSize: `${zoomLevel}rem` }}
          >
            {/* SCORE BOARD DISPLAY (Conditional) */}
            {isPeriodic && result.scores && (
              <div
                className="mb-6 p-4 rounded-xl border shadow-sm flex items-center justify-between"
                style={{
                  backgroundColor: themeConfig.secondary,
                  borderColor: themeConfig.border,
                }}
              >
                <div className="flex items-center gap-2">
                  <div
                    className="p-3 rounded-full bg-white shadow-sm border"
                    style={{ borderColor: themeConfig.border }}
                  >
                    <Award size={24} style={{ color: themeConfig.primary }} />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-900 uppercase">
                      Thang điểm {currentMaxScore}
                    </div>
                    <div className="text-sm font-bold text-gray-900">
                      Cơ cấu điểm thành phần
                    </div>
                  </div>
                </div>

                <div className="flex gap-6">
                  {/* Presentation - Editable for Teacher Intervention */}
                  <div className="text-center group relative cursor-pointer">
                    <div className="relative">
                      <input
                        type="number"
                        step="0.1"
                        min="0"
                        max={currentMaxScore * 0.25} // Approx cap
                        value={result.scores.presentation}
                        onChange={(e) =>
                          handleScoreChange("presentation", e.target.value)
                        }
                        disabled={isLocked}
                        className={`block w-16 text-center text-xl font-bold border rounded focus:outline-none focus:ring-2 focus:bg-white transition-all ${isLocked ? "bg-gray-100 text-gray-500 cursor-not-allowed border-gray-300" : ""}`} style={isLocked ? {} : { backgroundColor: themeConfig.secondary, color: themeConfig.primary, borderColor: themeConfig.border }}
                      />
                      {!isLocked && (
                        <div className="absolute -top-2 -right-2 bg-white rounded-full shadow-sm border p-0.5" style={{ color: themeConfig.primary, borderColor: themeConfig.border }}>
                          <Edit3 size={10} />
                        </div>
                      )}
                    </div>
                    <span className="text-[10px] uppercase font-bold mt-1 block" style={{ color: themeConfig.primary }}>
                      Trình bày
                    </span>
                  </div>

                  <div className="w-px bg-gray-300"></div>

                  <div className="text-center">
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      value={result.scores.intro}
                      onChange={(e) =>
                        handleScoreChange("intro", e.target.value)
                      }
                      disabled={isLocked}
                      className="block w-16 text-center text-xl font-bold text-gray-900 bg-transparent border border-transparent hover:border-gray-300 rounded focus:outline-none focus:bg-white focus:border-gray-300 transition-colors"
                    />
                    <span className="text-[10px] uppercase font-bold text-gray-900">
                      Mở bài
                    </span>
                  </div>
                  <div className="w-px bg-gray-300"></div>
                  <div className="text-center">
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      value={result.scores.body}
                      onChange={(e) =>
                        handleScoreChange("body", e.target.value)
                      }
                      disabled={isLocked}
                      className="block w-16 text-center text-xl font-bold text-gray-900 bg-transparent border border-transparent hover:border-gray-300 rounded focus:outline-none focus:bg-white focus:border-gray-300 transition-colors"
                    />
                    <span className="text-[10px] uppercase font-bold text-gray-900">
                      Triển khai
                    </span>
                  </div>
                  <div className="w-px bg-gray-300"></div>
                  <div className="text-center">
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      value={result.scores.conclusion}
                      onChange={(e) =>
                        handleScoreChange("conclusion", e.target.value)
                      }
                      disabled={isLocked}
                      className="block w-16 text-center text-xl font-bold text-gray-900 bg-transparent border border-transparent hover:border-gray-300 rounded focus:outline-none focus:bg-white focus:border-gray-300 transition-colors"
                    />
                    <span className="text-[10px] uppercase font-bold text-gray-900">
                      Kết bài
                    </span>
                  </div>
                </div>
              </div>
            )}

            {!isPeriodic && (
              <div className="mb-6 p-3 rounded-xl border-l-4 border-gray-400 bg-gray-50 flex items-center gap-3">
                <CheckCircle size={24} className="text-gray-700" />
                <div>
                  <div className="font-bold text-sm text-gray-900 uppercase">
                    ĐÁNH GIÁ THƯỜNG XUYÊN
                  </div>
                  <div className="text-xs text-gray-700">
                    Chế độ này chỉ tập trung vào nhận xét và góp ý, không hiển
                    thị điểm số.
                  </div>
                </div>
              </div>
            )}

            {/* Structure Check */}
            <div className="flex space-x-4 mb-6">
              {["Mở bài", "Triển khai (Thân bài)", "Kết bài"].map((part, i) => {
                const keys = [
                  "has_intro",
                  "has_body",
                  "has_conclusion",
                ] as const;
                const isGood = result.structure_analysis[keys[i]];
                return (
                  <div
                    key={i}
                    className={`flex-1 p-4 rounded-lg border text-center ${isGood ? "bg-green-50 border-green-200 text-green-800" : "bg-red-50 border-red-200 text-red-800"}`}
                  >
                    <span className="block text-sm font-bold uppercase mb-2">
                      {part}
                    </span>
                    {isGood ? (
                      <CheckCircle className="mx-auto" size={24} />
                    ) : (
                      <X className="mx-auto" size={24} />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Table */}
            <div className="border border-gray-200 rounded-lg overflow-hidden mb-6">
              <table className="w-full text-lg">
                <thead
                  className="text-white font-bold uppercase"
                  style={{ backgroundColor: themeConfig.primary }}
                >
                  <tr>
                    <th className="p-4 text-left w-1/4">Tiêu chí</th>
                    <th className="p-4 text-left">Nhận xét chi tiết</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {result.evaluation_table?.map((row, i) => (
                    <tr key={i} className="hover:bg-gray-50">
                      <td className="p-4 align-top font-bold text-gray-900 font-['Times_New_Roman']">
                        {row.criteria}
                      </td>
                      <td className="p-4 align-top">
                        <div className="mb-2 text-gray-900 leading-relaxed text-justify">
                          <EditableCell
                            value={row.remark}
                            onSave={(val) =>
                              updateEvaluationRow(i, "remark", val)
                            }
                            themeConfig={themeConfig}
                          />
                        </div>
                        <div className="text-base text-gray-900 italic bg-gray-50 p-2 rounded flex items-start">
                          <Wand2
                            size={16}
                            className="mr-2 mt-0.5 shrink-0"
                            style={{ color: themeConfig.primary }}
                          />
                          <span className="text-justify block w-full text-gray-900">
                            <EditableCell
                              value={row.suggestion}
                              onSave={(val) =>
                                updateEvaluationRow(i, "suggestion", val)
                              }
                              themeConfig={themeConfig}
                            />
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Teacher Feedback Form */}
            <div className="bg-yellow-50 border-2 border-dashed border-yellow-300 p-6 rounded-lg relative">
              {isLocked && (
                <div className="absolute inset-0 bg-white/50 z-10 cursor-not-allowed"></div>
              )}
              <h3 className="text-yellow-900 font-bold uppercase text-lg mb-4 flex items-center justify-between">
                <span className="flex items-center">
                  <PenLine size={24} className="mr-2" /> Nhận xét của giáo viên
                </span>
              </h3>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-sm font-bold text-gray-900 block uppercase">
                      Nhận xét tổng kết
                    </label>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => generalCommentRef.current?.focus()}
                        className="text-gray-500 transition-colors"
                        title="Soạn thảo văn bản"
                      >
                        <PenLine size={18} />
                      </button>
                      <IconToolbar
                        onInsert={(icon) =>
                          handleFeedbackInsert("general_comment", icon)
                        }
                      />
                    </div>
                  </div>
                  <textarea
                    ref={generalCommentRef}
                    className="w-full p-3 border border-yellow-200 rounded bg-white h-24 resize-none focus:outline-none focus:border-yellow-500 text-lg text-gray-900 font-medium font-['Times_New_Roman']"
                    value={result.teacher_feedback?.general_comment || ""}
                    onChange={(e) =>
                      updateFeedback("general_comment", e.target.value)
                    }
                    readOnly={isLocked}
                    placeholder="Tóm tắt ngắn gọn..."
                  ></textarea>
                </div>

                {/* Handwriting Comment Input */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-sm font-bold text-gray-900 block uppercase">
                      Nhận xét về chữ viết
                    </label>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handwritingRef.current?.focus()}
                        className="text-gray-500 transition-colors"
                        title="Soạn thảo văn bản"
                      >
                        <PenLine size={18} />
                      </button>
                    </div>
                  </div>
                  <div className="relative">
                    <input
                      ref={handwritingRef}
                      className="w-full p-3 border border-yellow-200 rounded bg-white focus:outline-none focus:border-yellow-500 text-lg pr-8 text-gray-900 font-['Times_New_Roman']"
                      value={result.teacher_feedback?.handwriting_comment || ""}
                      onChange={(e) =>
                        updateFeedback("handwriting_comment", e.target.value)
                      }
                      readOnly={isLocked}
                      placeholder="Nhận xét về nét chữ, trình bày..."
                    />
                    <div className="absolute right-2 top-2">
                      <button
                        onClick={() =>
                          handleFeedbackInsert("handwriting_comment", "✍️")
                        }
                        className="hover:scale-110 text-lg"
                        title="Chèn biểu tượng"
                      >
                        ✍️
                      </button>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="text-sm font-bold text-gray-900 block uppercase">
                        Điểm sáng
                      </label>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => praiseRef.current?.focus()}
                          className="text-gray-500 transition-colors"
                          title="Soạn thảo văn bản"
                        >
                          <PenLine size={18} />
                        </button>
                      </div>
                    </div>
                    <div className="relative">
                      <input
                        ref={praiseRef}
                        className="w-full p-3 border border-yellow-200 rounded bg-white focus:outline-none focus:border-yellow-500 text-lg pr-8 text-gray-900 font-['Times_New_Roman']"
                        value={result.teacher_feedback?.praise || ""}
                        onChange={(e) =>
                          updateFeedback("praise", e.target.value)
                        }
                        readOnly={isLocked}
                      />
                      <div className="absolute right-2 top-2">
                        <button
                          onClick={() => handleFeedbackInsert("praise", "🌟")}
                          className="hover:scale-110 text-lg"
                        >
                          🌟
                        </button>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="text-sm font-bold text-gray-900 block uppercase">
                        Cần cố gắng
                      </label>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => improvementRef.current?.focus()}
                          className="text-gray-500 transition-colors"
                          title="Soạn thảo văn bản"
                        >
                          <PenLine size={18} />
                        </button>
                      </div>
                    </div>
                    <div className="relative">
                      <input
                        ref={improvementRef}
                        className="w-full p-3 border border-yellow-200 rounded bg-white focus:outline-none focus:border-yellow-500 text-lg pr-8 text-gray-900 font-['Times_New_Roman']"
                        value={result.teacher_feedback?.improvement || ""}
                        onChange={(e) =>
                          updateFeedback("improvement", e.target.value)
                        }
                        readOnly={isLocked}
                      />
                      <div className="absolute right-2 top-2">
                        <button
                          onClick={() =>
                            handleFeedbackInsert("improvement", "💡")
                          }
                          className="hover:scale-110 text-lg"
                        >
                          💡
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex justify-end items-center pt-2">
                  <span className="text-base font-bold text-gray-900 mr-2">
                    Mức độ:
                  </span>
                  <select
                    className="p-2 border border-yellow-300 rounded text-base font-bold text-gray-900 bg-white focus:outline-none"
                    value={result.teacher_feedback?.level}
                    onChange={(e) => updateFeedback("level", e.target.value)}
                    disabled={isLocked}
                  >
                    <option>Hoàn thành tốt</option>
                    <option>Hoàn thành</option>
                    <option>Cần cố gắng</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
