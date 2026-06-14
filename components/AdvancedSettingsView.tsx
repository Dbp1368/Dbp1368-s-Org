import React, { useState } from "react";
import { createPortal } from "react-dom";
import { usePortalTarget } from "../hooks/usePortalTarget";
import {
  ShieldCheck,
  Lock,
  Unlock,
  KeyRound,
  AlertTriangle,
  Zap,
  RotateCw,
  School,
  Users,
  User,
  Check,
} from "lucide-react";
import { ThemeConfig } from "../types";
import { NavigationSidebar } from "./NavigationSidebar";

interface AdvancedSettingsViewProps {
  themeConfig: ThemeConfig;
  isIdentityLocked: boolean;
  setIsIdentityLocked: (val: boolean) => void;
  adminPin: string;
  setAdminPin: (val: string) => void;
  usageLimit: number;
  setUsageLimit: (val: number) => void;
  usageCount: number;
  setUsageCount: (val: number) => void;
  schoolName: string;
  setSchoolName: (val: string) => void;
  studentClass: string;
  setStudentClass: (val: string) => void;
  teacherName: string;
  setTeacherName: (val: string) => void;
  schoolLogo: string | null;
  handleLogoUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  schoolYear: string;
  setSchoolYear: (val: string) => void;
  provinceName: string;
  setProvinceName: (val: string) => void;
  activeNav?: number;
  setActiveNav?: (val: number) => void;
}

