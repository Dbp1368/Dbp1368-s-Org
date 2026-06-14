import React, { useState, useRef } from "react";
import {
  CheckCircle,
  AlertCircle,
  Save,
  Printer,
  ArrowRight,
  Image as ImageIcon,
  FileText,
  ChevronRight,
  Check,
  Target,
  Lightbulb,
  AlertTriangle,
  PenLine,
  ZoomIn,
  ZoomOut,
  RotateCw,
} from "lucide-react";
import { EvaluationResult, ThemeConfig, DetailedScore } from "../types";
import { COMMON_TYPOS } from "../constants";

interface AssessmentWorkspaceProps {
  result: EvaluationResult;
  studentName: string;
  studentClass: string;
  essayContent: string;
  themeConfig: ThemeConfig;
  selectedImages: { id: number; preview: string }[];
  updateFeedback: (field: string, value: string) => void;
  updateScores: (newScores: DetailedScore) => void;
  onSaveAndLock: () => void;
  onGoToPrint: () => void;
  // Shared View states
  docViewMode: "image" | "text";
  previewZoom: number;
  imgRotation: number;
}

const checkSpellingWithHighlights = (text: string) => {
  if (!text) return [];

  // Some mock "good" words to highlight in emerald green for demo purposes
  const goodKeywords = [
    "thong minh",
    "sinh dong",
    "sang tao",
    "tuyet voi",
    "nhan hoa",
    "so sanh",
    "doc dao",
  ];
  const removeAccents = (str: string) =>
    str
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();

  return text.split(/(\s+)/).map((word, i) => {
    const cleanWord = word.toLowerCase().replace(/[.,?!]/g, "");
    const unaccented = removeAccents(cleanWord);

    if (COMMON_TYPOS[cleanWord]) {
      return (
        <span key={i} className="group relative inline-block">
          <span className="bg-red-100 text-red-800 border-b-2 border-red-400 font-medium px-0.5 rounded cursor-help transition-colors hover:bg-red-200">
            {word}
          </span>
          <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 w-max px-2 py-1 bg-red-800 text-white text-[10px] uppercase font-bold rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
            Gợi ý sửa: {COMMON_TYPOS[cleanWord]}
          </span>
        </span>
      );
    } else if (goodKeywords.includes(unaccented)) {
      return (
        <span key={i} className="group relative inline-block">
          <span className="bg-emerald-100 text-emerald-800 border-b-2 border-emerald-400 font-medium px-0.5 rounded cursor-help transition-colors hover:bg-emerald-200">
            {word}
          </span>
          <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 w-max px-2 py-1 bg-emerald-800 text-white text-[10px] uppercase font-bold rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
            ✨ Điểm sáng: Sử dụng từ ngữ hay
          </span>
        </span>
      );
    }
    return word;
  });
};

