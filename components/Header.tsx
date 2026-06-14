import React, { useState } from "react";
import {
  GraduationCap,
  Calendar,
  MapPin,
  School,
  Users,
  User,
  Check,
  Lock,
} from "lucide-react";
import { THEMES } from "../constants";

interface HeaderProps {
  currentTheme: string;
  setCurrentTheme: (theme: string) => void;
  focusMode: boolean;
  isIdentityLocked: boolean; // Receive lock state
  authorInfo?: {
    name: string;
    org: string;
    hotline: string;
  };
}

export const Header: React.FC<HeaderProps> = ({
  currentTheme,
  setCurrentTheme,
  focusMode,
  isIdentityLocked,
  authorInfo,
}) => {
  const themeConfig = THEMES[currentTheme];
  const primaryColor = themeConfig.primary;
  const secondaryColor = themeConfig.secondary;
  const borderColor = themeConfig.border;

  if (focusMode) return null;

  return (
    <header className="bg-white border-b border-gray-200 shadow-sm z-30 flex-shrink-0 text-gray-900">
      <div className="flex h-20 items-center justify-between w-full">
        {/* COL 1: AUTHOR INFO (Khôi phục tại ô trên cùng bên trái) */}
        <div
          className="w-1/5 min-w-[260px] max-w-[350px] h-full flex flex-col items-center justify-center p-2 relative flex-shrink-0 border-r border-gray-200"
          style={{ backgroundColor: themeConfig.primary }}
        >
          <div className="flex flex-col items-center justify-center w-full text-white text-center">
            <div className="font-bold text-sm uppercase flex items-center gap-1.5 drop-shadow-sm">
              <GraduationCap size={16} /> {authorInfo?.name || "Nguyễn Lương"}
            </div>
            <div className="text-[10px] font-bold text-white/90 uppercase mt-0.5 px-2 line-clamp-1">
              {authorInfo?.org || "SỞ GIÁO DỤC & ĐÀO TẠO ĐIỆN BIÊN"}
            </div>
            <div className="text-[10px] font-bold bg-white/10 px-2 py-0.5 mt-1.5 rounded border border-white/20 uppercase tracking-wider">
              <span className="text-yellow-300 mr-1">HOTLINE:</span>
              {authorInfo?.hotline?.replace("\n", " - ") ||
                "091 696 3688 - 086 893 1368"}
            </div>
          </div>
        </div>

        {/* COL 2: BRANDING */}
        <div className="w-auto h-full flex flex-row items-center justify-start space-x-3 transition hover:opacity-80 flex-shrink-0 relative py-2 px-6">
          {isIdentityLocked && (
            <div className="absolute top-2 right-4 text-gray-400 opacity-50">
              <Lock size={12} />
            </div>
          )}
          <div className="flex items-center space-x-3 w-full">
            <div
              className="p-2.5 rounded-full text-white shadow-sm flex-shrink-0"
              style={{ backgroundColor: primaryColor }}
            >
              <GraduationCap size={24} className="text-white" />
            </div>
            <div className="flex flex-col flex-1 pr-2">
              <h1
                className="text-base sm:text-lg font-black uppercase tracking-tight whitespace-nowrap"
                style={{ color: primaryColor }}
              >
                TRỢ LÍ CHẤM BÀI MÔN TIẾNG VIỆT
              </h1>
              <span
                className="text-[9px] font-bold uppercase tracking-widest opacity-80 mt-1"
                style={{ color: primaryColor }}
              >
                ✨ ĐỒNG HÀNH CÙNG GIÁO VIÊN ✨
              </span>
            </div>
          </div>
        </div>

        {/* COL 2: THEME SELECTOR AND OTHER STUFF */}
        <div className="flex-1 flex justify-end items-center pr-2">
          <div className="flex space-x-1.5 border-l pl-4 border-black/10 py-1">
            {Object.entries(THEMES).map(([key, t]) => (
              <div
                key={key}
                onClick={() => setCurrentTheme(key)}
                className={`w-6 h-6 rounded-full cursor-pointer transition hover:scale-110 flex items-center justify-center ${currentTheme === key ? "scale-110 shadow-md ring-2 ring-offset-1" : "shadow-sm opacity-80"}`}
                style={{ background: t.primary, ringColor: t.primary }}
                title={t.name}
              >
                {currentTheme === key && (
                  <div className="text-white opacity-90">
                    <Check size={12} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};
