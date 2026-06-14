import React, { useState, useEffect } from "react";
import {
  X,
  BookOpen,
  CheckCircle,
  XCircle,
  Search,
  Scale,
  ShieldCheck,
  AlertOctagon,
  GraduationCap,
} from "lucide-react";
import { ThemeConfig } from "../types";
import { CURRICULUM_DATA, CurriculumStandard } from "../data/curriculum";
import { analyzeCompliance } from "../services/geminiService";

interface StandardsModalProps {
  isOpen: boolean;
  onClose: () => void;
  themeConfig: ThemeConfig;
  essayContent: string;
  studentName: string;
}

export const StandardsModal: React.FC<StandardsModalProps> = ({
  isOpen,
  onClose,
  themeConfig,
  essayContent,
  studentName,
}) => {
  const [selectedGenre, setSelectedGenre] = useState("");
  const [currentStandard, setCurrentStandard] =
    useState<CurriculumStandard | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);

  // Derive unique grades and genres
  const genres = Array.from(new Set(CURRICULUM_DATA.map((d) => d.genre)));

  useEffect(() => {
    // Reset selection when grade changes
    if (genres.length > 0 && !genres.includes(selectedGenre))
      setSelectedGenre(genres[0]);
  }, [genres, selectedGenre]);

  useEffect(() => {
    const found = CURRICULUM_DATA.find((d) => d.genre === selectedGenre);
    setCurrentStandard(found || null);
    setAnalysisResult(null); // Reset analysis when standards change
  }, [selectedGenre]);

  const handleAudit = async () => {
    if (!currentStandard || !essayContent) return;
    setIsAnalyzing(true);
    try {
      const result = await analyzeCompliance(
        essayContent,
        currentStandard.standard_requirements,
        currentStandard.advanced_requirements,
      );
      setAnalysisResult(result);
    } catch (error) {
      alert("Lỗi phân tích: " + error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white w-full max-w-6xl h-[90vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-200">
        {/* HEADER */}
        <div
          className="px-6 py-4 border-b flex justify-between items-center text-white"
          style={{ backgroundColor: themeConfig.primary }}
        >
          <div className="flex items-center gap-3">
            <ShieldCheck size={28} />
            <div>
              <h2 className="text-xl font-black uppercase tracking-wide">
                THẨM ĐỊNH CHUẨN GDPT 2018
              </h2>
              <p className="text-xs text-white/80 font-medium">
                Hệ thống đối chiếu Yêu cầu cần đạt & Yêu cầu nâng cao
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-full transition"
          >
            <X size={24} />
          </button>
        </div>

        {/* BODY */}
        <div className="flex-1 flex overflow-hidden">
          {/* LEFT: CONFIG & STANDARDS */}
          <div className="w-1/3 bg-slate-50 border-r border-gray-200 flex flex-col overflow-y-auto p-5">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 mb-6">
              <h3 className="text-xs font-extrabold text-gray-500 uppercase mb-3 flex items-center">
                <Search size={14} className="mr-1.5" /> Bộ Lọc Tiêu Chuẩn
              </h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Thể loại / Phân môn
                  </label>
                  <select
                    className="w-full p-2 border rounded-lg text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none"
                    value={selectedGenre}
                    onChange={(e) => setSelectedGenre(e.target.value)}
                  >
                    {genres.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* QUY TẮC PHÂN BỔ ĐIỂM */}
            <div className="border p-4 rounded-xl shadow-sm mb-6" style={{ backgroundColor: themeConfig.secondary, borderColor: themeConfig.border }}>
              <h4 className="text-xs font-black uppercase mb-3 flex items-center" style={{ color: themeConfig.primary }}>
                <Scale size={14} className="mr-1.5" /> THANG ĐIỂM 5.0 (QUY ĐỊNH
                CHUNG)
              </h4>
              <div className="space-y-3 text-sm text-gray-700">
                <div className="flex gap-2 items-start">
                  <span className="font-bold w-16 shrink-0" style={{ color: themeConfig.primary }}>
                    1.0 đ
                  </span>
                  <p>
                    <strong>Trình bày & Chính tả:</strong> Mỗi lỗi chính tả trừ
                    0,05đ. Lỗi ngữ pháp nặng trừ 0,1đ. Tối thiểu 0 điểm cơ bản.
                  </p>
                </div>
                <div className="flex gap-2 items-start">
                  <span className="font-bold w-16 shrink-0" style={{ color: themeConfig.primary }}>
                    4.0 đ
                  </span>
                  <p>
                    <strong>Nội dung & Triển khai:</strong> Đánh giá theo đặc
                    thù từng thể loại. (VD: Mở 0,75đ, Thân 2,5đ, Kết 0,75đ).
                  </p>
                </div>
                <div className="pt-2 border-t border-blue-200 mt-2">
                  <p className="text-xs italic text-gray-600 font-medium">
                    *AI sẽ tự động tính toán tổng điểm (Tối đa 5.0) dựa trên
                    công thức phạt lỗi quy chuẩn.
                  </p>
                </div>
              </div>
            </div>

            {currentStandard ? (
              <div className="space-y-6">
                {/* Standard Req */}
                <div className="relative">
                  <div className="absolute -left-3 top-0 bottom-0 w-1 rounded-full" style={{ backgroundColor: themeConfig.primary }}></div>
                  <h4 className="text-sm font-black uppercase mb-2 flex items-center" style={{ color: themeConfig.primary }}>
                    <GraduationCap size={16} className="mr-2" /> Yêu cầu cần đạt
                  </h4>
                  <ul className="space-y-2">
                    {currentStandard.standard_requirements.map((req, i) => (
                      <li
                        key={i}
                        className="text-sm text-gray-700 bg-white p-2 rounded border border-blue-100 shadow-sm flex items-start"
                      >
                        <div className="w-1.5 h-1.5 rounded-full mt-1.5 mr-2 shrink-0" style={{ backgroundColor: themeConfig.primary }}></div>
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Advanced Req */}
                <div className="relative">
                  <div className="absolute -left-3 top-0 bottom-0 w-1 rounded-full" style={{ backgroundColor: themeConfig.primary }}></div>
                  <h4 className="text-sm font-black uppercase mb-2 flex items-center" style={{ color: themeConfig.primary }}>
                    <SparklesIcon size={16} className="mr-2" /> Yêu cầu nâng cao
                  </h4>
                  <ul className="space-y-2">
                    {currentStandard.advanced_requirements.map((req, i) => (
                      <li
                        key={i}
                        className="text-sm text-gray-700 bg-white p-2 rounded border shadow-sm flex items-start" style={{ borderColor: themeConfig.border }}
                      >
                        <div className="w-1.5 h-1.5 rounded-full mt-1.5 mr-2 shrink-0" style={{ backgroundColor: themeConfig.primary }}></div>
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="text-center text-gray-400 italic text-sm mt-10">
                Chưa có dữ liệu cho lựa chọn này.
              </div>
            )}
          </div>

          {/* RIGHT: COMPARISON AREA */}
          <div className="w-2/3 bg-white flex flex-col h-full relative">
            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Student Essay Section */}
              <div className="bg-gray-50 p-6 rounded-xl border border-dashed border-gray-300">
                <h3 className="text-sm font-bold text-gray-500 uppercase mb-3">
                  Bài làm của:{" "}
                  <span className="text-gray-900 font-black text-lg ml-1">
                    {studentName || "Chưa chọn học sinh"}
                  </span>
                </h3>
                <div className="text-base text-gray-800 leading-relaxed font-serif whitespace-pre-wrap">
                  {essayContent || (
                    <span className="text-gray-400 italic">Trống...</span>
                  )}
                </div>
              </div>

              {/* Analysis Result Section */}
              {analysisResult && (
                <div className="animate-fadeIn space-y-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Scale size={24} className="text-green-600" />
                    <h3 className="text-lg font-black text-gray-800 uppercase">
                      KẾT QUẢ THẨM ĐỊNH TỰ ĐỘNG
                    </h3>
                  </div>

                  {/* Standard Table */}
                  <div className="border rounded-lg overflow-hidden">
                    <table className="w-full text-sm">
                      <thead className="font-bold uppercase" style={{ backgroundColor: themeConfig.secondary, color: themeConfig.primary }}>
                        <tr>
                          <th className="p-3 text-left">
                            Tiêu chí Yêu cầu cần đạt
                          </th>
                          <th className="p-3 w-24 text-center">Trạng thái</th>
                          <th className="p-3 text-left">Minh chứng</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {analysisResult.standard_check.map(
                          (item: any, idx: number) => (
                            <tr key={idx} className="hover:bg-gray-50">
                              <td className="p-3 font-medium text-gray-700">
                                {item.criteria}
                              </td>
                              <td className="p-3 text-center">
                                {item.status.toLowerCase().includes("không") ? (
                                  <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-bold">
                                    KHÔNG ĐẠT
                                  </span>
                                ) : (
                                  <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-bold">
                                    ĐẠT
                                  </span>
                                )}
                              </td>
                              <td className="p-3 text-gray-600 italic">
                                "{item.evidence}"
                              </td>
                            </tr>
                          ),
                        )}
                      </tbody>
                    </table>
                  </div>

                  {/* Advanced Table */}
                  <div className="border rounded-lg overflow-hidden">
                    <table className="w-full text-sm">
                      <thead className="font-bold uppercase" style={{ backgroundColor: themeConfig.secondary, color: themeConfig.primary }}>
                        <tr>
                          <th className="p-3 text-left">
                            Tiêu chí Yêu cầu nâng cao
                          </th>
                          <th className="p-3 w-24 text-center">Trạng thái</th>
                          <th className="p-3 text-left">Minh chứng</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {analysisResult.advanced_check.map(
                          (item: any, idx: number) => (
                            <tr key={idx} className="hover:bg-gray-50">
                              <td className="p-3 font-medium text-gray-700">
                                {item.criteria}
                              </td>
                              <td className="p-3 text-center">
                                {item.status.toLowerCase().includes("không") ? (
                                  <span className="px-2 py-1 bg-gray-100 text-gray-500 rounded text-xs font-bold">
                                    CHƯA ĐẠT
                                  </span>
                                ) : (
                                  <span className="px-2 py-1 rounded text-xs font-bold" style={{ backgroundColor: themeConfig.secondary, color: themeConfig.primary }}>
                                    ĐẠT
                                  </span>
                                )}
                              </td>
                              <td className="p-3 text-gray-600 italic">
                                "{item.evidence}"
                              </td>
                            </tr>
                          ),
                        )}
                      </tbody>
                    </table>
                  </div>

                  {/* Conclusion */}
                  <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg">
                    <h4 className="font-bold text-yellow-800 text-sm uppercase mb-1 flex items-center">
                      <AlertOctagon size={16} className="mr-2" /> Kết luận thẩm
                      định
                    </h4>
                    <p className="text-gray-800 text-sm leading-relaxed text-justify">
                      {analysisResult.conclusion}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Sticky Action Footer */}
            <div className="p-4 border-t border-gray-200 bg-white flex justify-end gap-3 z-10 shadow-[0_-5px_15px_rgba(0,0,0,0.05)]">
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-lg font-bold text-gray-500 hover:bg-gray-100 transition text-sm"
              >
                ĐÓNG
              </button>
              <button
                onClick={handleAudit}
                disabled={!essayContent || isAnalyzing}
                className="px-6 py-2 rounded-lg font-bold text-white shadow-lg transition transform hover:scale-105 active:scale-95 flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ backgroundColor: themeConfig.primary }}
              >
                {isAnalyzing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>{" "}
                    ĐANG QUÉT...
                  </>
                ) : (
                  <>
                    <Scale size={18} className="mr-2" /> AI THẨM ĐỊNH (AUDIT)
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper icon
const SparklesIcon = ({
  size,
  className,
}: {
  size: number;
  className?: string;
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L12 3Z" />
  </svg>
);