export const AdvancedSettingsView: React.FC<AdvancedSettingsViewProps> = ({
  themeConfig,
  isIdentityLocked,
  setIsIdentityLocked,
  adminPin,
  setAdminPin,
  usageLimit,
  setUsageLimit,
  usageCount,
  setUsageCount,
  schoolName,
  setSchoolName,
  studentClass,
  setStudentClass,
  teacherName,
  setTeacherName,
  schoolLogo,
  handleLogoUpload,
  schoolYear,
  setSchoolYear,
  provinceName,
  setProvinceName,
  activeNav,
  setActiveNav,
}) => {
  const [inputPin, setInputPin] = useState("");
  const [newPin, setNewPin] = useState("");
  const [pinError, setPinError] = useState("");
  const [activeTab, setActiveTab] = useState<"info" | "security">("info");

  const handleToggleLock = () => {
    setPinError("");
    if (isIdentityLocked) {
      if (inputPin === adminPin) {
        setIsIdentityLocked(false);
        setInputPin("");
      } else {
        setPinError("Mã PIN không đúng!");
      }
    } else {
      if (newPin.length >= 4) {
        setAdminPin(newPin);
      }
      setIsIdentityLocked(true);
      setNewPin("");
      setInputPin("");
    }
  };

  const sidebarGroups = [
    {
      title: "CÀI ĐẶT",
      items: [
        {
          id: "info",
          label: "Cài đặt thông tin",
          icon: School,
          isActive: activeTab === "info",
          onClick: () => setActiveTab("info"),
        },
        {
          id: "security",
          label: "Cài đặt bảo mật & Mở rộng",
          icon: ShieldCheck,
          isActive: activeTab === "security",
          onClick: () => setActiveTab("security"),
        },
      ],
    },
  ];

  const sidebarPortalTarget = usePortalTarget("sidebar-portal-target");

  return (
    <div className="flex-1 flex overflow-hidden h-full">
      {sidebarPortalTarget && createPortal(
        <NavigationSidebar
          groups={sidebarGroups}
          themeConfig={themeConfig}
          activeNav={activeNav}
          setActiveNav={setActiveNav}
        />,
        sidebarPortalTarget
      )}
      <div className="flex-1 flex flex-col h-full bg-slate-50 overflow-hidden">
        <div className="flex bg-white border-b border-gray-200">
          <button
            onClick={() => setActiveTab("info")}
            className={`flex-1 py-4 text-sm font-black uppercase transition-all ${activeTab === "info" ? "bg-slate-50 border-b-2" : "text-gray-500 hover:bg-gray-50"}`}
            style={{
              color: activeTab === "info" ? themeConfig.primary : undefined,
              borderBottomColor:
                activeTab === "info" ? themeConfig.primary : "transparent",
            }}
          >
            <School size={16} className="inline mr-2" /> Cài đặt thông tin
          </button>
          <button
            onClick={() => setActiveTab("security")}
            className={`flex-1 py-4 text-sm font-black uppercase transition-all ${activeTab === "security" ? "bg-slate-50 border-b-2" : "text-gray-500 hover:bg-gray-50"}`}
            style={{
              color: activeTab === "security" ? themeConfig.primary : undefined,
              borderBottomColor:
                activeTab === "security" ? themeConfig.primary : "transparent",
            }}
          >
            <ShieldCheck size={16} className="inline mr-2" /> Cài đặt bảo mật &
            Mở rộng
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 flex flex-col items-center custom-scrollbar">
          <div className="w-full max-w-4xl space-y-6">
            {/* Status Card - Show on both tabs to inform about lock status */}
            <div
              className={`p-6 rounded-xl border flex items-center gap-6 shadow-sm transition-colors ${isIdentityLocked ? "bg-red-50 border-red-200" : "bg-green-50 border-green-200"}`}
            >
              <div
                className={`w-16 h-16 rounded-full flex items-center justify-center ${isIdentityLocked ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"}`}
              >
                {isIdentityLocked ? <Lock size={32} /> : <Unlock size={32} />}
              </div>
              <div className="flex-1">
                <div
                  className={`font-black uppercase text-xl mb-1 ${isIdentityLocked ? "text-red-700" : "text-green-700"}`}
                >
                  {isIdentityLocked
                    ? "HỆ THỐNG ĐÃ KHÓA BẢO VỆ"
                    : "ĐANG MỞ KHÓA CHỈNH SỬA"}
                </div>
                <div className="text-sm font-medium text-gray-700 leading-relaxed">
                  {isIdentityLocked
                    ? "Mọi thông tin như Tên Trường, Lớp, Giáo viên và Danh sách Học sinh đã được khóa lại. Chỉ có quản trị viên mới có thể mở khóa bằng mã PIN."
                    : "Bạn có thể chỉnh sửa tự do mọi thông tin cấu hình của hệ thống. Bạn nên khóa hệ thống lại trước khi chia sẻ quyền truy cập cho người khác."}
                </div>
              </div>
            </div>

            {activeTab === "info" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fadeIn">
                {/* Biểu mẫu 1: Thông tin cơ sở (Trường học, Năm học, Tỉnh, Logo) */}
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm col-span-1">
                  <h3 className="font-bold text-gray-900 uppercase mb-4 text-sm flex items-center pb-2 border-b border-gray-100">
                    <School
                      size={16}
                      className="mr-2"
                      style={{ color: themeConfig.primary }}
                    />{" "}
                    Thông tin cơ sở
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">
                        Tên Trường
                      </label>
                      <div
                        className={`flex items-center border rounded-lg overflow-hidden ${isIdentityLocked ? "bg-gray-50" : "bg-white focus-within:ring-2 focus-within:border-transparent"}`}
                        style={
                          {
                            "--tw-ring-color": themeConfig.primary,
                          } as React.CSSProperties
                        }
                      >
                        <div className="pl-3 py-2 text-gray-400">
                          <School size={16} />
                        </div>
                        <input
                          type="text"
                          className="flex-1 w-full bg-transparent px-2 py-2.5 text-sm font-bold uppercase outline-none text-gray-700 disabled:opacity-70"
                          placeholder="NHẬP TÊN TRƯỜNG..."
                          value={schoolName}
                          onChange={(e) => setSchoolName(e.target.value)}
                          disabled={isIdentityLocked}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">
                          Năm học
                        </label>
                        <div
                          className={`flex items-center border rounded-lg overflow-hidden ${isIdentityLocked ? "bg-gray-50" : "bg-white focus-within:ring-2 focus-within:border-transparent"}`}
                          style={
                            {
                              "--tw-ring-color": themeConfig.primary,
                            } as React.CSSProperties
                          }
                        >
                          <input
                            type="text"
                            className="flex-1 w-full bg-transparent px-3 py-2.5 text-sm font-bold uppercase outline-none text-gray-700 disabled:opacity-70"
                            placeholder="2025-2026"
                            value={schoolYear}
                            onChange={(e) => setSchoolYear(e.target.value)}
                            disabled={isIdentityLocked}
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">
                          Tỉnh / Thành phố
                        </label>
                        <div
                          className={`flex items-center border rounded-lg overflow-hidden ${isIdentityLocked ? "bg-gray-50" : "bg-white focus-within:ring-2 focus-within:border-transparent"}`}
                          style={
                            {
                              "--tw-ring-color": themeConfig.primary,
                            } as React.CSSProperties
                          }
                        >
                          <input
                            type="text"
                            className="flex-1 w-full bg-transparent px-3 py-2.5 text-sm font-bold uppercase outline-none text-gray-700 disabled:opacity-70"
                            placeholder="ĐIỆN BIÊN"
                            value={provinceName}
                            onChange={(e) => setProvinceName(e.target.value)}
                            disabled={isIdentityLocked}
                          />
                        </div>
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">
                        Giới thiệu Logo (Tuỳ chọn)
                      </label>
                      <div
                        className={`flex items-center min-h-[44px] border rounded-lg overflow-hidden ${isIdentityLocked ? "bg-gray-50" : "bg-white focus-within:ring-2 focus-within:border-transparent"}`}
                        style={
                          {
                            "--tw-ring-color": themeConfig.primary,
                          } as React.CSSProperties
                        }
                      >
                        <label
                          className={`flex-1 w-full flex items-center justify-between px-3 ${isIdentityLocked ? "cursor-default" : "cursor-pointer hover:bg-gray-50 transition"}`}
                        >
                          <div className="flex items-center text-sm font-bold truncate">
                            {schoolLogo ? (
                              <span className="text-green-600 block line-clamp-1 break-all flex-1 min-w-0 pr-2">
                                Đã tải lên Logo
                              </span>
                            ) : (
                              <span className="text-gray-400 block line-clamp-1 break-all flex-1 min-w-0 pr-2">
                                CHƯA CÓ LOGO
                              </span>
                            )}
                          </div>
                          {schoolLogo ? (
                            <img
                              src={schoolLogo}
                              className="w-8 h-8 object-contain bg-white rounded shadow-sm border p-0.5 flex-shrink-0"
                              alt="School Logo"
                            />
                          ) : (
                            <div className="w-8 h-8 rounded border border-dashed flex items-center justify-center text-gray-400 flex-shrink-0">
                              <School size={16} />
                            </div>
                          )}
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={
                              isIdentityLocked ? undefined : handleLogoUpload
                            }
                            disabled={isIdentityLocked}
                          />
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Biểu mẫu 2: Thông tin giáo viên (Giáo viên, Lớp) */}
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm col-span-1 h-fit">
                  <h3 className="font-bold text-gray-900 uppercase mb-4 text-sm flex items-center pb-2 border-b border-gray-100">
                    <User
                      size={16}
                      className="mr-2"
                      style={{ color: themeConfig.primary }}
                    />{" "}
                    Thông tin giảng dạy
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">
                        Giáo Viên
                      </label>
                      <div
                        className={`flex items-center border rounded-lg overflow-hidden ${isIdentityLocked ? "bg-gray-50" : "bg-white focus-within:ring-2 focus-within:border-transparent"}`}
                        style={
                          {
                            "--tw-ring-color": themeConfig.primary,
                          } as React.CSSProperties
                        }
                      >
                        <div className="pl-3 py-2 text-gray-400">
                          <User size={16} />
                        </div>
                        <input
                          type="text"
                          className="flex-1 w-full bg-transparent px-2 py-2.5 text-sm font-bold outline-none text-gray-900 disabled:opacity-70"
                          placeholder="NHẬP TÊN GIÁO VIÊN..."
                          value={teacherName}
                          onChange={(e) => setTeacherName(e.target.value)}
                          disabled={isIdentityLocked}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">
                        Cài đặt Lớp học (VD: 3A, 4B...)
                      </label>
                      <div
                        className={`flex items-center border rounded-lg overflow-hidden ${isIdentityLocked ? "bg-gray-50" : "bg-white focus-within:ring-2 focus-within:border-transparent"}`}
                        style={
                          {
                            "--tw-ring-color": themeConfig.primary,
                          } as React.CSSProperties
                        }
                      >
                        <div className="pl-3 py-2 text-gray-400">
                          <Users size={16} />
                        </div>
                        <input
                          type="text"
                          className="flex-1 w-full bg-transparent px-2 py-2.5 text-sm font-bold uppercase outline-none text-gray-700 disabled:opacity-70"
                          placeholder="NHẬP LỚP..."
                          value={studentClass}
                          onChange={(e) => setStudentClass(e.target.value)}
                          disabled={isIdentityLocked}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "security" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fadeIn">
                {/* Locker / Unlocker Panel */}
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm col-span-1">
                  <h3 className="font-bold text-gray-900 uppercase mb-4 text-sm flex items-center">
                    <KeyRound size={16} className="mr-2 text-gray-700" /> Quản
                    lý Mã PIN
                  </h3>
                  {isIdentityLocked ? (
                    <div className="space-y-4">
                      <label className="block text-sm font-medium text-gray-700">
                        Nhập mã PIN để mở khóa:
                      </label>
                      <div className="relative">
                        <input
                          type="password"
                          maxLength={6}
                          value={inputPin}
                          onChange={(e) => setInputPin(e.target.value)}
                          placeholder="••••••"
                          className="w-full p-3 pl-12 border border-gray-300 rounded-lg font-mono tracking-widest text-center text-lg focus:ring-2 focus:ring-blue-500 hover:border-gray-400 outline-none transition"
                        />
                        <KeyRound
                          size={20}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                      </div>
                      {pinError && (
                        <div className="text-sm font-bold text-red-500 animate-fadeIn">
                          <AlertTriangle size={14} className="inline mr-1" />{" "}
                          {pinError}
                        </div>
                      )}
                      <button
                        onClick={handleToggleLock}
                        disabled={!inputPin}
                        className="w-full py-3 rounded-lg text-sm font-bold uppercase shadow-sm text-white bg-red-600 hover:bg-red-700 disabled:opacity-50 transition mt-2"
                      >
                        MỞ KHÓA NGAY
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="p-3 rounded-lg text-sm leading-relaxed border mb-4" style={{ backgroundColor: themeConfig.secondary, color: themeConfig.primary, borderColor: themeConfig.border }}>
                        💡 <b>Gợi ý bảo mật:</b> Đặt một mã PIN mới trước khi
                        nhấn khóa hệ thống.
                      </div>
                      <label className="block text-sm font-medium text-gray-700">
                        Thiết lập mã PIN mới:
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          maxLength={6}
                          value={newPin}
                          onChange={(e) => setNewPin(e.target.value)}
                          placeholder={adminPin || "0000"}
                          className="w-full p-3 pl-12 border border-gray-300 rounded-lg font-mono tracking-widest text-center text-lg focus:ring-2 focus:ring-green-500 hover:border-gray-400 outline-none transition"
                        />
                        <Lock
                          size={20}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                      </div>
                      <button
                        onClick={handleToggleLock}
                        className="w-full py-3 rounded-lg text-sm font-bold uppercase shadow-sm text-white bg-green-600 hover:bg-green-700 transition mt-2 flex justify-center items-center"
                      >
                        <Lock size={16} className="mr-2" /> KHÓA HỆ THỐNG
                      </button>
                    </div>
                  )}
                </div>

                {/* Usage Limits Panel - Only when UNLOCKED */}
                {!isIdentityLocked ? (
                  <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                    <h3 className="font-bold text-orange-700 uppercase mb-4 text-sm flex items-center">
                      <Zap size={16} className="mr-2" /> Giới hạn lượt tự động
                      chấm
                    </h3>
                    <div className="space-y-4">
                      <div className="border border-orange-100 bg-orange-50/50 p-4 rounded-lg flex justify-between items-center">
                        <div>
                          <div className="text-[10px] uppercase font-bold text-gray-500">
                            Đã sử dụng
                          </div>
                          <div className="font-black text-3xl text-orange-600 font-mono">
                            {usageCount}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-[10px] uppercase font-bold text-gray-500">
                            Giới hạn tối đa
                          </div>
                          <input
                            type="number"
                            min="1"
                            value={usageLimit}
                            onChange={(e) =>
                              setUsageLimit(Number(e.target.value))
                            }
                            className="w-24 mt-1 p-2 border border-orange-200 rounded font-black text-xl text-center text-orange-800 focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white"
                          />
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          if (window.confirm("Quay số đếm lượt về 0?"))
                            setUsageCount(0);
                        }}
                        className="w-full py-3 rounded-lg bg-white border-2 border-orange-200 text-orange-700 text-sm font-bold hover:bg-orange-50 transition flex items-center justify-center uppercase"
                      >
                        <RotateCw size={16} className="mr-2" /> Hồi phục lượt sử
                        dụng (Về 0)
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col items-center justify-center text-center text-gray-500">
                    <Lock size={48} className="mb-4 opacity-30" />
                    <p className="text-sm">
                      Vui lòng <b>Mở Khóa</b> để cấu hình thêm giới hạn chấm bài
                      tự động.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
