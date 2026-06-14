import React from "react";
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
  GraduationCap,
  ChevronRight,
} from "lucide-react";

export interface MenuItem {
  id: string;
  label: string;
  icon: any;
  onClick?: () => void;
  isActive?: boolean;
  content?: React.ReactNode;
}

export interface MenuGroup {
  title: string;
  items: MenuItem[];
}

interface NavigationSidebarProps {
  groups: MenuGroup[];
  themeConfig: ThemeConfig;
  activeNav?: number;
  setActiveNav?: (val: number) => void;
  customSidebarContent?: React.ReactNode;
  sidebarFooter?: React.ReactNode;
}

export const NavigationSidebar: React.FC<NavigationSidebarProps> = ({
  groups,
  themeConfig,
  activeNav,
  setActiveNav,
  customSidebarContent,
  sidebarFooter,
}) => {
  // If there are no groups and no custom content, we can return null to collapse the sidebar,
  // OR we can return a consistently-sized empty column. Based on standard UX, if there is no child menu,
  // we either collapse or show a placeholder. Let's collapse it to save space if it's completely empty.
  if (groups.length === 0 && !customSidebarContent && !sidebarFooter) {
    return null;
  }

  return (
    <div className="w-full h-full flex flex-col bg-transparent z-20 relative">
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-5 custom-scrollbar">
        {/* CUSTOM LAYOUT (like Step 2 Config) */}
        {customSidebarContent && (
          <div className="relative z-10 w-full animate-fadeIn">
             {customSidebarContent}
          </div>
        )}

        {/* DYNAMIC MENUS (from groups) */}
        {groups.length > 0 && (
          <div className="space-y-4">
            {groups.map((group, gIdx) => (
              <div key={gIdx} className="space-y-1.5 relative">
                {group.title && (
                  <div className="px-1 py-1 text-[11px] font-black uppercase tracking-wider text-gray-500 flex items-center">
                    {group.title}
                  </div>
                )}
                {group.items.map((subItem) => {
                  const SubIcon = subItem.icon;
                  return (
                    <div key={subItem.id} className="w-full flex-col">
                      <button
                        onClick={subItem.onClick}
                        className={`w-full flex items-center px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${subItem.isActive ? "shadow-sm border" : "border border-transparent bg-transparent hover:bg-gray-200/50 hover:text-gray-900"}`} style={subItem.isActive ? { color: themeConfig.primary, backgroundColor: themeConfig.secondary, borderColor: themeConfig.border } : { color: "#4B5563" }}
                      >
                        <SubIcon
                          size={16}
                          className={`mr-3 ${subItem.isActive ? "opacity-100" : "opacity-60"}`}
                        />
                        <span className="flex-1 text-left text-sm whitespace-nowrap overflow-hidden text-ellipsis">
                          {subItem.label}
                        </span>
                      </button>
                      {subItem.content && (
                        <div className="mt-2 animate-fadeIn overflow-hidden">
                          {subItem.content}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )}
      </div>

      {sidebarFooter && (
        <div className="p-4 bg-white border-t border-gray-100 shadow-[0_-4px_10px_rgba(0,0,0,0.02)] z-10">
          {sidebarFooter}
        </div>
      )}

      {/* Version / Copyright */}
      <div className="p-3 text-center text-[10px] text-gray-400 font-mono border-t border-gray-200/60 bg-white shrink-0">
        Viết bài văn thông minh v2.0
      </div>
    </div>
  );
};
