import React, { useState } from "react";
import { createPortal } from "react-dom";
import { usePortalTarget } from "../hooks/usePortalTarget";
import { Users, CheckCircle, Trash2, ListChecks, Edit } from "lucide-react";
import { ThemeConfig, SavedRecord } from "../types";

import { NavigationSidebar } from "./NavigationSidebar";

interface StudentListViewProps {
  studentList: string[];
  rawStudentList: string;
  setRawStudentList: (val: string) => void;
  savedEvaluations: SavedRecord[];
  selectedStudentIndex: number;
  selectStudent: (idx: number) => void;
  handleUpdateStudentList: () => void;
  handleResetData: () => void;
  themeConfig: ThemeConfig;
  stats: { total: number; graded: number; degGood: string; degAvg: string };
  isIdentityLocked: boolean;
  activeNav?: number;
  setActiveNav?: (val: number) => void;
}

export const StudentListView: React.FC<StudentListViewProps> = ({
  studentList,
  rawStudentList,
  setRawStudentList,
  savedEvaluations,
  selectedStudentIndex,
  selectStudent,
  handleUpdateStudentList,
  handleResetData,
  themeConfig,
  stats,
  isIdentityLocked,
  activeNav,
  setActiveNav,
}) => {
  const [filterMode, setFilterMode] = useState<"all" | "pending" | "graded">(
    "all",
  );
  const [isEditingList, setIsEditingList] = useState(studentList.length === 0);

  React.useEffect(() => {
    if (studentList.length === 0) {
      setIsEditingList(true);
    }
  }, [studentList.length]);

  const onUpdateClick = () => {
    handleUpdateStudentList();
    if (rawStudentList.trim().length > 0) {
      setIsEditingList(false);
    }
  };

  const pendingCount = stats.total - stats.graded;
  const progressPercentage =
    stats.total > 0 ? Math.round((stats.graded / stats.total) * 100) : 0;

  const sidebarGroups = [
    {
      title: "QUẢN LÝ",
      items: [
        {
          id: "input",
          label: "Nhập danh sách",
          icon: ListChecks,
          isActive: isEditingList,
          onClick: () => setIsEditingList(true),
        },
        {
          id: "list",
          label: "Danh sách hiện tại",
          icon: Users,
          isActive: !isEditingList,
          onClick: () => setIsEditingList(false),
        },
      ],
    },
  ];

  const inputSidebarContent = isEditingList ? (
    <div className="w-full h-full flex flex-col gap-4 overflow-y-auto custom-scrollbar pb-20 pointer-events-auto">
      <div className="w-full flex flex-col bg-white rounded-xl overflow-hidden shrink-0 shadow-sm border" style={{ borderColor: themeConfig.border }}>
        <div className="p-3 border-b flex justify-between items-center" style={{ backgroundColor: themeConfig.secondary, borderColor: themeConfig.border }}>
          <h2 className="font-black text-[11px] uppercase flex items-center tracking-wide" style={{ color: themeConfig.primary }}>
            <ListChecks size={14} className="mr-2" /> Nhập danh sách
          </h2>
          {!isIdentityLocked && (
            <button
              onClick={handleResetData}
              className="px-2 py-1 flex items-center text-[10px] font-bold text-red-600 bg-white hover:bg-red-50 rounded transition shadow-sm border border-red-100"
            >
              <Trash2 size={12} className="mr-1" /> Làm sạch
            </button>
          )}
        </div>
        <div className="p-4 flex flex-col space-y-4">
          <div className="p-2 rounded text-xs leading-relaxed font-medium border" style={{ backgroundColor: themeConfig.secondary, color: themeConfig.primary, borderColor: themeConfig.border }}>
            Dán danh sách học sinh vào đây (Mỗi học sinh 1 dòng). Dữ liệu sẽ được lưu tự động.
          </div>
          <textarea
            className={`w-full min-h-[300px] p-3 border rounded-lg text-sm resize-none outline-none focus:ring-2 bg-gray-50 text-gray-900 ${isIdentityLocked ? "opacity-70" : "focus:bg-white"}`}
            style={
              {
                "--tw-ring-color": themeConfig.primary,
              } as React.CSSProperties
            }
            placeholder="Nguyễn Văn A&#10;Trần Thị B&#10;..."
            value={rawStudentList}
            onChange={(e) => setRawStudentList(e.target.value)}
            disabled={isIdentityLocked}
          ></textarea>
        </div>
      </div>
    </div>
  ) : undefined;

  const sidebarFooterContent = isEditingList ? (
    <button
      onClick={onUpdateClick}
      disabled={isIdentityLocked}
      className="w-full py-3 rounded-lg text-[12px] font-black uppercase text-white shadow-md transition-all hover:brightness-110 disabled:opacity-50 shrink-0"
      style={{ backgroundColor: themeConfig.primary }}
    >
      {isIdentityLocked ? "ĐÃ KHÓA THÔNG TIN" : "CẬP NHẬT DANH SÁCH"}
    </button>
  ) : undefined;

  const sidebarPortalTarget = usePortalTarget("sidebar-portal-target");

  return (
    <div className="flex-1 flex overflow-hidden h-full">
      {sidebarPortalTarget && createPortal(
        <NavigationSidebar
          groups={sidebarGroups}
          themeConfig={themeConfig}
          activeNav={activeNav}
          setActiveNav={setActiveNav}
          customSidebarContent={inputSidebarContent}
          sidebarFooter={sidebarFooterContent}
        />,
        sidebarPortalTarget
      )}
      <div className="flex-1 flex flex-col h-full bg-slate-50 overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 bg-white border-b border-gray-200">
          <h2 className="text-xl font-black uppercase text-gray-900 flex items-center">
            <Users className="mr-2" style={{ color: themeConfig.primary }} />{" "}
            Quản lý Danh sách Học Sinh
          </h2>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Right Col: Listing & Filter */}
          <div className="flex-1 flex flex-col p-4 bg-slate-50 transition-all duration-300 overflow-hidden">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-sm uppercase text-gray-700 flex items-center">
                Kết quả ({studentList.length})
                {!isEditingList && !isIdentityLocked && (
                  <button
                    onClick={() => setIsEditingList(true)}
                    className="ml-4 px-2.5 py-1.5 bg-white border shadow-sm hover:bg-gray-50 text-gray-800 rounded-md text-[11px] font-bold transition flex items-center"
                  >
                    <Edit size={12} className="mr-1.5 text-gray-500" /> Sửa danh
                    sách
                  </button>
                )}
              </h3>
              <div className="flex gap-2">
                <button
                  onClick={() => setFilterMode("all")}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition border ${filterMode === "all" ? "bg-white shadow-md" : "bg-transparent border-transparent text-gray-500 hover:bg-gray-200"}`}
                  style={{
                    borderColor:
                      filterMode === "all" ? themeConfig.border : "transparent",
                    color:
                      filterMode === "all" ? themeConfig.primary : undefined,
                  }}
                >
                  Tất cả
                </button>
                <button
                  onClick={() => setFilterMode("pending")}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition border flex items-center ${filterMode === "pending" ? "bg-white shadow-md text-gray-900" : "bg-transparent border-transparent text-gray-500 hover:bg-gray-200"}`}
                  style={{
                    borderColor:
                      filterMode === "pending"
                        ? themeConfig.border
                        : "transparent",
                  }}
                >
                  <div className="w-2 h-2 rounded-full mr-1.5 bg-gray-400"></div>{" "}
                  Chưa chấm ({pendingCount})
                </button>
                <button
                  onClick={() => setFilterMode("graded")}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition border flex items-center ${filterMode === "graded" ? "bg-green-50 shadow-md text-green-700 border-green-200" : "bg-transparent border-transparent text-gray-500 hover:bg-gray-200"}`}
                >
                  <div className="w-2 h-2 rounded-full mr-1.5 bg-green-500"></div>{" "}
                  Đã chấm ({stats.graded})
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar bg-white rounded-xl shadow-inner border border-gray-200 p-2 space-y-1">
              {studentList.length === 0 && (
                <div className="flex flex-col items-center justify-center h-full text-gray-400">
                  <Users size={48} className="mb-4 opacity-50" />
                  <p className="font-medium text-sm">
                    Danh sách trống. Vui lòng nhập từ cột bên trái.
                  </p>
                </div>
              )}
              {studentList.map((student, idx) => {
                const record = savedEvaluations.find(
                  (r) =>
                    r.studentName.toLowerCase().trim() ===
                    student.toLowerCase().trim(),
                );
                const isGraded = !!record;

                if (filterMode === "pending" && isGraded) return null;
                if (filterMode === "graded" && !isGraded) return null;

                const isSelected = selectedStudentIndex === idx;

                return (
                  <div
                    key={idx}
                    onClick={() => selectStudent(idx)}
                    className={`px-4 py-3 cursor-pointer rounded-lg border flex items-center justify-between transition-all ${isSelected ? "shadow-md scale-[1.01]" : isGraded ? "bg-green-50 border-green-100 hover:bg-green-100" : "bg-white hover:bg-gray-50 border-gray-100"}`}
                    style={{
                      backgroundColor: isSelected
                        ? themeConfig.secondary
                        : undefined,
                      color: isSelected ? themeConfig.primary : undefined,
                      borderColor: isSelected ? themeConfig.primary : undefined,
                    }}
                  >
                    <div className="flex items-center">
                      <span className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-600 font-bold text-xs mr-3">
                        {idx + 1}
                      </span>
                      <span
                        className={`text-base font-bold ${isSelected ? "" : "text-gray-900"}`}
                      >
                        {student}
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      {isGraded &&
                        record?.result?.scores?.total !== undefined && (
                          <span
                            className={`text-sm font-black px-2 py-1 rounded bg-white shadow-sm border ${isSelected ? "text-gray-900" : "text-green-700 border-green-200"}`}
                          >
                            {record.result.scores.total} Đ
                          </span>
                        )}
                      {isGraded ? (
                        <CheckCircle
                          size={20}
                          className={isSelected ? "" : "text-green-500"}
                        />
                      ) : (
                        <div className="text-xs font-bold text-gray-400 bg-gray-100 px-2 py-1 rounded">
                          Chưa chấm
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
