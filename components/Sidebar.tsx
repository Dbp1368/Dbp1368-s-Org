import React, { useState } from "react";
import {
  Users,
  Settings,
  Download,
  Upload,
  UploadCloud,
  Save,
  ListChecks,
  CheckCircle,
  FileText,
  RotateCcw,
  Trash2,
  ShieldCheck,
  Lock,
  Unlock,
  KeyRound,
  AlertTriangle,
  Zap,
  RotateCw,
} from "lucide-react";
import { ThemeConfig, SavedRecord } from "../types";

interface SidebarProps {
  studentList: string[];
  rawStudentList: string;
  setRawStudentList: (val: string) => void;
  showClassSettings: boolean;
  setShowClassSettings: (val: boolean) => void;
  savedEvaluations: SavedRecord[];
  selectedStudentIndex: number;
  selectStudent: (idx: number) => void;
  studentClass: string;
  schoolName: string;
  handleUpdateStudentList: () => void;
  handleExportData: () => void;
  handleImportData: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleResetData: () => void;
  themeConfig: ThemeConfig;
  stats: { total: number; graded: number; degGood: string; degAvg: string };
  isIdentityLocked: boolean;
  setIsIdentityLocked: (val: boolean) => void;
  adminPin: string;
  setAdminPin: (val: string) => void;
  usageLimit: number;
  setUsageLimit: (val: number) => void;
  usageCount: number;
  setUsageCount: (val: number) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  studentList,
  rawStudentList,
  setRawStudentList,
  showClassSettings,
  setShowClassSettings,
  savedEvaluations,
  selectedStudentIndex,
  selectStudent,
  handleUpdateStudentList,
  handleExportData,
  handleImportData,
  handleResetData,
  themeConfig,
  stats,
  isIdentityLocked,
  setIsIdentityLocked,
  adminPin,
  setAdminPin,
  usageLimit,
  setUsageLimit,
  usageCount,
  setUsageCount,
}) => {
  const [settingsTab, setSettingsTab] = useState<
    "list" | "export" | "import" | "admin"
  >("list");
  const [filterMode, setFilterMode] = useState<"all" | "pending" | "graded">(
    "all",
  );

  // Admin Panel State
  const [inputPin, setInputPin] = useState("");
  const [newPin, setNewPin] = useState("");
  const [pinError, setPinError] = useState("");

  const TabButton = ({
    tab,
    icon: Icon,
    label,
  }: {
    tab: string;
    icon: any;
    label: string;
  }) => (
    <button
      onClick={() => {
        setSettingsTab(tab as any);
        setInputPin("");
        setPinError("");
      }}
      className={`flex items-center justify-center flex-1 py-1.5 text-xs font-bold rounded-lg transition-colors ${settingsTab === tab ? "text-white shadow-md" : "bg-white text-gray-900 hover:bg-gray-100 border"}`}
      style={{
        backgroundColor: settingsTab === tab ? themeConfig.primary : undefined,
      }}
    >
      <Icon size={14} className="mr-2" /> {label}
    </button>
  );

  const handleToggleLock = () => {
    setPinError("");
    if (isIdentityLocked) {
      // Unlocking
      if (inputPin === adminPin) {
        setIsIdentityLocked(false);
        setInputPin("");
      } else {
        setPinError("Mã PIN không đúng!");
      }
    } else {
      // Locking
      if (newPin.length >= 4) {
        setAdminPin(newPin); // Update pin if user typed something new
      }
      setIsIdentityLocked(true);
      setNewPin("");
      setInputPin("");
    }
  };

  const pendingCount = stats.total - stats.graded;
  const progressPercentage =
    stats.total > 0 ? Math.round((stats.graded / stats.total) * 100) : 0;

  return (
    <aside className="w-1/5 flex flex-col z-10 h-full shadow-xl rounded-xl overflow-hidden bg-white border border-gray-200 transition-all duration-300 relative">
      {/* Top Header */}
      <div className="flex flex-col border-b border-gray-200 bg-white flex-shrink-0">
        <div
          className="h-12 px-4 flex justify-between items-center text-white shrink-0"
          style={{ backgroundColor: themeConfig.primary }}
        >
          <div className="font-bold text-sm flex items-center uppercase">
            <Users size={16} className="mr-2" /> DANH SÁCH HỌC SINH
          </div>
        </div>

        {/* Action Buttons Area */}
        {!showClassSettings && (
          <>
            <div
              className="px-2 pt-2 pb-1 gap-2 grid grid-cols-2"
              style={{ backgroundColor: themeConfig.secondary }}
            >
              <button
                onClick={() => setShowClassSettings(true)}
                className="w-full flex items-center justify-center px-2 py-4 bg-white border rounded-lg shadow-sm text-xs font-bold transition hover:bg-gray-50 truncate hover:shadow-md"
                style={{
                  color: themeConfig.primary,
                  borderColor: themeConfig.border,
                }}
                title="Chỉnh sửa hồ sơ lớp"
              >
                <Settings size={16} className="mr-1.5 flex-shrink-0" /> NHẬP
                DANH SÁCH
              </button>
              <button
                onClick={handleResetData}
                className="w-full flex items-center justify-center px-2 py-4 bg-white border border-gray-200 rounded-lg shadow-sm text-xs font-bold cursor-pointer transition hover:opacity-100 truncate text-gray-900 hover:text-red-600 hover:border-red-200 hover:bg-red-50 hover:shadow-md"
                title="Làm sạch danh sách khi dán nhầm"
              >
                <Trash2 size={16} className="mr-1.5 flex-shrink-0" /> XÓA DANH
                SÁCH
              </button>
            </div>

            {/* Filter Tabs */}
            <div
              className="flex gap-2 px-2 py-2 border-b border-gray-200 shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)]"
              style={{
                backgroundColor: themeConfig.secondary,
                borderColor: themeConfig.border,
              }}
            >
              <button
                onClick={() =>
                  setFilterMode(filterMode === "pending" ? "all" : "pending")
                }
                className={`flex-1 py-1.5 px-1 rounded-xl border flex items-center justify-center transition-all shadow-sm group ${filterMode === "pending" ? "shadow-md font-bold transform scale-[1.02]" : "bg-white border-gray-200 text-gray-900 hover:shadow hover:text-gray-900"}`}
                style={{
                  backgroundColor: "white",
                  borderColor:
                    filterMode === "pending" ? themeConfig.primary : undefined,
                  color:
                    filterMode === "pending" ? themeConfig.primary : undefined,
                }}
              >
                <div
                  className="w-2 h-2 rounded-full mr-1.5 transition-colors"
                  style={{
                    backgroundColor:
                      filterMode === "pending"
                        ? themeConfig.primary
                        : "#d1d5db",
                  }}
                ></div>
                <span
                  className="text-[10px] font-bold uppercase truncate"
                  style={{
                    color:
                      filterMode === "pending"
                        ? themeConfig.primary
                        : undefined,
                  }}
                >
                  Chưa chấm ({pendingCount})
                </span>
              </button>
              <button
                onClick={() =>
                  setFilterMode(filterMode === "graded" ? "all" : "graded")
                }
                className={`flex-1 py-1.5 px-1 rounded-xl border flex items-center justify-center transition-all shadow-sm group ${filterMode === "graded" ? "shadow-md font-bold transform scale-[1.02]" : "bg-white border-gray-200 text-gray-900 hover:shadow hover:text-gray-900"}`}
                style={{
                  backgroundColor: "white",
                  borderColor:
                    filterMode === "graded" ? themeConfig.primary : undefined,
                  color:
                    filterMode === "graded" ? themeConfig.primary : undefined,
                }}
              >
                <div
                  className="w-2 h-2 rounded-full mr-1.5 transition-colors"
                  style={{
                    backgroundColor:
                      filterMode === "graded" ? themeConfig.primary : "#d1d5db",
                  }}
                ></div>
                <span
                  className="text-[10px] font-bold uppercase truncate"
                  style={{
                    color:
                      filterMode === "graded" ? themeConfig.primary : undefined,
                  }}
                >
                  Đã chấm ({stats.graded})
                </span>
              </button>
            </div>
          </>
        )}
      </div>

      {/* Main List / Settings Area */}
      <div className="flex-1 bg-slate-200 border-gray-300 relative overflow-hidden flex flex-col shadow-inner mb-auto">
        {showClassSettings && (
          <div className="absolute inset-0 bg-white z-20 p-4 flex flex-col animate-fadeIn">
            <div className="flex space-x-2 mb-4 p-1 bg-gray-50 rounded-lg shadow-inner shrink-0">
              <TabButton tab="list" icon={ListChecks} label="Danh sách" />
              <TabButton tab="export" icon={Download} label="Xuất" />
              <TabButton tab="import" icon={Upload} label="Nạp" />
              <TabButton tab="admin" icon={ShieldCheck} label="Quản trị" />
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar">
              {settingsTab === "list" && (
                <>
                  <div className="mb-2 p-2 bg-green-50 border border-green-200 rounded text-xs text-green-700 font-bold flex items-center">
                    <CheckCircle size={12} className="mr-1" /> Hồ sơ lớp được
                    lưu tự động.
                  </div>
                  <textarea
                    className="w-full h-full min-h-[300px] p-4 border rounded-lg text-base mb-2 resize-none outline-none shadow-inner leading-relaxed focus:ring-2 focus:ring-blue-500 text-gray-900 bg-white font-['Times_New_Roman']"
                    placeholder="Dán danh sách HỌC SINH vào đây (Mỗi dòng một tên)..."
                    value={rawStudentList}
                    onChange={(e) => setRawStudentList(e.target.value)}
                  ></textarea>
                </>
              )}
              {settingsTab === "export" && (
                <div className="space-y-4 p-4 border rounded-lg bg-white shadow-sm">
                  <h3 className="text-xs font-bold text-gray-900 uppercase flex items-center">
                    <Download size={12} className="mr-1" /> Xuất dữ liệu (Sao
                    lưu)
                  </h3>
                  <button
                    onClick={handleExportData}
                    className="w-full py-3 rounded-lg text-sm font-bold shadow-lg text-white"
                    style={{ backgroundColor: themeConfig.primary }}
                  >
                    <Download size={18} className="mr-2 inline" /> TẢI XUỐNG
                  </button>
                </div>
              )}
              {settingsTab === "import" && (
                <div className="space-y-4 p-4 border rounded-lg bg-white shadow-sm">
                  <h3 className="text-xs font-bold text-gray-900 uppercase flex items-center">
                    <Upload size={12} className="mr-1" /> Nhập dữ liệu (Khôi
                    phục)
                  </h3>
                  <label className="flex flex-col items-center justify-center w-full px-3 py-5 bg-white border-2 border-dashed border-red-300 rounded-lg text-red-600 cursor-pointer hover:bg-red-50 transition shadow-lg">
                    <UploadCloud size={24} className="mb-2" />
                    <span className="text-sm font-bold">CHỌN FILE .JSON</span>
                    <input
                      type="file"
                      accept=".json"
                      className="hidden"
                      onChange={handleImportData}
                    />
                  </label>
                </div>
              )}
              {settingsTab === "admin" && (
                <div className="space-y-4 p-4 border rounded-lg bg-white shadow-sm">
                  <div
                    className={`p-3 rounded-lg flex items-center gap-3 ${isIdentityLocked ? "bg-red-50 border border-red-200" : "bg-green-50 border border-green-200"}`}
                  >
                    {isIdentityLocked ? (
                      <Lock size={24} className="text-red-500" />
                    ) : (
                      <Unlock size={24} className="text-green-500" />
                    )}
                    <div>
                      <div
                        className={`font-black uppercase text-sm ${isIdentityLocked ? "text-red-700" : "text-green-700"}`}
                      >
                        {isIdentityLocked ? "CHẾ ĐỘ KHÓA" : "CHẾ ĐỘ CHỈNH SỬA"}
                      </div>
                      <div className="text-xs text-gray-900">
                        {isIdentityLocked
                          ? "Thông tin Trường/Lớp không thể thay đổi."
                          : "Cho phép chỉnh sửa mọi thông tin."}
                      </div>
                    </div>
                  </div>

                  <div className="pt-2">
                    {isIdentityLocked ? (
                      <div className="space-y-3">
                        <label className="block text-xs font-bold text-gray-900 uppercase">
                          Nhập mã PIN để mở khóa:
                        </label>
                        <div className="relative">
                          <input
                            type="password"
                            maxLength={6}
                            value={inputPin}
                            onChange={(e) => setInputPin(e.target.value)}
                            placeholder="••••••"
                            className="w-full p-2 pl-9 border rounded-lg font-mono tracking-widest text-center focus:ring-2 focus:ring-red-500 outline-none text-gray-900"
                          />
                          <KeyRound
                            size={16}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 opacity-50"
                          />
                        </div>
                        {pinError && (
                          <div className="text-xs font-bold text-red-500 animate-pulse flex items-center">
                            <AlertTriangle size={12} className="mr-1" />{" "}
                            {pinError}
                          </div>
                        )}
                        <button
                          onClick={handleToggleLock}
                          disabled={!inputPin}
                          className="w-full py-3 rounded-lg text-sm font-bold shadow text-white bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
                        >
                          MỞ KHÓA
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {/* Usage Limit Config - Only visible when Unlocked */}
                        <div className="bg-orange-50 p-3 rounded-lg border border-orange-100">
                          <label className="block text-xs font-black text-orange-700 uppercase mb-2 flex items-center">
                            <Zap size={14} className="mr-1.5" /> Quản lý lượt sử
                            dụng
                          </label>
                          <div className="space-y-3">
                            <div>
                              <label className="text-[10px] font-bold text-gray-900 uppercase block mb-1">
                                Giới hạn số lần chấm:
                              </label>
                              <input
                                type="number"
                                min="1"
                                value={usageLimit}
                                onChange={(e) =>
                                  setUsageLimit(Number(e.target.value))
                                }
                                className="w-full p-2 border border-orange-200 rounded text-center font-bold text-orange-800 focus:outline-none focus:ring-2 focus:ring-orange-500"
                              />
                            </div>
                            <div className="flex justify-between items-center text-xs bg-white p-2 rounded border border-orange-100">
                              <span className="text-gray-900 font-bold">
                                Đã dùng:
                              </span>
                              <span className="font-mono font-black text-lg text-orange-600">
                                {usageCount}
                              </span>
                            </div>
                            <button
                              onClick={() => {
                                if (
                                  window.confirm("Đặt lại số lượt dùng về 0?")
                                )
                                  setUsageCount(0);
                              }}
                              className="w-full py-1.5 rounded bg-white border border-orange-300 text-orange-700 text-xs font-bold hover:bg-orange-100 flex items-center justify-center"
                            >
                              <RotateCw size={12} className="mr-1.5" /> Đặt lại
                              về 0
                            </button>
                          </div>
                        </div>

                        <hr className="border-gray-100" />

                        <div className="space-y-3">
                          <div className="p-3 rounded text-xs leading-relaxed" style={{ backgroundColor: themeConfig.secondary, color: themeConfig.primary }}>
                            💡 <b>Gợi ý:</b> Khóa thông tin trước khi chuyển máy
                            cho người khác để tránh bị thay đổi tên Trường, Lớp,
                            Giáo viên.
                          </div>
                          <label className="block text-xs font-bold text-gray-900 uppercase">
                            Thiết lập mã PIN mới (Tùy chọn):
                          </label>
                          <input
                            type="text"
                            maxLength={6}
                            value={newPin}
                            onChange={(e) => setNewPin(e.target.value)}
                            placeholder={adminPin || "0000"}
                            className="w-full p-2 border rounded-lg font-mono tracking-widest text-center focus:ring-2 focus:ring-green-500 outline-none text-gray-900"
                          />
                          <button
                            onClick={handleToggleLock}
                            className="w-full py-3 rounded-lg text-sm font-bold shadow text-white bg-green-600 hover:bg-green-700 transition"
                          >
                            KHÓA THÔNG TIN
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {settingsTab === "list" && (
              <button
                onClick={handleUpdateStudentList}
                className="mt-4 w-full py-2.5 rounded text-sm font-bold shadow-lg text-white hover:opacity-90 transition"
                style={{ backgroundColor: themeConfig.primary }}
              >
                CẬP NHẬT & ĐÓNG
              </button>
            )}
            {settingsTab !== "list" && (
              <button
                onClick={() => setShowClassSettings(false)}
                className="mt-4 w-full py-2.5 rounded text-sm font-bold border hover:bg-gray-50 transition text-gray-900"
              >
                ĐÓNG
              </button>
            )}
          </div>
        )}

        <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-1.5 bg-slate-50">
          {studentList.length === 0 && !showClassSettings && (
            <div className="flex flex-col items-center justify-center h-40 text-gray-500 text-sm italic p-4 text-center">
              Chưa có dữ liệu lớp học. <br />
              Vui lòng bấm "Chỉnh sửa hồ sơ lớp" để thêm học sinh.
            </div>
          )}
          {studentList.map((student, idx) => {
            const record = savedEvaluations.find(
              (r) =>
                r.studentName.toLowerCase().trim() ===
                student.toLowerCase().trim(),
            );
            const isGraded = !!record;

            // Filter Logic
            if (filterMode === "pending" && isGraded) return null;
            if (filterMode === "graded" && !isGraded) return null;

            const isSelected = selectedStudentIndex === idx;

            return (
              <div
                key={idx}
                onClick={() => selectStudent(idx)}
                className={`px-3 py-3 cursor-pointer rounded-lg border-l-4 flex items-center justify-between transition-all ${isSelected ? "item-active shadow-md scale-[1.02]" : isGraded ? "bg-green-50 border-l-green-500 opacity-80" : "bg-white hover:bg-gray-100"}`}
                style={{
                  backgroundColor: isSelected
                    ? themeConfig.secondary
                    : undefined,
                  color: isSelected ? themeConfig.primary : undefined,
                  borderColor: isSelected
                    ? themeConfig.primary
                    : isGraded
                      ? undefined
                      : themeConfig.border,
                }}
              >
                <span
                  className={`text-sm font-bold truncate pr-2 ${isSelected ? "" : "text-gray-900"}`}
                >
                  {idx + 1}. {student}
                </span>
                <div className="flex items-center space-x-2">
                  {isGraded && record?.result?.scores?.total !== undefined && (
                    <span
                      className={`text-xs font-extrabold px-1.5 py-0.5 rounded border ${isSelected ? "bg-white border-transparent" : "bg-green-100 text-green-700 border-green-300"}`}
                    >
                      {record.result.scores.total}
                    </span>
                  )}
                  {isGraded ? (
                    <CheckCircle
                      size={16}
                      className={isSelected ? "" : "text-green-500"}
                    />
                  ) : (
                    <div className="w-3.5 h-3.5 rounded-full border border-gray-300"></div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div
        className="border-t border-gray-300 h-10 px-3 flex items-center justify-between z-20 shadow-[0_-2px_5px_rgba(0,0,0,0.05)] flex-shrink-0"
        style={{ backgroundColor: themeConfig.primary, color: "white" }}
      >
        <div className="flex items-center gap-1">
          <span className="text-[10px] text-white/80 font-extrabold uppercase tracking-widest">
            Tổng:
          </span>
          <span className="text-xs font-black text-white">
            {studentList.length} <span className="text-[9px]">HS</span>
          </span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-[10px] text-white/80 font-extrabold uppercase tracking-widest">
            Tiến độ:
          </span>
          <span className="text-xs font-black text-white">
            {progressPercentage}%
          </span>
        </div>
      </div>
    </aside>
  );
};
