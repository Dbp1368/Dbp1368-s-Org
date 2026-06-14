import React from "react";
import {
  School,
  Users,
  Settings,
  ArrowRight,
  Sparkles,
  CheckCircle,
  GraduationCap,
} from "lucide-react";
import { ThemeConfig } from "../types";

interface WelcomeModalProps {
  onClose: () => void;
  themeConfig: ThemeConfig;
}

export const WelcomeModal: React.FC<WelcomeModalProps> = ({
  onClose,
  themeConfig,
}) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm animate-fadeIn p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-7xl overflow-hidden transform transition-all scale-100 flex flex-col md:flex-row relative min-h-[600px]">
        {/* Left Decoration Panel - Width w-5/12 */}
        <div
          className="hidden md:flex w-5/12 flex-col justify-between p-10 text-white relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${themeConfig.primary}, ${themeConfig.secondary})`,
          }}
        >
          <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          <div className="relative z-10">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-8 backdrop-blur-md shadow-lg">
              <GraduationCap size={40} className="text-white" />
            </div>
            <h2 className="text-4xl xl:text-5xl font-black uppercase leading-tight mb-6 tracking-tight">
              TRỢ LÍ CHẤM BÀI
              <br />
              MÔN TIẾNG VIỆT
            </h2>
            <p className="text-lg font-medium opacity-90 leading-relaxed italic">
              "Hành trình kiến tạo những giờ chấm bài hạnh phúc và hiệu quả bắt
              đầu từ những thiết lập nhỏ nhất."
            </p>
          </div>
          <div className="relative z-10 mt-auto pt-10">
            <div className="flex items-center gap-2 text-sm font-bold uppercase opacity-80">
              <Sparkles size={18} /> <span>Powered by AI Gemini</span>
            </div>
          </div>
        </div>

        {/* Right Content Panel */}
        <div className="flex-1 p-10 bg-white flex flex-col justify-center">
          <h3 className="text-3xl font-black text-gray-900 uppercase mb-3">
            Chào mừng Quý Thầy/Cô!
          </h3>
          <p className="text-gray-700 mb-8 text-lg">
            Để hệ thống hoạt động chính xác theo ngữ cảnh lớp học, vui lòng thực
            hiện <b className="text-gray-900">các bước khởi tạo</b> sau:
          </p>

          <div className="space-y-5 mb-10 flex-1 flex flex-col justify-center">
            {/* Step 1 */}
            <div className="flex items-center gap-5 p-5 rounded-2xl border transition-colors group shadow-sm bg-opacity-50 hover:bg-opacity-100" style={{ borderColor: themeConfig.border, backgroundColor: themeConfig.secondary }}>
              <div className="w-14 h-14 rounded-full flex items-center justify-center font-bold text-xl flex-shrink-0 group-hover:scale-110 transition-transform shadow-inner" style={{ backgroundColor: themeConfig.secondary, color: themeConfig.primary }}>
                1
              </div>
              <div>
                <h4 className="font-bold text-gray-900 uppercase text-lg flex items-center mb-1">
                  <School size={20} className="mr-2 text-blue-500" /> Kiểm tra
                  thông tin Trường/Lớp
                </h4>
                <p className="text-base text-gray-700 leading-snug">
                  Xem lại và tùy chỉnh thông tin định danh (Trường, Lớp, Giáo
                  viên) trên{" "}
                  <span className="font-bold" style={{ color: themeConfig.primary }}>
                    Thanh tiêu đề (Header)
                  </span>
                  .
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex items-center gap-5 p-5 rounded-2xl border border-orange-100 bg-orange-50/50 hover:bg-orange-50 transition-colors group shadow-sm">
              <div className="w-14 h-14 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-xl flex-shrink-0 group-hover:scale-110 transition-transform shadow-inner">
                2
              </div>
              <div>
                <h4 className="font-bold text-gray-900 uppercase text-lg flex items-center mb-1">
                  <Users size={20} className="mr-2 text-orange-500" /> Nhập Danh
                  sách Học sinh
                </h4>
                <p className="text-base text-gray-700 leading-snug">
                  Tại{" "}
                  <span className="font-bold text-orange-600">
                    Thanh bên trái (Sidebar)
                  </span>
                  , dán danh sách lớp để hệ thống quản lý theo dõi.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex items-center gap-5 p-5 rounded-2xl border border-green-100 bg-green-50/50 hover:bg-green-50 transition-colors group shadow-sm">
              <div className="w-14 h-14 rounded-full bg-green-100 text-green-600 flex items-center justify-center font-bold text-xl flex-shrink-0 group-hover:scale-110 transition-transform shadow-inner">
                3
              </div>
              <div>
                <h4 className="font-bold text-gray-900 uppercase text-lg flex items-center mb-1">
                  <Settings size={20} className="mr-2 text-green-500" /> Thiết
                  lập Bộ công cụ
                </h4>
                <p className="text-base text-gray-700 leading-snug">
                  Truy cập thẻ{" "}
                  <span className="font-bold text-green-600 uppercase">
                    2. BỘ CÔNG CỤ ĐÁNH GIÁ
                  </span>{" "}
                  để nhập Đề bài & Tiêu chí chấm.
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full py-5 rounded-2xl font-black text-white shadow-lg hover:shadow-xl hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center uppercase tracking-wider text-lg"
            style={{ backgroundColor: themeConfig.primary }}
          >
            Tôi đã hiểu - Bắt đầu ngay <ArrowRight size={20} className="ml-2" />
          </button>
        </div>
      </div>
    </div>
  );
};