const EditableCard = ({
  label,
  value,
  onChange,
  themeConfig,
  minHeight = "80px",
  colorType = "default",
}: any) => {
  return (
    <div className="flex flex-col relative w-full group">
      <span className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-1">
        {label}
      </span>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full p-3 rounded-lg text-sm text-gray-800 border hover:border-blue-400 focus:outline-none focus:ring-2 focus:border-transparent transition-all overflow-y-auto custom-scrollbar shadow-sm bg-white font-medium`}
        style={{ minHeight, "--tw-ring-color": themeConfig.primary } as any}
      />
      <div className="absolute top-7 right-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        <PenLine size={12} className="text-gray-400" />
      </div>
    </div>
  );
};

export const AssessmentWorkspace: React.FC<AssessmentWorkspaceProps> = ({
  result,
  studentName,
  studentClass,
  essayContent,
  themeConfig,
  selectedImages,
  updateFeedback,
  updateScores,
  onSaveAndLock,
  onGoToPrint,
  docViewMode,
  previewZoom: defaultPreviewZoom,
  imgRotation: defaultImgRotation,
}) => {
  const [leftViewMode, setLeftViewMode] = useState<"image" | "text">(
    selectedImages.length > 0 ? "image" : "text",
  );
  const [previewZoom, setPreviewZoom] = useState(1);
  const [imgRotation, setImgRotation] = useState(0);

  const handleScoreChange = (type: keyof DetailedScore, value: string) => {
    if (!result.scores) return;
    const numVal = parseFloat(value) || 0;
    const newScores = { ...result.scores, [type]: numVal };
    newScores.total =
      Math.round(
        (newScores.part1 +
          newScores.part2 +
          newScores.part3) *
          100,
      ) / 100;
    updateScores(newScores);
  };

  const isPeriodic = result.assessmentType === "periodic";

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-50 overflow-hidden relative animate-fadeIn">
      {/* Split Workspace */}
      <div className="flex flex-1 h-full overflow-hidden pb-[70px] bg-slate-50 gap-1 p-1">
        {/* --- KHU VỰC 1: CỘT TRÁI - DỮ LIỆU BÀI LÀM (50%) --- */}
        <div className="w-1/2 flex flex-col bg-white rounded-l-xl shadow-lg border border-gray-200 overflow-hidden relative">
          {/* Liquid Tabs Header */}
          <div className="h-12 bg-gray-50/80 border-b border-gray-200 flex items-center px-2 shrink-0">
            <div className="bg-gray-200 p-1 rounded-lg flex items-center gap-1">
              <button
                onClick={() => setLeftViewMode("image")}
                className={`px-4 py-1.5 rounded-md text-xs font-bold uppercase transition-all flex items-center ${leftViewMode === "image" ? "bg-white shadow-sm text-gray-900" : "text-gray-500 hover:text-gray-700"}`}
              >
                <ImageIcon size={14} className="mr-1.5" /> Ảnh scan
              </button>
              <button
                onClick={() => setLeftViewMode("text")}
                className={`px-4 py-1.5 rounded-md text-xs font-bold uppercase transition-all flex items-center ${leftViewMode === "text" ? "bg-white shadow-sm text-gray-900" : "text-gray-500 hover:text-gray-700"}`}
              >
                <FileText size={14} className="mr-1.5" /> Văn bản AI OCR
              </button>
            </div>
            {leftViewMode === "image" && (
              <div className="ml-auto flex gap-1 bg-white p-1 rounded-md border border-gray-200 shadow-sm">
                <button
                  onClick={() => setPreviewZoom((z) => Math.max(0.5, z - 0.1))}
                  className="p-1 hover:bg-gray-100 rounded text-gray-600"
                >
                  <ZoomOut size={14} />
                </button>
                <span className="text-[10px] font-mono px-2 pt-0.5 font-bold text-gray-900">
                  {Math.round(previewZoom * 100)}%
                </span>
                <button
                  onClick={() => setPreviewZoom((z) => Math.min(2.5, z + 0.1))}
                  className="p-1 hover:bg-gray-100 rounded text-gray-600"
                >
                  <ZoomIn size={14} />
                </button>
                <div className="w-px bg-gray-200 mx-1"></div>
                <button
                  onClick={() => setImgRotation((r) => r + 90)}
                  className="p-1 hover:bg-gray-100 rounded text-gray-600"
                >
                  <RotateCw size={14} />
                </button>
              </div>
            )}
          </div>

          {/* Content Display */}
          <div className="flex-1 overflow-y-auto custom-scrollbar relative bg-slate-50">
            {leftViewMode === "image" ? (
              <div className="p-8 flex flex-col gap-6 items-center min-h-full">
                {selectedImages.length > 0 ? (
                  selectedImages.map((img) => (
                    <div
                      key={img.id}
                      className="transition-transform duration-300 ease-out shadow-md origin-top"
                      style={{
                        transform: `scale(${previewZoom}) rotate(${imgRotation}deg)`,
                      }}
                    >
                      <img
                        src={img.preview}
                        className="max-w-full h-auto block rounded bg-white border border-gray-300"
                      />
                    </div>
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center text-gray-400 mt-20 p-8 border-2 border-dashed border-gray-200 rounded-xl bg-white max-w-sm w-full">
                    <ImageIcon size={48} className="mb-4 opacity-50" />
                    <p className="font-medium text-sm">Chưa có ảnh scan gốc</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="p-8 pb-32">
                <div className="bg-white p-10 rounded-xl shadow-sm border border-gray-200 font-['Times_New_Roman'] leading-[2.5] text-lg text-gray-900 relative">
                  {/* Markers */}
                  {result.structure_analysis?.has_intro && (
                    <div className="absolute left-0 top-10 transform -translate-x-full pr-4 text-[10px] text-gray-400 font-bold uppercase tracking-widest text-right whitespace-nowrap">
                      <span className="text-gray-300 mr-2 text-lg leading-none">
                        {"{"}
                      </span>
                      Mở bài
                    </div>
                  )}

                  {/* Text Content */}
                  {checkSpellingWithHighlights(
                    result.corrected_text ||
                      essayContent ||
                      "Chưa có nội dung.",
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* --- KHU VỰC 2: CỘT PHẢI - AI ĐÁNH GIÁ (50%) --- */}
        <div className="w-1/2 flex flex-col bg-[#fdfdfd] rounded-r-xl shadow-lg border-t border-r border-b border-gray-200 overflow-hidden relative z-20">
          <div className="h-12 bg-white flex items-center px-4 border-b border-gray-200 shrink-0 justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: themeConfig.primary }}></div>
              <span className="text-xs font-black uppercase tracking-widest text-gray-900">
                Kết quả đánh giá AI
              </span>
            </div>
            <div className="px-3 py-1 rounded text-[10px] font-bold uppercase border" style={{ backgroundColor: themeConfig.secondary, color: themeConfig.primary, borderColor: themeConfig.border }}>
              Trợ lý chấm tự động
            </div>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-6">
            {/* Card 1: Điểm số */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="bg-gray-50 border-b border-gray-200 px-4 py-2 opacity-80 uppercase text-[10px] font-black text-gray-600 flex items-center">
                <Target size={12} className="mr-1.5" /> Bảng Điểm Ma Trận
              </div>
              <div className="p-4">
                <div className="flex justify-between items-center mb-4 pb-4 border-b border-dashed border-gray-200">
                  <span className="text-2xl font-black text-gray-900">
                    {isPeriodic ? "ĐIỂM ĐÁNH GIÁ" : "KẾT QUẢ ĐẠT"}
                  </span>
                  <div
                    className="text-4xl font-black"
                    style={{ color: themeConfig.primary }}
                  >
                    {result.scores?.total || 0}
                    <span className="text-xl text-gray-400 ml-1">
                      /{isPeriodic ? result.maxScore : "10"}
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {Object.entries({
                    part1: "BỐ CỤC",
                    part2: "SÁNG TẠO",
                    part3: "DIỄN ĐẠT",
                  }).map(([key, label]) => (
                    <div
                      key={key}
                      className="bg-gray-50 rounded-lg p-3 border border-gray-100 flex justify-between items-center transition hover:border-gray-300 group"
                    >
                      <div>
                        <div className="text-[10px] font-bold text-gray-500 mb-1">
                          {label}
                        </div>
                        {/* Small detail text mimicking AI reasons */}
                        <div className="text-[9px] text-gray-400 leading-tight pr-2">
                          Chấm điểm dựa trên Rubric chuẩn
                        </div>
                      </div>
                      <input
                        type="number"
                        step="0.25"
                        value={(result.scores as any)?.[key] || 0}
                        onChange={(e) =>
                          handleScoreChange(
                            key as keyof DetailedScore,
                            e.target.value,
                          )
                        }
                        className="w-16 h-10 text-center font-bold text-lg bg-white border border-gray-300 rounded text-gray-900 focus:outline-none focus:ring-2 focus:border-transparent transition"
                        style={
                          { "--tw-ring-color": themeConfig.primary } as any
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Card 2: Lời Phê Sư Phạm */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="border-b px-4 py-2 opacity-90 uppercase text-[10px] font-black flex items-center" style={{ backgroundColor: themeConfig.secondary, color: themeConfig.primary, borderColor: themeConfig.border }}>
                <Lightbulb size={12} className="mr-1.5" /> Lời Phê Sư Phạm
                (Editable)
              </div>
              <div className="p-4 space-y-4">
                <EditableCard
                  label="🌟 Điểm sáng (Ưu điểm)"
                  value={result.teacher_feedback?.praise || ""}
                  onChange={(v: string) => updateFeedback("praise", v)}
                  themeConfig={themeConfig}
                />
                <EditableCard
                  label="💡 Điểm cần cố gắng (Tồn tại)"
                  value={result.teacher_feedback?.improvement || ""}
                  onChange={(v: string) => updateFeedback("improvement", v)}
                  themeConfig={themeConfig}
                />
                <EditableCard
                  label="🎯 Định hướng khắc phục"
                  value={result.teacher_feedback?.general_comment || ""}
                  onChange={(v: string) => updateFeedback("general_comment", v)}
                  themeConfig={themeConfig}
                  minHeight="100px"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- KHU VỰC 3: THANH TÁC VỤ ĐÁY - QUYỀN LỰC GIÁO VIÊN --- */}
      <div className="absolute bottom-0 left-0 right-0 h-[70px] bg-white border-t border-gray-200 shadow-[0_-5px_25px_rgba(0,0,0,0.05)] z-30 flex items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 pr-4 border-r border-gray-200">
            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 font-bold uppercase">
              {studentName.charAt(0)}
            </div>
            <div>
              <div className="text-sm font-bold text-gray-900">
                {studentName}
              </div>
              <div className="text-[10px] text-gray-500">
                {studentClass} • Lần duyệt cuối:{" "}
                {new Date().toLocaleTimeString("vi-VN")}
              </div>
            </div>
          </div>
          <span className="text-xs text-gray-500 flex items-center italic">
            <CheckCircle size={14} className="text-green-500 mr-1.5" /> Hệ thống
            đã tự động lưu nháp
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              onSaveAndLock();
            }}
            className="px-6 h-11 rounded-lg border-2 border-slate-200 text-slate-700 font-bold text-xs uppercase hover:bg-slate-50 transition-all flex items-center shadow-sm"
          >
            <Save size={16} className="mr-2 text-slate-400" /> Lưu Nháp Lại
          </button>

          <button
            onClick={() => {
              onSaveAndLock();
              onGoToPrint();
            }}
            className="px-8 h-11 rounded-lg text-white font-black text-xs uppercase shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all flex items-center transform hover:-translate-y-0.5 active:scale-95 relative overflow-hidden group bg-gradient-to-r from-emerald-500 to-teal-600"
          >
            {/* Subtle shine effect */}
            <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

            <span className="relative z-10 flex items-center">
              ✨ LƯU & XUẤT PHIẾU ĐÁNH GIÁ
            </span>
          </button>
        </div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
                @keyframes shimmer {
                    100% { transform: translateX(100%); }
                }
            `,
        }}
      />
    </div>
  );
};
