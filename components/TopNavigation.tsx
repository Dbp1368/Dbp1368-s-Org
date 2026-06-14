import React, { useRef, useEffect } from "react";
import { ThemeConfig } from "../types";
import {
  Home,
  Settings2,
  Users,
  FileText,
  CheckCircle,
  Save,
  Printer,
  Sliders,
  PlayCircle,
} from "lucide-react";

interface TopNavigationProps {
  activeNav: number;
  setActiveNav: (val: number) => void;
  themeConfig: ThemeConfig;
}

export const TopNavigation: React.FC<TopNavigationProps> = ({
  activeNav,
  setActiveNav,
  themeConfig,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const navItems = [
    { id: 0, label: "Trang chủ", icon: Home },
    { id: 1, label: "Bộ công cụ đánh giá", icon: Settings2 },
    { id: 2, label: "Danh sách học sinh", icon: Users },
    { id: 3, label: "Bài viết của học sinh", icon: FileText },
    { id: 4, label: "Phân tích & Chấm", icon: PlayCircle },
    { id: 5, label: "Kết quả chấm", icon: CheckCircle },
    { id: 6, label: "In và lưu phiếu nhận xét", icon: Printer },
    { id: 7, label: "Lưu dữ liệu", icon: Save },
  ];

  useEffect(() => {
    if (containerRef.current) {
      const activeItem = containerRef.current.children[
        activeNav
      ] as HTMLElement;
      if (activeItem) {
        activeItem.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "center",
        });
      }
    }
  }, [activeNav]);

  return (
    <div className="w-full bg-white border-b shadow-sm z-30 flex-shrink-0 relative">
      <div
        ref={containerRef}
        className="flex overflow-x-auto custom-scrollbar px-4 py-2.5 w-full gap-2.5 items-center bg-gray-50/50"
      >
        {navItems.map((item) => {
          const isActive = activeNav === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveNav(item.id)}
              className={`flex-shrink-0 flex items-center px-5 py-2.5 rounded-full text-xs font-bold uppercase transition-all border ${isActive ? "shadow-md transform scale-[1.02]" : "text-gray-600 border-gray-200 hover:bg-white hover:border-gray-300 shadow-sm bg-white"}`}
              style={{
                backgroundColor: isActive ? themeConfig.secondary : undefined,
                color: isActive ? themeConfig.primary : undefined,
                borderColor: isActive ? themeConfig.primary : undefined,
              }}
            >
              <Icon size={16} className="mr-2.5" />
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
