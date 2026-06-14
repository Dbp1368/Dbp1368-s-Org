import React, { useState, useEffect } from "react";
import {
  Smartphone,
  CheckCircle,
  Loader2,
  Wifi,
  Server,
  ArrowRight,
  Image as ImageIcon,
  ScanLine,
  Camera,
  RefreshCw,
} from "lucide-react";
import { ThemeConfig, ImageFile } from "../types";

interface MobileConnectPanelProps {
  onImageReceived: (files: ImageFile[]) => void;
  themeConfig: ThemeConfig;
}

export const MobileConnectPanel: React.FC<MobileConnectPanelProps> = ({
  onImageReceived,
  themeConfig,
}) => {
  const [step, setStep] = useState<
    "qr" | "connected" | "uploading" | "success"
  >("qr");
  const [receivedCount, setReceivedCount] = useState(0);
  const [lastImagePreview, setLastImagePreview] = useState<string | null>(null);

  // Fake Session ID
  const sessionId = React.useMemo(
    () => Math.random().toString(36).substring(7).toUpperCase(),
    [],
  );

  // 1. Simulate initial connection (QR Scan)
  useEffect(() => {
    const timer = setTimeout(() => {
      setStep("connected");
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  // 2. Manual Trigger for "Control"
  const handleSimulateCapture = () => {
    if (step !== "connected" && step !== "success") return;

    setStep("uploading");

    // Simulate network latency (1.5s)
    setTimeout(() => {
      const imgId = Date.now();
      // Cycle through some sample images to make it look real
      const samples = [
        "https://img.freepik.com/free-photo/handwriting-text-paper_1409-4674.jpg?w=1380",
        "https://img.freepik.com/free-photo/close-up-hand-writing-notebook_23-2148888827.jpg",
        "https://img.freepik.com/free-photo/education-concept-student-studying-brainstorming-campus-concept-close-up-students-discussing-their-subject-books-textbooks-selective-focus_1418-627.jpg",
        "https://img.freepik.com/free-photo/young-student-working-assignment_23-2149257187.jpg",
      ];
      const randomPreview = samples[receivedCount % samples.length];

      const mockImage: ImageFile = {
        id: imgId,
        mimeType: "image/jpeg",
        data: "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=", // Placeholder data
        preview: randomPreview,
        name: `Mobile_Scan_${sessionId}_${receivedCount + 1}.jpg`,
      };

      onImageReceived([mockImage]);
      setLastImagePreview(randomPreview);
      setReceivedCount((prev) => prev + 1);
      setStep("success");

      // Stay on success state so user can see the image, but allow re-shooting
    }, 1500);
  };

  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center p-6 bg-slate-50/50 rounded-xl border-2 border-dashed relative overflow-hidden animate-fadeIn"
      style={{ borderColor: themeConfig.border }}
    >
      {/* Status Indicator Pill */}
      <div className="absolute top-4 right-4 flex items-center space-x-2 bg-white px-3 py-1.5 rounded-full border shadow-sm z-10">
        <div
          className={`w-2 h-2 rounded-full ${step === "qr" ? "bg-gray-400" : "bg-green-500 animate-pulse"}`}
        ></div>
        <span className="text-xs font-bold text-gray-600">
          {step === "qr" ? "Đang chờ kết nối..." : "Đã kết nối"}
        </span>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-12 max-w-5xl w-full justify-center">
        {/* Left Side: QR Code Area */}
        <div className="flex flex-col items-center relative">
          <div className="relative group">
            <div
              className={`bg-white p-3 rounded-xl shadow-lg border border-gray-100 mb-4 transform transition-all duration-500 ${step === "qr" ? "scale-100 opacity-100" : "scale-90 opacity-50 grayscale"}`}
            >
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://vnedumaster.app/connect/${sessionId}&color=${themeConfig.primary.replace("#", "")}`}
                alt="QR Code"
                className="w-48 h-48 object-contain"
              />
              {step === "qr" && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <ScanLine
                    size={180}
                    className="text-blue-500 opacity-20 animate-pulse"
                  />
                </div>
              )}
              {step !== "qr" && (
                <div className="absolute inset-0 flex items-center justify-center bg-white/60 backdrop-blur-[1px] rounded-xl">
                  <CheckCircle size={48} className="text-green-500 shadow-sm" />
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-2 text-gray-500 text-xs font-mono bg-white px-4 py-1.5 rounded-full border shadow-sm">
            <Smartphone size={14} />
            <span>
              ID: <b>{sessionId}</b>
            </span>
          </div>
        </div>

        {/* Middle: Arrow Flow (Visual Connector) */}
        <div className="hidden md:flex flex-col items-center justify-center text-gray-300">
          <ArrowRight
            size={32}
            className={
              step === "uploading" ? "text-blue-500 animate-pulse" : ""
            }
          />
        </div>

        {/* Right Side: Interaction Area */}
        <div className="w-80 flex flex-col items-center text-center">
          {/* Visual State Icon or Image Preview */}
          <div className="h-40 w-full flex items-center justify-center mb-4 relative">
            {step === "qr" && (
              <div className="animate-fadeIn w-24 h-24 rounded-full bg-gray-100 border-2 flex items-center justify-center shadow-sm">
                <Smartphone size={40} className="text-gray-400" />
              </div>
            )}
            {step === "connected" && (
              <div className="animate-fadeIn w-28 h-28 rounded-full bg-green-50 border-4 border-green-200 flex items-center justify-center shadow-md relative">
                <Wifi size={56} className="text-green-600" />
                <div className="absolute -top-1 -right-1 bg-green-500 text-white p-2 rounded-full border-2 border-white">
                  <CheckCircle size={16} />
                </div>
              </div>
            )}
            {step === "uploading" && (
              <div className="animate-fadeIn w-28 h-28 rounded-full border-4 flex items-center justify-center shadow-md" style={{ backgroundColor: themeConfig.secondary, borderColor: themeConfig.border }}>
                <Loader2 size={56} className="animate-spin" style={{ color: themeConfig.primary }} />
              </div>
            )}
            {step === "success" && lastImagePreview && (
              <div className="animate-fadeIn relative w-full h-full p-2 bg-white border rounded-lg shadow-md transform rotate-2 transition hover:rotate-0">
                <img
                  src={lastImagePreview}
                  className="w-full h-full object-cover rounded"
                  alt="Received"
                />
                <div className="absolute -bottom-2 -right-2 bg-green-500 text-white p-1.5 rounded-full shadow border-2 border-white">
                  <CheckCircle size={16} />
                </div>
              </div>
            )}
          </div>

          {/* Text Description */}
          <div className="h-14 mb-4">
            {step === "qr" && (
              <>
                <h3 className="font-bold text-gray-700">Quét mã để kết nối</h3>
                <p className="text-xs text-gray-500 mt-1">
                  Sử dụng Camera/Zalo để quét mã.
                </p>
              </>
            )}
            {step === "connected" && (
              <>
                <h3 className="font-bold text-green-700">
                  Đã kết nối thành công!
                </h3>
                <p className="text-xs text-green-600 mt-1">
                  Đang chờ ảnh chụp từ điện thoại...
                </p>
              </>
            )}
            {step === "uploading" && (
              <>
                <h3 className="font-bold" style={{ color: themeConfig.primary }}>Đang đồng bộ ảnh...</h3>
                <p className="text-xs mt-1" style={{ color: themeConfig.primary }}>
                  Dữ liệu đang được gửi về hệ thống.
                </p>
              </>
            )}
            {step === "success" && (
              <>
                <h3 className="font-bold" style={{ color: themeConfig.primary }}>Đã nhận ảnh mới!</h3>
                <p className="text-xs mt-1" style={{ color: themeConfig.primary }}>
                  Ảnh đã sẵn sàng để chấm.
                </p>
              </>
            )}
          </div>

          {/* MANUAL CONTROL BUTTON (Simulating User Action on Phone) */}
          <div className="w-full pt-4 border-t border-gray-200 border-dashed">
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-2">
              MÔ PHỎNG: CAMERA ĐIỆN THOẠI
            </p>
            <button
              onClick={handleSimulateCapture}
              disabled={step === "qr" || step === "uploading"}
              className={`
                            group relative w-full flex items-center justify-center px-4 py-3 rounded-xl shadow-lg transition-all duration-200
                            ${
                              step === "qr" || step === "uploading"
                                ? "bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200"
                                : "text-white hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] border border-transparent"
                            }
                        `}
              style={(step !== "qr" && step !== "uploading") ? { backgroundColor: themeConfig.primary } : {}}
            >
              <div className="flex items-center font-bold">
                {step === "uploading" ? (
                  <>
                    <Loader2 size={18} className="animate-spin mr-2" />
                    <span>ĐANG GỬI...</span>
                  </>
                ) : (
                  <>
                    <Camera
                      size={18}
                      className={`mr-2 ${step !== "qr" ? "group-hover:rotate-12 transition-transform" : ""}`}
                    />
                    <span>
                      {step === "success"
                        ? "CHỤP ẢNH TIẾP THEO"
                        : "CHỤP & GỬI ẢNH"}
                    </span>
                  </>
                )}
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
