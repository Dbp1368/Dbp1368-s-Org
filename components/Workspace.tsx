import React, { useState, useRef, useEffect, useMemo } from "react";
import { createPortal } from "react-dom";
import { usePortalTarget } from "../hooks/usePortalTarget";
import {
  Maximize2,
  Minimize2,
  AlertCircle,
  Keyboard,
  Clipboard as ClipboardIcon,
  Leaf,
  ImageIcon,
  FileUp,
  X,
  ScanLine,
  Sparkles,
  Trash2,
  Info,
  ArrowRight,
  Copyright,
  Mail,
  Phone,
  Settings,
  Settings2,
  User,
  Upload,
  Check,
  PenTool,
  Layout,
  CheckCircle,
  GraduationCap,
  Scale,
  AlertOctagon,
  BookOpen,
  Printer,
  Download,
  Archive,
  FileJson,
  ListFilter,
  ShieldCheck,
  FileText,
  Lock,
  Unlock,
  Save,
  Edit3,
  Wand2,
  Mic,
  AlertTriangle,
  Pencil,
  ArrowLeft,
  Database,
  Lightbulb,
  Layers,
  ChevronDown,
  ChevronUp,
  ZoomIn,
  ZoomOut,
  FileCode,
  Eye,
  Target,
  Zap,
  Heart,
  BarChart,
  Camera,
  Search,
  Award,
  Grid,
  List,
  FileType,
  ChevronRight,
  RotateCw,
  MonitorPlay,
  HelpCircle,
  File,
  Feather,
  Compass,
  HeartHandshake,
  Bot,
  RotateCcw,
  Smartphone,
  Share2,
  FileCheck,
  Sliders,
} from "lucide-react";
import {
  ThemeConfig,
  ImageFile,
  EvaluationResult,
  SavedRecord,
  DetailedScore,
  RubricLevel,
} from "../types";
import { motion, AnimatePresence } from "motion/react";
import { MobileConnectPanel } from "./MobileConnectModal";
import { CURRICULUM_DATA, CurriculumStandard } from "../data/curriculum";
import { analyzeCompliance } from "../services/geminiService";
import { COMMON_TYPOS } from "../constants";
import { handlePrintReceipt } from "../utils/printUtils";
import { THEMES } from "../constants";
import { GeneralRubricTable } from "./GeneralRubricTable";
import { AssessmentWorkspace } from "./AssessmentWorkspace";
import { NavigationSidebar } from "./NavigationSidebar";

interface WorkspaceProps {
  focusMode: boolean;
  setFocusMode: (val: boolean) => void;
  assignmentGenre: string;
  setAssignmentGenre: (val: string) => void;
  assignmentTopic: string;
  setAssignmentTopic: (val: string) => void;
  assignmentRubric: string;
  setAssignmentRubric: (val: string) => void;
  assessmentType: "regular" | "periodic";
  setAssessmentType: (val: "regular" | "periodic") => void;
  assessmentPeriod: string;
  setAssessmentPeriod: (val: string) => void;
  maxScore: number;
  setMaxScore: (val: number) => void;
  writingMode: "essay" | "paragraph";
  setWritingMode: (val: "essay" | "paragraph") => void;
  gradeLevel: "Lớp 4" | "Lớp 5";
  setGradeLevel: (val: "Lớp 4" | "Lớp 5") => void;
  validationErrors: Record<string, boolean>;
  setValidationErrors: React.Dispatch<
    React.SetStateAction<Record<string, boolean>>
  >;
  studentName: string;
  studentClass: string;
  hasStudentSelected: boolean;
  essayContent: string;
  setEssayContent: React.Dispatch<React.SetStateAction<string>>;
  handleFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  attachedFile: { name: string; type: string } | null;
  removeAttachedFile: () => void;
  selectedImages: ImageFile[];
  setSelectedImages: React.Dispatch<React.SetStateAction<ImageFile[]>>;
  handleOCR: () => void;
  handleGrade: () => void;
  loading: boolean;
  error: string | null;
  themeConfig: ThemeConfig;
  handleRubricFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  isRubricScanning: boolean;
  handleMatrixFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  isMatrixScanning: boolean;
  // Result & Print Props
  currentResult: EvaluationResult | null;
  showResultModal?: boolean;
  setShowResultModal?: (val: boolean) => void;
  savedEvaluations: SavedRecord[];
  onPrintIndividual: (ecoMode: boolean) => void;
  onPrintReport: () => void;
  onExportData: (period?: string) => void;
  authorInfo?: {
    name: string;
    org: string;
    hotline: string;
  };
  // Result Editing Props
  onSaveAndLock: () => void;
  isLocked: boolean;
  setIsLocked: (val: boolean) => void;
  updateFeedback: (field: string, value: string) => void;
  updateEvaluationRow: (
    index: number,
    field: "remark" | "suggestion",
    value: string,
  ) => void;
  updateScores: (newScores: DetailedScore) => void;
  // Metadata for printing/preview
  schoolName: string;
  schoolYear: string;
  teacherName: string;
  schoolLogo: string | null;
  currentThemeKey: string;
  activeNav: number;
  setActiveNav: (val: number) => void;
}

const ThemedSelect = ({
  value,
  options,
  onChange,
  themeConfig,
  placeholder = "Chọn...",
}: any) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="relative w-full">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full h-10 px-3 bg-gray-50 border rounded-lg text-sm font-bold flex justify-between items-center hover:bg-white shadow-sm text-gray-900"
        style={{
          borderColor: themeConfig.border,
          color: value ? themeConfig.primary : undefined,
        }}
      >
        <span className="truncate">{value || placeholder}</span>
        <ChevronDown size={16} />
      </button>
      {isOpen && (
        <div
          className="absolute top-full left-0 right-0 mt-1 bg-white border rounded-lg shadow-xl z-50 max-h-60 overflow-auto"
          onMouseLeave={() => setIsOpen(false)}
        >
          {options.map((opt: string) => (
            <div
              key={opt}
              onClick={() => {
                onChange(opt);
                setIsOpen(false);
              }}
              className="px-3 py-2 text-xs font-bold hover:bg-gray-100 cursor-pointer text-gray-900 flex justify-between items-center"
            >
              {opt}{" "}
              {value === opt && <Check size={12} className="text-green-600" />}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const SearchableSelect = ({
  value,
  options,
  onChange,
  themeConfig,
  placeholder = "Chọn...",
}: any) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Filter options
  const filteredOptions = useMemo(() => {
    if (!searchTerm) return options;
    return options.filter((opt: string) =>
      opt.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [options, searchTerm]);

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setSearchTerm("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Focus input when opening
  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isOpen]);

  const renderOptionText = (text: string) => {
    if (!text) return <span className="text-gray-400">{placeholder}</span>;
    const parts = text.split(':');
    if (parts.length >= 3) {
      const gradePart = parts[0].trim();
      const typePart = parts[1].trim();
      const remainingPart = parts.slice(2).join(':').trim();
      
      const match = remainingPart.match(/^(.*?)\s*\((.*?)\)$/);
      if (match) {
          const title = match[1].trim();
          const details = match[2].trim();
          return (
            <div className="flex flex-col gap-1 w-full text-left">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="px-1.5 py-0.5 bg-purple-100 text-purple-700 rounded-[4px] text-[9px] font-black uppercase tracking-wider shadow-sm">{gradePart}</span>
                <span className="px-1.5 py-0.5 bg-blue-100 text-blue-700 rounded-[4px] text-[9px] font-black uppercase tracking-wider shadow-sm">{typePart}</span>
              </div>
              <div className="font-bold leading-tight text-[12px] mt-0.5" style={{ color: value === text ? themeConfig.primary : "#1f2937" }}>{title}</div>
              <div className="text-gray-500 font-medium text-[10px] italic">{details}</div>
            </div>
          );
      } else {
          return (
            <div className="flex flex-col gap-1 w-full text-left">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="px-1.5 py-0.5 bg-purple-100 text-purple-700 rounded-[4px] text-[9px] font-black uppercase tracking-wider shadow-sm">{gradePart}</span>
                <span className="px-1.5 py-0.5 bg-blue-100 text-blue-700 rounded-[4px] text-[9px] font-black uppercase tracking-wider shadow-sm">{typePart}</span>
              </div>
              <div className="font-bold leading-tight text-[12px] mt-0.5" style={{ color: value === text ? themeConfig.primary : "#1f2937" }}>{remainingPart}</div>
            </div>
          );
      }
    }
    return <span className="font-bold text-[13px]">{text}</span>;
  };

  return (
    <div className="relative w-full" ref={containerRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full min-h-[40px] px-3 py-2 bg-white border rounded-lg text-sm font-bold flex justify-between items-center hover:bg-gray-50 shadow-sm transition-colors text-left"
        style={{
          borderColor: themeConfig.border,
          color: value ? themeConfig.primary : undefined,
        }}
      >
        <div className="flex-1 pr-4 whitespace-normal">{renderOptionText(value)}</div>
        <ChevronDown
          size={16}
          className={`shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div className="mt-2 w-full bg-white border rounded-lg shadow-inner z-50 overflow-hidden flex flex-col max-h-[300px] animate-fadeIn">
          <div className="p-2 border-b bg-gray-50 sticky top-0 z-10">
            <div className="relative">
              <Search
                size={14}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-500 opacity-50"
              />
              <input
                ref={searchInputRef}
                type="text"
                className="w-full pl-8 pr-3 py-1.5 text-xs border rounded bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 text-gray-900"
                placeholder="Tìm kiếm..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="overflow-y-auto flex-1 custom-scrollbar">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((opt: string) => {
                const renderOptionText = (text: string) => {
                  const parts = text.split(':');
                  if (parts.length >= 3) {
                    const gradePart = parts[0].trim();
                    const typePart = parts[1].trim();
                    const remainingPart = parts.slice(2).join(':').trim();
                    
                    const match = remainingPart.match(/^(.*?)\s*\((.*?)\)$/);
                    if (match) {
                        const title = match[1].trim();
                        const details = match[2].trim();
                        return (
                          <div className="flex flex-col gap-1 w-full text-left">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="px-1.5 py-0.5 bg-purple-100 text-purple-700 rounded-[4px] text-[9px] font-black uppercase tracking-wider shadow-sm">{gradePart}</span>
                              <span className="px-1.5 py-0.5 bg-blue-100 text-blue-700 rounded-[4px] text-[9px] font-black uppercase tracking-wider shadow-sm">{typePart}</span>
                            </div>
                            <div className="text-gray-800 font-bold leading-tight text-[12px] mt-0.5">{title}</div>
                            <div className="text-gray-500 font-medium text-[10px] italic">{details}</div>
                          </div>
                        );
                    } else {
                        return (
                          <div className="flex flex-col gap-1 w-full text-left">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="px-1.5 py-0.5 bg-purple-100 text-purple-700 rounded-[4px] text-[9px] font-black uppercase tracking-wider shadow-sm">{gradePart}</span>
                              <span className="px-1.5 py-0.5 bg-blue-100 text-blue-700 rounded-[4px] text-[9px] font-black uppercase tracking-wider shadow-sm">{typePart}</span>
                            </div>
                            <div className="text-gray-800 font-bold leading-tight text-[12px] mt-0.5">{remainingPart}</div>
                          </div>
                        );
                    }
                  }
                  return <span className="text-gray-800 text-[12px] font-bold">{text}</span>;
                };

                return (
                  <div
                    key={opt}
                    onClick={() => {
                      onChange(opt);
                      setIsOpen(false);
                      setSearchTerm("");
                    }}
                    className="px-3 py-2.5 text-xs hover:bg-blue-50 cursor-pointer flex items-center border-b border-gray-50 last:border-0 relative transition-colors"
                  >
                    <div className="flex-1 pr-6">{renderOptionText(opt)}</div>
                    {value === opt && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        <Check size={14} className="text-green-600" />
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="p-4 text-center text-xs text-gray-500 italic opacity-50">
                Không tìm thấy kết quả
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export const Workspace: React.FC<WorkspaceProps> = ({
  activeNav,
  setActiveNav,
  focusMode,
  setFocusMode,
  assignmentGenre,
  setAssignmentGenre,
  assignmentTopic,
  setAssignmentTopic,
  assignmentRubric,
  setAssignmentRubric,
  assessmentType,
  setAssessmentType,
  assessmentPeriod,
  setAssessmentPeriod,
  maxScore,
  setMaxScore,
  writingMode,
  setWritingMode,
  gradeLevel,
  setGradeLevel,
  validationErrors,
  setValidationErrors,
  studentName,
  studentClass,
  hasStudentSelected,
  essayContent,
  setEssayContent,
  handleFileUpload,
  attachedFile,
  removeAttachedFile,
  selectedImages,
  setSelectedImages,
  handleOCR,
  handleGrade,
  loading,
  error,
  themeConfig,
  handleRubricFileUpload,
  isRubricScanning,
  handleMatrixFileUpload,
  isMatrixScanning,
  currentResult,
  showResultModal,
  setShowResultModal,
  savedEvaluations,
  onPrintIndividual,
  onPrintReport,
  onExportData,
  onSaveAndLock,
  isLocked,
  setIsLocked,
  updateFeedback,
  updateEvaluationRow,
  updateScores,
  schoolName,
  schoolYear,
  teacherName,
  schoolLogo,
  currentThemeKey,
  authorInfo,
}) => {
  const activeStep =
    activeNav === 0
      ? 1
      : activeNav === 1
        ? 2
        : activeNav === 3
          ? 3
          : activeNav === 4
            ? 4
            : activeNav === 5
              ? 5
              : activeNav === 6
                ? 6
                : activeNav === 7
                  ? 7
                  : 1;
  const setActiveStep = (step: number) => {
    const navMap: Record<number, number> = {
      1: 0,
      2: 1,
      3: 3,
      4: 4,
      5: 5,
      6: 6,
      7: 7,
    };
    if (navMap[step] !== undefined) setActiveNav(navMap[step]);
  };
  const [activeTab, setActiveTab] = useState<
    "text" | "paste" | "upload_image" | "upload_file"
  >("text");

  // State for Visual Workspace (Shared View Toggles)
  const [previewZoom, setPreviewZoom] = useState(1.0);
  const [imgRotation, setImgRotation] = useState(0);
  const [docViewMode, setDocViewMode] = useState<"image" | "text">("image");

  // --- REFERENCE TABS UI ---
  const [activeRefTab, setActiveRefTab] = useState<
    "rubric" | "instruction" | "outline" | "matrix"
  >("rubric");
  const [step4ActiveMenu, setStep4ActiveMenu] = useState<
    "image" | "text" | "rubric" | "instruction" | "matrix" | "outline"
  >("image");
  const [accordionSection, setAccordionSection] = useState<
    "config" | "reference"
  >("config");

  // Standards Logic
  
  const [currentStandard, setCurrentStandard] =
    useState<CurriculumStandard | null>(null);
  
  const [configConfirmed, setConfigConfirmed] = useState(false);

  useEffect(() => {
    setConfigConfirmed(false);
  }, [assessmentType, assessmentPeriod, maxScore, writingMode, assignmentGenre, gradeLevel]);

  // DRE Mock State
  const [dynamicRubric, setDynamicRubric] = useState<RubricLevel[] | null>(null);
  const [isDRELoading, setIsDRELoading] = useState(false);

  useEffect(() => {
    if (assignmentTopic && assignmentTopic.trim().length > 5) {
      if (!dynamicRubric) {
        setIsDRELoading(true);
        const timer = setTimeout(() => {
          setDynamicRubric([{"criteria":"Bố cục (3 phần)","good":"- Bố cục cực kỳ rõ ràng, cân đối.\n- Mở bài gián tiếp lôi cuốn giới thiệu được cây bàng trên sân trường vào mùa đông; Kết bài mở rộng tự nhiên, gợi suy ngẫm sâu sắc về vai trò của cây.\n- Thân bài phân chia thành các đoạn văn miêu tả rất mạch lạc (từ bao quát đến chi tiết hoạt động/cảnh sắc của cây bàng).","pass":"- Đảm bảo đủ 3 phần: Mở bài (trực tiếp), Thân bài, Kết bài (không mở rộng) truyền thống về cây bàng trên sân trường vào mùa đông.\n- Thân bài có trình tự miêu tả nhất định nhưng cách chia đoạn chưa thực sự rõ rệt.","improvement":"- Bố cục chưa rõ ràng, thiếu một trong ba phần chính.\n- Phần Thân bài viết thành một khối chữ liên tục, hoàn toàn không xuống dòng chia đoạn để tả cây bàng."},{"criteria":"Yếu tố sáng tạo","good":"- Vận dụng linh hoạt, sáng tạo các biện pháp nghệ thuật (So sánh, Nhân hóa) độc đáo để khắc họa thần thái của cây bàng trên sân trường vào mùa đông.\n- Quan sát tinh tế bằng nhiều giác quan làm hình ảnh cây bàng trở nên vô cùng sống động, có hồn.","pass":"- Tả đúng đặc điểm nổi bật riêng biệt của cây bàng trên sân trường vào mùa đông.\n- Sử dụng được ít nhất >= 1 phép so sánh hoặc nhân hóa quen thuộc phù hợp với cây bàng.","improvement":"- Chi tiết miêu tả cây bàng trên sân trường vào mùa đông nghèo nàn, rập khuôn theo văn mẫu.\n- Hoàn toàn không sử dụng bất kỳ biện pháp nghệ thuật tu từ nào."},{"criteria":"Diễn đạt và Từ ngữ","good":"- Sử dụng vốn từ phong phú, giàu tính hình tượng (từ láy gợi hình, gợi thanh tả cây bàng).\n- Câu văn viết đúng cấu trúc ngữ pháp (ưu tiên câu ghép mạch lạc), diễn đạt trôi chảy, giàu cảm xúc.\n- Mắc không quá <= 1 lỗi chính tả/ngữ pháp.","pass":"- Diễn đạt rõ ràng, dùng từ ngữ phù hợp để tả cây bàng trên sân trường vào mùa đông.\n- Viết câu đúng ngữ pháp, rõ nghĩa.\n- Mắc không quá <= 3 lỗi chính tả nhẹ.","improvement":"- Diễn đạt lủng củng, văn phong nói lồng vào văn viết.\n- Dùng từ chưa chính xác khi tả cây bàng, lặp từ nghiêm trọng.\n- Mắc trên >= 4 lỗi chính tả hoặc viết câu cụt/què."}]);
          setIsDRELoading(false);
        }, 800);
        return () => clearTimeout(timer);
      }
    } else {
      setDynamicRubric(null);
    }
  }, [assignmentTopic]);


  const grades = ["Lớp 2", "Lớp 3", "Lớp 4", "Lớp 5"];
  const periods = [
    "Thường xuyên",
    "Giữa kì 1",
    "Học kì 1",
    "Giữa kì 2",
    "Học kì 2",
  ];
  const genres = Array.from(
    new Set(
      CURRICULUM_DATA
        .filter((d) => d.genre.startsWith(gradeLevel))
        .map((d) => d.genre),
    ),
  );

  // Calculate if config is valid to enable Reference System
  const isConfigValid = useMemo(() => {
    return (
      (assessmentType === "regular" ||
        (assessmentType === "periodic" && assessmentPeriod)) &&
      writingMode &&
      assignmentGenre
    );
  }, [
    assessmentType,
    assessmentPeriod,
    writingMode,
    assignmentGenre,
  ]);

  useEffect(() => {
    if (genres.length > 0 && !genres.includes(assignmentGenre))
      setAssignmentGenre(genres[0]);
    else if (genres.length === 0) setAssignmentGenre("");
  }, [genres, assignmentGenre]);

  useEffect(() => {
    const found = CURRICULUM_DATA.find(
      (d) => d.genre === assignmentGenre,
    );
    if (found && found.type !== writingMode) {
        setWritingMode(found.type);
    }
    setCurrentStandard(found || null);
    if (found) {
      if (assessmentType === "periodic") {
        setActiveRefTab("matrix");
        setStep4ActiveMenu("matrix");
      } else {
        setActiveRefTab("rubric");
        setStep4ActiveMenu("rubric");
      }
    }
  }, [assignmentGenre, assessmentType]);

  // Calculate generic sidebar groups based on active step
  const sidebarGroups = useMemo(() => {
    const groups = [];
    if (activeStep === 1) {
      groups.push({
        title: "TỔNG QUAN",
        items: [
          {
            id: "guide",
            label: "Hướng dẫn sử dụng",
            icon: Info,
            isActive: true,
          },
        ],
      });
    } else if (activeStep === 3) {
      groups.push({
        title: "PHƯƠNG THỨC NHẬP",
        items: [
          {
            id: "text",
            label: "Nhập văn bản",
            icon: Keyboard,
            isActive: activeTab === "text",
            onClick: () => setActiveTab("text"),
          },
          {
            id: "paste",
            label: "Dán nội dung",
            icon: ClipboardIcon,
            isActive: activeTab === "paste",
            onClick: () => setActiveTab("paste"),
          },
          {
            id: "upload_image",
            label: "Tải ảnh lên",
            icon: ImageIcon,
            isActive: false,
            onClick: () => imageInputRef.current?.click(),
          },
          {
            id: "upload_file",
            label: "Tải file lên",
            icon: FileUp,
            isActive: false,
            onClick: () => fileInputRef.current?.click(),
          },
        ],
      });
    } else if (activeStep === 2 || activeStep === 4 || activeStep === 5) {
      if ((activeStep === 2 && configConfirmed) || activeStep === 4) {
        groups.push({
          title: "HỆ QUY CHIẾU & RUBRIC",
          items: [
            {
              id: "rubric",
              label: "Tiêu chí",
              icon: ListFilter,
              isActive: step4ActiveMenu === "rubric",
              onClick: () => {
                setStep4ActiveMenu("rubric");
                setActiveRefTab("rubric");
              },
            },
            {
              id: "instruction",
              label: "Hướng dẫn chấm",
              icon: FileText,
              isActive: step4ActiveMenu === "instruction",
              onClick: () => {
                setStep4ActiveMenu("instruction");
                setActiveRefTab("instruction");
              },
            },
            {
              id: "outline",
              label: "Dàn ý",
              icon: Lightbulb,
              isActive: step4ActiveMenu === "outline",
              onClick: () => {
                setStep4ActiveMenu("outline");
                setActiveRefTab("outline");
              },
            },
            {
              id: "matrix",
              label: "Ma trận",
              icon: Grid,
              isActive: step4ActiveMenu === "matrix",
              onClick: () => {
                setStep4ActiveMenu("matrix");
                setActiveRefTab("matrix");
              },
            },
          ],
        });
      }

      if (activeStep === 4 || activeStep === 5) {
        groups.push({
        title: "XEM BÀI THI",
        items: [
          {
            id: "img",
            label: "Ảnh Scan",
            icon: ImageIcon,
            isActive:
              activeStep === 4
                ? step4ActiveMenu === "image"
                : docViewMode === "image",
            onClick: () => {
              if (activeStep === 4) setStep4ActiveMenu("image");
              setDocViewMode("image");
            },
          },
          {
            id: "txt",
            label: "Văn bản",
            icon: FileText,
            isActive:
              activeStep === 4
                ? step4ActiveMenu === "text"
                : docViewMode === "text",
            onClick: () => {
              if (activeStep === 4) setStep4ActiveMenu("text");
              setDocViewMode("text");
            },
          },
        ],
      });
      }
    } else if (activeStep === 6) {
      groups.push({
        title: "IN ẤN & BÁO CÁO",
        items: [
          {
            id: "individual",
            label: "In phiếu cá nhân",
            icon: FileText,
            isActive: true,
          },
          { id: "class", label: "In báo cáo lớp", icon: List, isActive: false },
        ],
      });
    } else if (activeStep === 7) {
      groups.push({
        title: "LƯU TRỮ",
        items: [
          {
            id: "export",
            label: "Xuất dữ liệu",
            icon: Download,
            isActive: true,
          },
        ],
      });
    }
    return groups;
  }, [activeStep, accordionSection, docViewMode, activeRefTab]);

  // Print Settings & Preview
  const [ecoMode, setEcoMode] = useState(false);
  const [printZoom, setPrintZoom] = useState(1.0);

  // Refs
  const imageInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textInputRef = useRef<HTMLTextAreaElement>(null);
  const rubricFileInputRef = useRef<HTMLInputElement>(null);
  const matrixFileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (currentResult && !loading && activeStep < 5) setActiveStep(5);
  }, [currentResult, loading]);

  const handleScoreChange = (type: keyof DetailedScore, value: string) => {
    if (!currentResult?.scores) return;
    const numVal = parseFloat(value) || 0;
    const newScores = { ...currentResult.scores, [type]: numVal };
    newScores.total =
      Math.round(
        (newScores.part1 +
          newScores.part2 +
          newScores.part3) *
          100,
      ) / 100;
    updateScores(newScores);
  };

  const handleImageInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files) as File[];
      files.forEach((file) => {
        const reader = new FileReader();
        reader.onloadend = () =>
          setSelectedImages((prev) => [
            ...prev,
            {
              id: Date.now() + Math.random(),
              mimeType: file.type,
              data: (reader.result as string).split(",")[1],
              preview: reader.result as string,
              name: file.name,
            },
          ]);
        reader.readAsDataURL(file);
      });
      e.target.value = "";
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    const items = e.clipboardData.items;
    let foundImage = false;
    for (let i = 0; i < items.length; i++) {
      if (items[i].type.indexOf("image") !== -1) {
        const blob = items[i].getAsFile();
        if (blob) {
          foundImage = true;
          const reader = new FileReader();
          reader.onloadend = () => {
            const result = reader.result as string;
            setSelectedImages((prev) => [
              ...prev,
              {
                id: Date.now() + Math.random(),
                mimeType: blob.type,
                data: result.split(",")[1],
                preview: result,
                name: `Ảnh dán ${new Date().toLocaleTimeString()}`,
              },
            ]);
          };
          reader.readAsDataURL(blob);
        }
      }
    }
  };

  const handlePeriodChange = (val: string) => {
    if (val === "Thường xuyên") {
      setAssessmentType("regular");
      setAssessmentPeriod("Thường xuyên");
    } else {
      setAssessmentType("periodic");
      setAssessmentPeriod(val);
    }
  };

  const getTabClass = (step: number) =>
    `flex items-center rounded-t-lg font-bold uppercase transition-all border-t border-l border-r whitespace-nowrap px-4 py-2.5 text-xs ${activeStep === step ? "border-transparent shadow-[0_-2px_5px_rgba(0,0,0,0.1)] translate-y-[1px]" : "bg-white/10 text-white/90 border-transparent hover:bg-white/20 hover:text-white"}`;
  const getTabStyle = (step: number) => ({
    backgroundColor: activeStep === step ? themeConfig.secondary : undefined,
    color: activeStep === step ? themeConfig.primary : undefined,
  });

  // Generate Preview HTML for Step 6 (Print)
  const previewHtml = useMemo(() => {
    if (!currentResult) return "";
    const date = new Date().toLocaleDateString("vi-VN");
    const essayText =
      currentResult.original_text || currentResult.corrected_text || "";
    const essayDisplay = essayText
      .replace(
        /<comment-tag.*?text="(.*?)".*?>(.*?)<\/comment-tag>/g,
        '<u style="text-decoration: wavy underline red;">$2</u>',
      )
      .replace(/<[^>]*>/g, (match) => (match.includes("u style") ? match : ""))
      .split("\n")
      .map((line) =>
        line.trim()
          ? `<p style="margin-bottom: 6px; text-indent: 20px; text-align: justify; text-justify: inter-word;">${line}</p>`
          : "",
      )
      .join("");

    const currentTheme = THEMES[currentThemeKey];
    const logoHtml = schoolLogo
      ? `<img src="${schoolLogo}" style="height: 60px; display: block; margin: 0 auto 10px auto;" alt="Logo"/>`
      : `<h1>${schoolName}</h1>`;

    const themeColor = ecoMode ? "black" : currentTheme.primary;
    const themeBg = ecoMode ? "white" : currentTheme.secondary;
    const ecoCSS = ecoMode
      ? `body { background: white !important; color: black !important; } .page { box-shadow: none !important; border: 1px solid #ddd !important; } .info-box, th, .feedback-box, .score-box, .criteria-header { background-color: white !important; border: 1px solid #000 !important; color: black !important; } .header h1, .header h2, .section-title, .feedback-title { color: black !important; } .score-total { color: black !important; }`
      : "";

    const isPeriodic = currentResult.assessmentType === "periodic";

    const titleText = isPeriodic
      ? `PHIẾU ĐÁNH GIÁ KẾT QUẢ HỌC TẬP${assessmentPeriod ? ` - ${assessmentPeriod.toUpperCase()}` : ""}`
      : "PHIẾU ĐÁNH GIÁ THƯỜNG XUYÊN";

    let scoreHtml = "";
    if (isPeriodic && currentResult.scores && currentResult.scores.total > 0) {
      scoreHtml = `
          <div class="score-box">
              <div class="score-item"><div>BỐ CỤC</div><b>${currentResult.scores.part1 || 0}</b></div>
              <div class="score-item"><div>SÁNG TẠO</div><b>${currentResult.scores.part2 || 0}</b></div>
              <div class="score-item"><div>DIỄN ĐẠT</div><b>${currentResult.scores.part3 || 0}</b></div>
              <div class="score-item total"><div style="font-size: 10pt;">TỔNG ĐIỂM</div><b class="score-total">${currentResult.scores.total || 0}</b></div>
          </div>
          `;
    }

    return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
            <title>Phiếu Nhận Xét</title>
            <link href="https://fonts.googleapis.com/css2?family=Roboto+Slab:wght@400;700&family=Playfair+Display:ital,wght@0,700;1,400&family=Roboto+Mono:wght@400;700&display=swap" rel="stylesheet">
            <style>
                /* HIDE SCROLLBARS */
                ::-webkit-scrollbar { display: none; }
                html { -ms-overflow-style: none; scrollbar-width: none; }

                @page { size: A4; margin: 1cm 2cm; }
                body { font-family: "Times New Roman", serif; background: #eee; margin: 0; padding: 20px; box-sizing: border-box; font-size: 14pt; } 
                .document-container { 
                    width: 100%;
                    max-width: 210mm; /* A4 width restriction on Desktop */
                    min-height: 297mm;
                    background: white;
                    padding: 1.5cm 2cm;
                    margin: 0 auto;
                    box-shadow: 0 0 10px rgba(0,0,0,0.1);
                    position: relative;
                    box-sizing: border-box;
                } 
                .header { text-align: center; margin-bottom: 20px; } 
                .header h1 { color: ${themeColor}; font-size: 18pt; margin: 0; text-transform: uppercase; font-weight: 700; } 
                .header h2 { color: ${themeColor}; font-family: 'Playfair Display', serif; font-size: 22pt; font-weight: bold; margin: 5px 0; text-transform: uppercase; } 
                .header .sub { font-size: 11pt; font-style: italic; color: #7f8c8d; } 
                .info-box { display: flex; justify-content: space-between; background-color: ${themeBg}; padding: 8px 15px; border-radius: 6px; border-left: 4px solid ${themeColor}; margin-bottom: 15px; font-size: 14pt; flex-wrap: wrap; gap: 5px; } 
                .info-box div { white-space: nowrap; }
                .info-box span { font-weight: bold; color: #2c3e50; } 
                .section-title { color: ${themeColor}; font-weight: bold; font-size: 14pt; text-transform: uppercase; margin-top: 20px; margin-bottom: 8px; border-bottom: 1px solid #bdc3c7; padding-bottom: 4px; font-family: 'Roboto Slab', serif; } 
                .content-box { text-align: justify; text-justify: inter-word; font-size: 14pt; line-height: 1.5; padding: 10px; background: #fff; border: 1px solid #eee; border-radius: 4px; margin-bottom: 15px; word-wrap: break-word; } 
                
                /* RESPONSIVE TABLE */
                table { width: 100%; border-collapse: collapse; margin-top: 5px; table-layout: fixed; } 
                th, td { border: 1px solid #bdc3c7; padding: 8px; vertical-align: top; font-size: 14pt; word-wrap: break-word; } 
                th { background-color: ${themeBg}; color: ${themeColor}; text-align: left; font-weight: bold; text-transform: uppercase; font-size: 12pt; }
                .criteria-cell { font-weight: bold; width: 33%; background-color: #f9f9f9; } /* 1/3 width */
                
                .feedback-box { margin-top: 20px; padding: 15px; border: 2px dashed ${themeColor}; background-color: ${themeBg}; border-radius: 8px; page-break-inside: avoid; text-align: justify; position: relative; font-size: 14pt; } 
                .feedback-box p { color: #000 !important; font-weight: 500; }
                .feedback-title { font-weight: bold; text-transform: uppercase; color: ${themeColor}; border-bottom: 1px dashed ${themeColor}; padding-bottom: 5px; margin-bottom: 10px; font-size: 14pt; } 
                
                .score-box { display: flex; justify-content: space-between; background-color: white; border: 2px solid ${themeColor}; border-radius: 8px; padding: 8px 0; margin-bottom: 15px; }
                .score-item { flex: 1; text-align: center; border-right: 1px dashed #ccc; padding: 0 5px; }
                .score-item:last-child { border-right: none; }
                .score-item div { font-size: 10pt; color: #666; text-transform: uppercase; margin-bottom: 2px; }
                .score-item b { font-size: 14pt; color: #333; }
                .score-item.total b { font-size: 18pt; color: ${themeColor}; font-weight: 900; }
                
                .signature-section { display: flex; justify-content: space-between; margin-top: 20px; align-items: flex-end; }
                .level-badge { border: 1px solid #333; padding: 3px 10px; border-radius: 20px; font-weight: bold; font-size: 12pt; text-transform: uppercase; display: inline-block; margin-left: 5px; }
                .copyright-footer { margin-top: 40px; border-top: 1px solid #ccc; padding-top: 10px; text-align: center; font-size: 10pt; color: #7f8c8d; font-family: 'Roboto Mono', monospace; }
                .copyright-footer strong { color: #555; font-weight: bold; }
                .copyright-item { display: inline-block; margin: 0 10px; }
                
                /* MOBILE ADJUSTMENTS */
                @media screen and (max-width: 768px) {
                    body { padding: 0; background: white; font-size: 12pt; }
                    .document-container { 
                        width: 100%; 
                        max-width: 100%; 
                        padding: 15px; 
                        box-shadow: none; 
                        min-height: auto;
                    }
                    .header h1 { font-size: 16pt; }
                    .header h2 { font-size: 18pt; }
                    .info-box { flex-direction: column; align-items: flex-start; font-size: 12pt; }
                    .score-box { flex-wrap: wrap; }
                    .score-item { border-right: none; border-bottom: 1px dashed #ccc; padding: 5px; min-width: 45%; }
                    .signature-section { flex-direction: column; align-items: flex-end; gap: 20px; }
                    th, td { font-size: 12pt; padding: 4px; }
                    .criteria-cell { width: 35%; }
                    .content-box { font-size: 12pt; text-align: left; }
                    .feedback-box { font-size: 12pt; }
                    img { max-width: 100%; height: auto; }
                }

                @media print {
                    body { background: white; padding: 0; margin: 0; font-size: 14pt; }
                    .document-container { width: 210mm; max-width: none; box-shadow: none; margin: 0; border: none; padding: 0; }
                }
                ${ecoCSS}
            </style>
        </head>
        <body>
          <div class="document-container">
              <div class="header">
                  ${logoHtml}
                  ${!schoolLogo ? `<h2 style="font-family: 'Roboto Mono', monospace;">Năm học: ${schoolYear}</h2>` : `<div style="font-size: 11pt; font-weight: bold; color: #555; margin-bottom: 5px; font-family: 'Roboto Mono', monospace;">Năm học: ${schoolYear}</div>`}
                  <h2>${titleText}</h2>
                  <div class="sub">Môn: Tiếng Việt (Phân môn Tập làm văn)</div>
              </div>
              
              <div class="info-box">
                <div>Học sinh: <span>${studentName}</span></div>
                <div>Lớp: <span>${studentClass || "..........."}</span></div>
                <div>Ngày: <span>${date}</span></div>
              </div>
              
              <div style="margin-bottom: 15px; font-size: 14pt; border-bottom: 1px solid #eee; padding-bottom: 5px;">
                <b>Đề bài:</b> ${assignmentTopic}
              </div>
              
              <div class="section-title">I. BÀI LÀM CỦA HỌC SINH (TRÍCH ĐOẠN / TOÀN VĂN)</div>
              <div class="content-box">${essayDisplay}</div>
              
              <div class="section-title">II. CHI TIẾT ĐÁNH GIÁ</div>
              ${isPeriodic ? scoreHtml : ""}
              
              <table>
                <thead><tr><th>Tiêu chí đánh giá</th><th>Nhận xét chi tiết & Góp ý</th></tr></thead>
                <tbody>
                    ${currentResult.evaluation_table
                      .map(
                        (row: any) => `
                    <tr><td class="criteria-cell">${row.criteria}</td><td><div style="margin-bottom: 4px;">${row.remark}</div><div style="font-style:italic; color:#666; font-size: 13pt;">👉 Gợi ý: ${row.suggestion}</div></td></tr>`,
                      )
                      .join("")}
                </tbody>
              </table>
              
              <div class="feedback-box">
                  <div class="feedback-title">NHẬN XÉT CỦA GIÁO VIÊN</div>
                  <p><b>Tổng quan:</b> ${currentResult.teacher_feedback.general_comment || "..."}</p>
                  <p>🌟 <b>Điểm sáng:</b> ${currentResult.teacher_feedback.praise}</p>
                  <p>🌱 <b>Góc bồi dưỡng:</b> ${currentResult.teacher_feedback.improvement}</p>
                  ${currentResult.teacher_feedback.handwriting_comment ? `<p style="margin-top: 8px; border-top: 1px dashed #ccc; padding-top: 5px;">✍️ <b>Chữ viết:</b> ${currentResult.teacher_feedback.handwriting_comment}</p>` : ""}
                  <div class="signature-section">
                      <div><b>Đánh giá chung:</b> <span class="level-badge">${currentResult.teacher_feedback.level}</span></div>
                      <div style="text-align: center; margin-right: 20px;"><div style="margin-bottom: 40px; font-style: italic; font-size: 12pt;">Giáo viên chấm bài</div><b style="text-transform: uppercase; font-size: 14pt;">${teacherName}</b></div>
                  </div>
              </div>

              <div class="copyright-footer">
                  <span class="copyright-item">Tác giả: <strong>NGUYỄN THỊ HUYỀN LƯƠNG</strong></span> •
                  <span class="copyright-item">Email: <strong>nguyenluong@moet.edu.vn</strong></span> •
                  <span class="copyright-item">Hotline: <strong>091 696 3688</strong></span>
              </div>
          </div>
        </body></html>`;
  }, [
    currentResult,
    studentName,
    studentClass,
    schoolLogo,
    schoolName,
    schoolYear,
    assignmentTopic,
    teacherName,
    currentThemeKey,
    ecoMode,
    assessmentPeriod,
  ]);

  const handleDownloadHtml = () => {
    const blob = new Blob([previewHtml], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Phieu_Danh_Gia_${studentName.replace(/\s+/g, "_")}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleShare = async () => {
    const fileName = `Phieu_Nhan_Xet_${studentName.replace(/\s+/g, "_")}.html`;
    const file = new File([previewHtml], fileName, { type: "text/html" });

    // Check if Web Share API is supported
    if (navigator.share) {
      const shareData = {
        files: [file],
        title: `Phiếu Nhận Xét - ${studentName}`,
        text: `Gửi phụ huynh phiếu nhận xét của em ${studentName}.`,
      };

      // Check if the specific data is shareable (especially the file)
      if (navigator.canShare && navigator.canShare(shareData)) {
        try {
          await navigator.share(shareData);
          return; // Success
        } catch (error) {
          console.log("Error sharing", error);
          // User cancelled or other error.
          // Only alert if it's not a user cancellation to avoid spam
          if ((error as any).name !== "AbortError") {
            // Fallthrough to download option
          } else {
            return; // User cancelled
          }
        }
      }
    }

    // Fallback logic
    const confirmed = window.confirm(
      "Thiết bị hoặc trình duyệt này chưa hỗ trợ gửi file trực tiếp qua Zalo/Mess.\n\nBạn có muốn TẢI FILE về máy để tự gửi thủ công không?",
    );
    if (confirmed) {
      handleDownloadHtml();
    }
  };

  const ReferenceContent = () => (
    <div className="flex flex-col h-full bg-white rounded-lg overflow-hidden border border-gray-200 shadow-sm">
      {/* Content Body */}
      <div className="w-full flex-1 overflow-y-auto p-4 custom-scrollbar relative bg-white">
        <AnimatePresence mode="wait">
          {activeRefTab === "rubric" && (
            <motion.div
              key="rubric"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5 shadow-sm">
                  <h4 className="flex items-center text-[12px] font-black text-emerald-700 uppercase mb-3">
                    <CheckCircle size={14} className="mr-1.5" /> Yêu cầu cần đạt
                  </h4>
                  <ul className="space-y-2 text-[13px] text-emerald-900 leading-relaxed list-disc list-outside pl-4">
                    {currentStandard?.standard_requirements?.map((req, i) => (
                      <li key={i}>{req}</li>
                    )) || <li>Đang cập nhật...</li>}
                  </ul>
                </div>
                <div className="bg-orange-50 border border-orange-100 rounded-2xl p-5 shadow-sm">
                  <h4 className="flex items-center text-[12px] font-black text-orange-700 uppercase mb-3">
                    <Sparkles size={14} className="mr-1.5" /> Yêu cầu nâng cao
                  </h4>
                  <ul className="space-y-2 text-[13px] text-orange-900 leading-relaxed list-disc list-outside pl-4">
                    {currentStandard?.advanced_requirements?.map((req, i) => (
                      <li key={i}>{req}</li>
                    )) || <li>Đang cập nhật...</li>}
                  </ul>
                </div>
              </div>

              
              {isDRELoading ? (
                 <div className="mt-4 flex flex-col items-center justify-center p-8 bg-gray-50 rounded-2xl h-[300px] border border-gray-200">
                    <div className="w-8 h-8 rounded-full border-4 border-emerald-500 border-t-transparent animate-spin mb-4" style={{ borderColor: themeConfig.primary, borderTopColor: "transparent" }}></div>
                    <p className="text-sm font-bold text-gray-700 animate-pulse">Dynamic Rubric Engine (DRE) đang phân tích đề bài...</p>
                 </div>
              ) : (dynamicRubric || currentStandard?.rubric) ? (
                <div className="mt-4 p-0 bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                  <div className="bg-gray-50/80 p-3 border-b border-gray-200 flex items-center justify-between">
                    <h4 className="text-[11px] font-black uppercase tracking-widest flex items-center" style={{ color: themeConfig.primary }}>
                      <Wand2 size={12} className="mr-1.5" />
                      {dynamicRubric ? "Rubric chi tiết (Đã Ánh Xạ Theo Đề Bài)" : "Chi tiết Rubric"}
                    </h4>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left border-collapse">
                      <thead className="bg-white">
                        <tr>
                          <th className="p-4 border-b border-r border-gray-100 font-bold text-gray-500 w-[20%] uppercase text-[11px]">
                            Tiêu chí
                          </th>
                          <th className="p-4 border-b border-r border-gray-100 font-bold w-[26%] uppercase text-[11px]" style={{ color: themeConfig.primary }}>
                            Tốt (A+)
                          </th>
                          <th className="p-4 border-b border-r border-gray-100 font-bold w-[27%] uppercase text-[11px]" style={{ color: themeConfig.primary }}>
                            Đạt (A)
                          </th>
                          <th className="p-4 border-b border-gray-100 font-bold text-red-600 w-[27%] uppercase text-[11px]">
                            Chưa đạt (C)
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {(dynamicRubric || currentStandard?.rubric)?.map((r, idx) => (
                          <tr
                            key={idx}
                            className="bg-white hover:bg-gray-50/50 transition-colors"
                          >
                            <td className="p-4 border-r border-gray-100 font-bold text-gray-800 align-top text-[13px]">
                              {r.criteria}
                            </td>
                            <td className="p-4 border-r border-gray-100 text-gray-600 align-top leading-relaxed text-[13px] whitespace-pre-line">
                              {r.good}
                            </td>
                            <td className="p-4 border-r border-gray-100 text-gray-600 align-top leading-relaxed text-[13px] whitespace-pre-line">
                              {r.pass}
                            </td>
                            <td className="p-4 text-gray-600 align-top leading-relaxed text-[13px] whitespace-pre-line">
                              {r.improvement}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <div className="mt-4 flex flex-col items-center justify-center p-8 bg-gray-50 rounded-2xl h-[300px] border-2 border-dashed border-gray-200 text-gray-500">
                  <Wand2 size={48} className="mb-4 opacity-50" style={{ color: themeConfig.primary }} />
                  <p className="text-sm font-bold uppercase mb-2 text-gray-700">
                    Chưa có chi tiết Rubric
                  </p>
                  <p className="text-[13px] text-center text-gray-500 max-w-sm leading-relaxed">
                    Hệ thống Dynamic Rubric Engine (DRE) sẽ tự động phân tích cú pháp đề bài và ánh xạ để sinh ra bảng Rubric chi tiết theo thời gian thực khi bạn nhập đề bài.
                  </p>
                </div>
              )}

            </motion.div>
          )}

          {activeRefTab === "instruction" && (
            <motion.div
              key="instruction"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <GeneralRubricTable />

              <div className="flex justify-between items-center mb-1 mt-3">
                <label className="text-xs font-bold text-gray-900 uppercase">
                  RUBRIC tự động của hệ thống và cá nhân tải lên
                </label>
                <button
                  onClick={() => rubricFileInputRef.current?.click()}
                  className="text-[10px] font-bold px-2 py-1 rounded bg-blue-50 text-blue-600 hover:bg-blue-100 flex items-center border border-blue-100"
                >
                  {isRubricScanning ? (
                    <ScanLine size={10} className="animate-spin mr-1" />
                  ) : (
                    <Upload size={10} className="mr-1" />
                  )}
                  {isRubricScanning ? "Đang đọc ảnh..." : "Tải ảnh Rubric"}
                </button>
                <input
                  ref={rubricFileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleRubricFileUpload}
                />
              </div>
              <textarea
                className={`w-full flex-1 p-3 border rounded-xl focus:ring-2 focus:outline-none text-[13px] leading-relaxed ${validationErrors.rubric ? "border-red-300 bg-red-50" : "border-gray-200 bg-white"}`}
                style={
                  {
                    "--tw-ring-color": themeConfig.primary,
                  } as React.CSSProperties
                }
                value={assignmentRubric}
                onChange={(e) => setAssignmentRubric(e.target.value)}
                placeholder="Hệ thống sẽ tự động xây dựng Rubric theo đề bài. GV cũng có thể tải lên, hoặc dán/nhập Rubric chấm của riêng mình vào đây..."
              />
            </motion.div>
          )}

          {activeRefTab === "matrix" && currentStandard?.grading_matrix && (
            <motion.div
              key="matrix"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-4 pt-2"
            >
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-[12px] font-black text-gray-800 uppercase">
                  MA TRẬN ĐIỂM (Tham khảo)
                </h4>
                <button
                  onClick={() => matrixFileInputRef.current?.click()}
                  className="text-[11px] font-bold px-3 py-1.5 rounded-lg flex items-center border transition-colors hover:brightness-95" style={{ backgroundColor: themeConfig.secondary, color: themeConfig.primary, borderColor: themeConfig.border }}
                >
                  {isMatrixScanning ? (
                    <ScanLine size={12} className="animate-spin mr-1.5" />
                  ) : (
                    <Upload size={12} className="mr-1.5" />
                  )}
                  {isMatrixScanning ? "Đang đọc..." : "TẢI MA TRẬN KHÁC"}
                </button>
                <input
                  ref={matrixFileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleMatrixFileUpload}
                />
              </div>

              {currentStandard.grading_matrix.map((item, idx) => (
                <div
                  key={idx}
                  className="border border-gray-200 rounded-lg overflow-hidden shadow-sm"
                >
                  <div className="bg-gray-50 px-3 py-2.5 border-b border-gray-200 flex justify-between items-center">
                    <span className="font-bold text-sm text-gray-900">
                      {item.criteria}
                    </span>
                    <span className="px-2 py-0.5 border text-xs font-bold rounded-full shadow-sm" style={{ backgroundColor: themeConfig.secondary, color: themeConfig.primary, borderColor: themeConfig.border }}>
                      {item.weight}% điểm
                    </span>
                  </div>
                  <div className="p-3 text-xs space-y-3 bg-white">
                    <p className="text-gray-600 italic mb-2 leading-relaxed">
                      {item.description}
                    </p>
                    <div className="grid grid-cols-1 gap-2">
                      <div className="flex items-start gap-2 p-2 rounded bg-emerald-50/50 border border-emerald-100/50">
                        <CheckCircle
                          size={14}
                          className="text-emerald-600 mt-0.5 shrink-0"
                        />{" "}
                        <span className="text-gray-800 leading-snug">
                          <b className="text-emerald-700">Chuẩn (A+):</b>{" "}
                          {item.levels.good}
                        </span>
                      </div>
                      <div className="flex items-start gap-2 p-2 rounded bg-blue-50/50 border border-blue-100/50">
                        <Check
                          size={14}
                          className="mt-0.5 shrink-0" style={{ color: themeConfig.primary }}
                        />{" "}
                        <span className="text-gray-800 leading-snug">
                          <b style={{ color: themeConfig.primary }}>Đạt (A):</b>{" "}
                          {item.levels.pass}
                        </span>
                      </div>
                      <div className="flex items-start gap-2 p-2 rounded bg-rose-50/50 border border-rose-100/50">
                        <AlertTriangle
                          size={14}
                          className="text-rose-500 mt-0.5 shrink-0"
                        />{" "}
                        <span className="text-gray-800 leading-snug">
                          <b className="text-rose-600">Chưa đạt (C):</b>{" "}
                          {item.levels.fail}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeRefTab === "outline" && currentStandard?.structure && (
            <motion.div
              key="outline"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-4 text-sm text-gray-800 leading-relaxed whitespace-pre-wrap font-medium pt-2"
            >
              <div className="p-4 rounded-xl border shadow-sm" style={{ backgroundColor: themeConfig.secondary, borderColor: themeConfig.border }}>
                <h4 className="font-bold mb-3 uppercase text-xs flex items-center" style={{ color: themeConfig.primary }}>
                  <Layout size={14} className="mr-2" /> TIÊU CHÍ NỘI DUNG &
                  TRIỂN KHAI THEO TỪNG DẠNG BÀI — TỐI ĐA 4,0 ĐIỂM
                </h4>
                <div className="pl-1 leading-loose">
                  {currentStandard.structure}
                </div>
              </div>
              {currentStandard.detailed_outline && (
                <div className="p-4 rounded-xl border shadow-sm" style={{ backgroundColor: themeConfig.secondary, borderColor: themeConfig.border }}>
                  <h4 className="font-bold mb-3 uppercase text-xs flex items-center" style={{ color: themeConfig.primary }}>
                    <ListFilter size={14} className="mr-2" /> Dàn ý chi tiết /
                    Gợi ý
                  </h4>
                  <div className="pl-1">{currentStandard.detailed_outline}</div>
                </div>
              )}
            </motion.div>
          )}

          {activeRefTab === "outline" && !currentStandard?.structure && (
            <motion.div
              key="outline-empty"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col items-center justify-center p-8 bg-gray-50 rounded-2xl h-full border-2 border-dashed border-gray-200 text-gray-500"
            >
              <Lightbulb size={48} className="mb-4 text-gray-300" />
              <p className="text-sm font-bold uppercase mb-2 text-gray-700">
                Chưa có dàn ý gợi ý
              </p>
              <p className="text-[13px] text-center text-gray-500 max-w-sm leading-relaxed">
                Hệ thống sẽ dựa trên đề bài cụ thể để tự động thiết lập tiêu chí
                nội dung và dàn ý khi thực hiện đánh giá.
              </p>
            </motion.div>
          )}

          {/* Fallback for empty states */}
          {activeRefTab === "matrix" && !currentStandard?.grading_matrix && (
            <motion.div
              key="matrix-empty"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col items-center justify-center p-8 bg-gray-50 rounded-2xl h-full border-2 border-dashed border-gray-200 text-gray-500 relative"
            >
              <div className="absolute top-4 right-4">
                <button
                  onClick={() => matrixFileInputRef.current?.click()}
                  className="text-[11px] font-bold px-3 py-1.5 rounded-lg bg-white flex items-center border shadow-sm transition-all hover:shadow hover:brightness-95" style={{ color: themeConfig.primary, borderColor: themeConfig.border }}
                >
                  {isMatrixScanning ? (
                    <ScanLine size={12} className="animate-spin mr-1.5" />
                  ) : (
                    <Upload size={12} className="mr-1.5" />
                  )}
                  {isMatrixScanning ? "Đang đọc ảnh..." : "TẢI ẢNH MA TRẬN"}
                </button>
                <input
                  ref={matrixFileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleMatrixFileUpload}
                />
              </div>

              <Grid size={48} className="mb-4 text-gray-300" />
              <p className="text-sm font-bold uppercase mb-2 text-gray-700">
                Chưa có ma trận điểm mặc định
              </p>
              <p className="text-[13px] text-center text-gray-500 max-w-sm leading-relaxed mb-4">
                Hệ thống sẽ dựa trên tiêu chí nội dung và thiết lập để tự động
                phân bổ trọng số điểm phù hợp khi thực hiện phân tích AI đánh
                giá.
              </p>
              <button
                onClick={() => matrixFileInputRef.current?.click()}
                className={`px-6 py-2.5 rounded-xl font-bold uppercase text-xs flex items-center justify-center transition-all shadow-sm ${isMatrixScanning ? "opacity-50" : "text-white hover:shadow-md brightness-100 hover:brightness-110"}`} style={{ backgroundColor: isMatrixScanning ? themeConfig.secondary : themeConfig.primary, color: isMatrixScanning ? themeConfig.primary : "white" }}
              >
                {isMatrixScanning ? (
                  <ScanLine size={16} className="animate-spin mr-2" />
                ) : (
                  <Upload size={16} className="mr-2" />
                )}
                {isMatrixScanning ? "ĐANG ĐỌC..." : "TẢI ẢNH MA TRẬN LÊN"}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );

  const configSidebarContent = activeStep === 2 || activeStep === 4 ? (
    <div className="w-full h-full flex flex-col gap-4 overflow-y-auto custom-scrollbar pb-20 pointer-events-auto">
      {activeStep === 2 && !configConfirmed && (
        <div className="w-full flex flex-col bg-white rounded-xl overflow-visible shrink-0 shadow-sm border" style={{ borderColor: themeConfig.border }}>
          <div className="p-3 border-b border-gray-100 flex justify-between items-center rounded-t-xl" style={{ backgroundColor: themeConfig.secondary }}>
            <h2 className="font-black text-[11px] uppercase flex items-center tracking-wide" style={{ color: themeConfig.primary }}>
              <Settings2 size={14} className="mr-2" /> THIẾT LẬP CẤU HÌNH
            </h2>
          </div>
          <div className="p-4 flex flex-col space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5 flex items-center">
                <AlertOctagon size={12} className="mr-1.5" /> Thời điểm đánh giá
              </label>
              <ThemedSelect
                value={
                  assessmentType === "regular"
                    ? "Thường xuyên"
                    : assessmentPeriod
                }
                options={periods}
                onChange={handlePeriodChange}
                themeConfig={themeConfig}
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5 flex items-center">
                <GraduationCap size={12} className="mr-1.5" /> Khối Lớp
              </label>
              <ThemedSelect
                value={gradeLevel}
                options={["Lớp 4", "Lớp 5"]}
                onChange={(val: "Lớp 4" | "Lớp 5") => setGradeLevel(val)}
                themeConfig={themeConfig}
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5 flex items-center">
                <PenTool size={12} className="mr-1.5" /> Kĩ năng viết
              </label>
              <ThemedSelect
                value={
                  writingMode === "essay" ? "Viết bài văn" : "Viết đoạn văn"
                }
                options={["Viết bài văn", "Viết đoạn văn"]}
                onChange={(val: string) =>
                  setWritingMode(
                    val === "Viết bài văn" ? "essay" : "paragraph",
                  )
                }
                themeConfig={themeConfig}
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5 flex items-center">
                <BookOpen size={12} className="mr-1.5" /> Đề tài / Thể loại
              </label>
              <div className="w-full relative">
                <SearchableSelect
                  value={assignmentGenre}
                  options={genres}
                  onChange={(v: string) => setAssignmentGenre(v)}
                  themeConfig={themeConfig}
                  placeholder={
                    genres.length > 0 ? "Tìm thể loại..." : "Không có dữ liệu"
                  }
                />
              </div>
            </div>

            {assessmentType === "periodic" && (
              <div className="bg-white border rounded-xl p-3 shadow-sm relative overflow-hidden" style={{ borderColor: themeConfig.border }}>
                <div className="absolute left-0 top-0 bottom-0 w-1" style={{ backgroundColor: themeConfig.primary }}></div>
                <label className="block text-[10px] font-bold uppercase mb-2 flex items-center" style={{ color: themeConfig.primary }}>
                  <Target size={12} className="mr-1.5" /> Thang điểm (Tối đa)
                </label>
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={maxScore}
                  onChange={(e) => setMaxScore(Number(e.target.value))}
                  className="w-full h-8 px-2 bg-white border border-gray-200 rounded-lg text-xs font-bold focus:outline-none focus:ring-1 focus:ring-blue-500 text-gray-900 transition-shadow"
                  placeholder="VD: 10"
                />
              </div>
            )}
          </div>
        </div>
      )}

      {activeStep === 2 && configConfirmed && (
        <button
          onClick={() => setConfigConfirmed(false)}
          className="w-full flex items-center justify-between p-3 bg-white rounded-xl shadow-sm border transition-colors hover:bg-gray-50 animate-fadeIn"
          style={{ borderColor: themeConfig.border }}
        >
          <div className="flex items-center">
            <Settings2 size={16} className="mr-3" style={{ color: themeConfig.primary }} />
            <div className="text-left">
              <span className="block text-[11px] font-black uppercase text-gray-700 tracking-wide">
                CẤU HÌNH ĐÃ LƯU
              </span>
              <span className="block text-[10px] text-gray-500 mt-0.5">
                {gradeLevel} • {writingMode === "essay" ? "Bài văn" : "Đoạn văn"}
              </span>
            </div>
          </div>
          <PenTool size={14} className="text-gray-400" />
        </button>
      )}

    </div>
  ) : undefined;

  const sidebarFooterContent = activeStep === 2 ? (
    !configConfirmed ? (
      <button
        disabled={!isConfigValid}
        onClick={() => setConfigConfirmed(true)}
        className={`w-full py-3 rounded-xl font-black uppercase text-[12px] flex items-center justify-center transition-all shadow-md transform hover:scale-[1.02] brightness-100 hover:brightness-110 text-white animate-fadeIn shrink-0 disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed`}
        style={{ backgroundColor: themeConfig.primary }}
      >
        CẬP NHẬT <Check size={16} className="ml-2" />
      </button>
    ) : (
      <button
        onClick={() => setStep(3)}
        className={`w-full py-3 rounded-xl font-black uppercase text-[12px] flex items-center justify-center transition-all shadow-md transform hover:scale-[1.02] brightness-100 hover:brightness-110 text-white animate-fadeIn shrink-0`}
        style={{ backgroundColor: themeConfig.primary }}
      >
        TIẾP TỤC <ChevronRight size={16} className="ml-1" />
      </button>
    )
  ) : undefined;

  const configWarningElement = (
    <div className="flex flex-col items-center justify-center p-10 text-center h-full bg-slate-50/50 w-full animate-fadeIn transition-all">
      <div className="w-24 h-24 mb-6 rounded-full flex items-center justify-center relative shadow-sm transition-all duration-700 hover:scale-105" style={{ backgroundColor: themeConfig.secondary }}>
        <div className="absolute inset-0 rounded-full animate-ping opacity-20 duration-1000" style={{ backgroundColor: themeConfig.primary }}></div>
        <AlertOctagon size={40} style={{ color: themeConfig.primary }} />
      </div>
      <p className="text-[14px] font-medium text-gray-700 leading-relaxed max-w-[500px] mb-8">
        Vui lòng thao tác ở mục <b>thiết lập cấu hình</b>, sau đó nhấn <b style={{ color: themeConfig.primary }}>"CẬP NHẬT"</b> để tải những thông tin tham chiếu sau:
      </p>
      <div className="grid grid-cols-2 gap-4 w-full max-w-[500px]">
        <div className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm border border-gray-100 transition-all hover:shadow-md hover:-translate-y-0.5" style={{ borderLeft: `4px solid ${themeConfig.primary}` }}>
          <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 border" style={{ backgroundColor: themeConfig.secondary, borderColor: themeConfig.border }}>
            <ListFilter size={18} style={{ color: themeConfig.primary }} />
          </div>
          <div className="text-left">
            <div className="text-[12px] font-black uppercase text-gray-800 tracking-wide">Tiêu chí</div>
            <div className="text-[10px] font-medium text-gray-500 mt-0.5">Yêu cầu cần đạt</div>
          </div>
        </div>
        <div className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm border border-gray-100 transition-all hover:shadow-md hover:-translate-y-0.5" style={{ borderLeft: `4px solid #10b981` }}>
          <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center shrink-0 border border-emerald-100">
            <CheckCircle size={18} className="text-emerald-500" />
          </div>
          <div className="text-left">
            <div className="text-[12px] font-black uppercase text-gray-800 tracking-wide">Hướng dẫn chấm</div>
            <div className="text-[10px] font-medium text-gray-500 mt-0.5">Cách phân bổ điểm</div>
          </div>
        </div>
        <div className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm border border-gray-100 transition-all hover:shadow-md hover:-translate-y-0.5" style={{ borderLeft: `4px solid #f59e0b` }}>
          <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center shrink-0 border border-amber-100">
            <FileText size={18} className="text-amber-500" />
          </div>
          <div className="text-left">
            <div className="text-[12px] font-black uppercase text-gray-800 tracking-wide">Dàn ý</div>
            <div className="text-[10px] font-medium text-gray-500 mt-0.5">Cấu trúc bài viết</div>
          </div>
        </div>
        <div className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm border border-gray-100 transition-all hover:shadow-md hover:-translate-y-0.5" style={{ borderLeft: `4px solid #8b5cf6` }}>
          <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center shrink-0 border border-purple-100">
            <Layout size={18} className="text-purple-500" />
          </div>
          <div className="text-left">
            <div className="text-[12px] font-black uppercase text-gray-800 tracking-wide">Ma trận</div>
            <div className="text-[10px] font-medium text-gray-500 mt-0.5">Mức độ nhận thức</div>
          </div>
        </div>
      </div>
    </div>
  );

  const sidebarPortalTarget = usePortalTarget("sidebar-portal-target");

  return (
    <div className="flex-1 flex overflow-hidden h-full w-full">
      {!focusMode && sidebarPortalTarget &&
        createPortal(
          <NavigationSidebar
            groups={sidebarGroups}
            themeConfig={themeConfig}
            activeNav={activeNav}
            setActiveNav={setActiveNav}
            customSidebarContent={configSidebarContent}
            sidebarFooter={sidebarFooterContent}
          />,
          sidebarPortalTarget
        )}
      <main
        className={`flex-1 flex flex-col transition-all duration-300 relative ${focusMode ? "fixed inset-0 z-50 bg-white p-6" : "bg-white overflow-hidden"}`}
      >
        {/* ... steps 1-5 ... */}
        {activeStep === 1 && (
          <div className="flex-1 flex flex-col justify-center text-center p-6 md:p-12 animate-fadeIn bg-gradient-to-br from-blue-50/80 via-white to-cyan-50/80 select-none overflow-y-auto w-full relative">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-40">
              <div className="absolute -top-32 -left-32 w-[600px] h-[600px] bg-blue-100 rounded-full blur-[100px] opacity-60"></div>
              <div className="absolute top-1/2 -right-32 w-[500px] h-[500px] bg-cyan-100 rounded-full blur-[80px] opacity-60"></div>
            </div>

            {/* HERO BANNER */}
            <div className="max-w-4xl mx-auto w-full flex flex-col items-center justify-center py-10 px-4 relative z-10">
              {/* Illustration / Visual Interest */}
              <div className="relative mb-10">
                <div
                  className="w-24 h-24 rounded-full flex items-center justify-center shadow-xl border-4 relative z-10"
                  style={{
                    backgroundColor: themeConfig.primary,
                    borderColor: `${themeConfig.primary}40`,
                  }}
                >
                  <GraduationCap
                    size={44}
                    className="text-white relative z-10"
                    strokeWidth={1.5}
                  />
                </div>
                <div className="absolute -top-6 -right-6 text-yellow-400 animate-bounce">
                  <Sparkles size={32} strokeWidth={1.5} />
                </div>
                <div className="absolute -bottom-4 -left-6 bg-white p-2.5 rounded-xl shadow-lg border border-gray-100 transform -rotate-12">
                  <FileText size={20} className="text-blue-500" />
                </div>
              </div>

              {/* BADGE */}
              <div
                className="inline-flex items-center px-5 py-2 rounded-full border mb-8 uppercase text-[10px] sm:text-xs font-black tracking-widest shadow-sm bg-white/80 backdrop-blur-sm"
                style={{
                  borderColor: themeConfig.primary,
                  color: themeConfig.primary,
                }}
              >
                <Sparkles size={14} className="mr-2" />✨ ĐỒNG HÀNH CÙNG GIÁO
                VIÊN ✨
              </div>

              {/* TITLE */}
              <h1 className="text-4xl md:text-5xl lg:text-[64px] font-black tracking-tight text-gray-900 mb-8 leading-none drop-shadow-sm flex flex-col items-center justify-center">
                <span
                  className="uppercase mb-3"
                  style={{ color: themeConfig.primary }}
                >
                  TRỢ LÍ CHẤM BÀI
                </span>
                <span className="uppercase text-3xl md:text-5xl text-gray-700">
                  Môn Tiếng Việt
                </span>
              </h1>

              {/* SUBTITLE */}
              <p className="text-sm md:text-base font-medium text-gray-600 max-w-2xl mx-auto leading-relaxed mb-12">
                Ứng dụng AI thông minh hỗ trợ số hóa quy trình chấm điểm, tối ưu
                hóa thời gian sửa bài, và cung cấp những đánh giá chi tiết theo
                đúng hệ quy chiếu của chương trình giáo dục.
              </p>

              {/* CTA */}
              <button
                onClick={() => setActiveNav(1)}
                className="px-8 py-5 rounded-full font-black text-white text-sm md:text-base tracking-wider shadow-xl hover:-translate-y-1 transition duration-300 flex items-center justify-center group uppercase border border-white/20"
                style={{
                  backgroundColor: themeConfig.primary,
                  boxShadow: `0 10px 25px -5px ${themeConfig.primary}60`,
                }}
              >
                Trải nghiệm ngay
                <ArrowRight
                  size={20}
                  className="ml-3 group-hover:translate-x-2 transition-transform duration-300"
                />
              </button>

              {/* Optional Illustration / Visual Interest */}
              <div
                className="mt-20 w-full max-w-4xl border-t pt-12 flex justify-center flex-wrap gap-4 md:gap-8"
                style={{ borderColor: themeConfig.border }}
              >
                <div
                  className="flex flex-row items-center px-5 py-4 bg-white/80 backdrop-blur rounded-2xl shadow-sm border hover:-translate-y-1 transition duration-300"
                  style={{ borderColor: themeConfig.border }}
                >
                  <div
                    className="p-2.5 rounded-full mr-3"
                    style={{
                      backgroundColor: themeConfig.secondary,
                      color: themeConfig.primary,
                    }}
                  >
                    <BookOpen size={24} strokeWidth={1.5} />
                  </div>
                  <span
                    className="text-xs md:text-sm font-black uppercase tracking-widest"
                    style={{ color: themeConfig.primary }}
                  >
                    Luận điểm
                  </span>
                </div>
                <div
                  className="flex flex-row items-center px-5 py-4 bg-white/80 backdrop-blur rounded-2xl shadow-sm border hover:-translate-y-1 transition duration-300"
                  style={{ borderColor: themeConfig.border }}
                >
                  <div
                    className="p-2.5 rounded-full mr-3"
                    style={{
                      backgroundColor: themeConfig.secondary,
                      color: themeConfig.primary,
                    }}
                  >
                    <ListFilter size={24} strokeWidth={1.5} />
                  </div>
                  <span
                    className="text-xs md:text-sm font-black uppercase tracking-widest"
                    style={{ color: themeConfig.primary }}
                  >
                    Lập luận
                  </span>
                </div>
                <div
                  className="flex flex-row items-center px-5 py-4 bg-white/80 backdrop-blur rounded-2xl shadow-sm border hover:-translate-y-1 transition duration-300"
                  style={{ borderColor: themeConfig.border }}
                >
                  <div
                    className="p-2.5 rounded-full mr-3"
                    style={{
                      backgroundColor: themeConfig.secondary,
                      color: themeConfig.primary,
                    }}
                  >
                    <Scale size={24} strokeWidth={1.5} />
                  </div>
                  <span
                    className="text-xs md:text-sm font-black uppercase tracking-widest"
                    style={{ color: themeConfig.primary }}
                  >
                    Chính tả
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeStep === 2 && (
          <div className="flex-1 bg-gray-50 p-6 overflow-hidden animate-fadeIn flex flex-col md:flex-row gap-6">
            {/* HỆ QUY CHIẾU (Right Panel) */}
            <div className="flex-1 bg-white rounded-2xl border flex flex-col shadow-sm overflow-hidden border-gray-200" style={{ borderColor: themeConfig.border }}>
              <div className="flex-1 overflow-hidden relative flex flex-col">
                {isConfigValid && configConfirmed ? (
                  <div className="flex flex-col h-full w-full">
                    <div className="flex-1 overflow-hidden bg-gray-50/30 p-4">
                      <ReferenceContent />
                    </div>
                    <div className="shrink-0 p-4 border-t border-gray-200 bg-gray-50/80 animate-fadeIn relative z-10 shadow-[0_-4px_10px_-4px_rgba(0,0,0,0.05)]">
                       <label className="block text-[12px] font-bold text-gray-800 uppercase mb-2.5 flex items-center">
                         <Edit3 size={15} className="mr-2" style={{ color: themeConfig.primary }}/> Đề bài chi tiết
                       </label>
                       <div className="relative">
                         <textarea
                           className={`w-full p-3.5 border rounded-xl font-medium text-gray-900 outline-none text-[13px] transition-all resize-y min-h-[100px] leading-relaxed ${validationErrors?.topic ? "border-red-400 bg-red-50 focus:border-red-500 shadow-[0_0_0_2px_rgba(248,113,113,0.2)]" : "border-gray-300 bg-white focus:border-blue-400 shadow-inner"}`}
                           value={assignmentTopic}
                           onChange={(e) => {
                             setAssignmentTopic(e.target.value);
                             if (validationErrors?.topic) setValidationErrors({ ...validationErrors, topic: false });
                           }}
                           placeholder="Nhập đề bài cụ thể để AI chấm điểm bám sát đề..."
                         />
                       </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex-1 w-full h-full flex overflow-hidden">
                    {configWarningElement}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeStep === 3 && (
          (!isConfigValid || !configConfirmed) ? (
            <div className="flex-1 w-full h-full flex overflow-hidden bg-white">
              {configWarningElement}
            </div>
          ) : !hasStudentSelected ? (
            <div className="flex-1 w-full h-full flex overflow-hidden bg-white">
              <div className="flex flex-col items-center justify-center p-10 text-center h-full bg-slate-50/50 w-full animate-fadeIn transition-all">
                <div className="w-24 h-24 mb-6 rounded-full flex items-center justify-center relative shadow-sm transition-all duration-700 hover:scale-105" style={{ backgroundColor: themeConfig.secondary }}>
                  <div className="absolute inset-0 rounded-full animate-ping opacity-20 duration-1000" style={{ backgroundColor: themeConfig.primary }}></div>
                  <User size={40} style={{ color: themeConfig.primary }} />
                </div>
                <p className="text-[14px] font-medium text-gray-700 leading-relaxed max-w-[500px] mb-8">
                  Vui lòng chọn một học sinh tại mục <b>"Danh sách học sinh"</b> ở khung bên trái hoặc Menu trên trước khi tải bài viết lên để đánh giá.
                </p>
                <button
                  onClick={() => setActiveNav?.(2)}
                  className="px-6 py-2.5 rounded-full text-sm font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg flex items-center gap-2"
                  style={{ backgroundColor: themeConfig.primary }}
                >
                  <ArrowLeft size={16} /> Quay lại Chọn học sinh
                </button>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col bg-white animate-fadeIn h-full">
              <div className="flex items-center gap-3 border-b border-gray-100 px-6 py-3 bg-white flex-shrink-0">
              <div
                className="bg-white border rounded-xl shadow-sm px-3 flex items-center h-10 w-[250px]"
                style={{ borderColor: themeConfig.border }}
              >
                {!hasStudentSelected ? (
                  <div className="text-gray-900 font-bold text-xs uppercase flex items-center">
                    <AlertCircle size={14} className="mr-1.5" /> CHỌN HỌC SINH
                  </div>
                ) : (
                  <div className="flex items-center">
                    <User size={16} className="text-gray-900 mr-2" />
                    <span className="text-sm font-black uppercase text-gray-900 font-['Times_New_Roman']">
                      {studentName}
                    </span>
                  </div>
                )}
              </div>
              <div className="flex items-center space-x-2">
                {["text", "paste", "upload_image", "upload_file"].map((m) => (
                  <button
                    key={m}
                    onClick={() =>
                      m === "upload_image"
                        ? imageInputRef.current?.click()
                        : m === "upload_file"
                          ? fileInputRef.current?.click()
                          : setActiveTab(m as any)
                    }
                    className={`h-10 flex items-center px-4 rounded-lg text-[11px] font-bold uppercase border ${activeTab === m ? "text-white border-transparent" : "bg-white text-gray-900 border-gray-200"}`}
                    style={{
                      backgroundColor:
                        activeTab === m ? themeConfig.primary : undefined,
                    }}
                  >
                    {m === "text" && <Keyboard size={14} className="mr-1.5" />}
                    {m === "paste" && (
                      <ClipboardIcon size={14} className="mr-1.5" />
                    )}
                    {m === "upload_image" && (
                      <ImageIcon size={14} className="mr-1.5" />
                    )}
                    {m === "upload_file" && (
                      <FileUp size={14} className="mr-1.5" />
                    )}
                    {m === "text"
                      ? "NHẬP"
                      : m === "paste"
                        ? "DÁN"
                        : m === "upload_image"
                          ? "ẢNH"
                          : "FILE"}
                  </button>
                ))}
                <input
                  ref={imageInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={handleImageInput}
                />
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".txt,.doc,.pdf"
                  className="hidden"
                  onChange={(e) => {
                    handleFileUpload(e);
                    if (e.target.files?.length) setActiveTab("upload_file");
                  }}
                />
              </div>
              <div className="flex-1 flex justify-end items-center gap-2">
                {selectedImages.length > 0 && (
                  <button
                    onClick={handleOCR}
                    disabled={loading}
                    className="flex items-center px-3 py-2 rounded-lg text-xs font-bold uppercase text-white shadow-md hover:shadow-lg transition-all"
                    style={{ backgroundColor: themeConfig.primary }}
                  >
                    {loading ? (
                      <ScanLine size={14} className="animate-spin mr-1.5" />
                    ) : (
                      <ScanLine size={14} className="mr-1.5" />
                    )}
                    {loading ? "Đang quét..." : "Quét văn bản (OCR)"}
                  </button>
                )}
                <button
                  onClick={() => setActiveStep(4)}
                  disabled={!essayContent.trim()}
                  className={`flex items-center px-4 py-2 rounded-lg text-xs font-bold uppercase text-white shadow-md transition-all ${!essayContent.trim() ? "opacity-50 cursor-not-allowed bg-gray-400" : "hover:shadow-lg hover:brightness-110"}`}
                  style={{
                    backgroundColor: essayContent.trim()
                      ? themeConfig.primary
                      : undefined,
                  }}
                >
                  Tiếp theo <ArrowRight size={14} className="ml-1.5" />
                </button>
              </div>
            </div>
            <div className="flex-1 relative bg-gray-50 p-6 overflow-hidden">
              {selectedImages.length > 0 && (
                <div className="p-4 grid grid-cols-4 gap-4 bg-white border-b border-gray-200 max-h-[200px] overflow-y-auto">
                  {selectedImages.map((img) => (
                    <div
                      key={img.id}
                      className="relative group h-24 border rounded overflow-hidden"
                    >
                      <img
                        src={img.preview}
                        className="w-full h-full object-cover"
                      />
                      <button
                        onClick={() =>
                          setSelectedImages((prev) =>
                            prev.filter((i) => i.id !== img.id),
                          )
                        }
                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
              <div
                className="w-full h-full bg-white relative rounded-xl border shadow-sm overflow-hidden"
                style={{ borderColor: themeConfig.border }}
              >
                {!hasStudentSelected ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-10 bg-slate-50/30">
                    <div
                      className="w-24 h-24 rounded-full bg-white shadow-sm border flex items-center justify-center mb-6 animate-fadeIn"
                      style={{ borderColor: themeConfig.border }}
                    >
                      <Heart size={40} className="text-pink-400 fill-pink-50" />
                    </div>

                    <h3
                      className="text-2xl font-serif font-bold text-gray-900 mb-3 leading-relaxed max-w-3xl animate-fadeIn px-4"
                      style={{ animationDelay: "0.1s" }}
                    >
                      "Mỗi bài văn là một hạt mầm cảm xúc.
                      <br />
                      Nâng niu từng con chữ là gieo mầm yêu thương."
                    </h3>

                    <p
                      className="text-sm font-medium text-gray-700 mt-2 max-w-lg leading-relaxed animate-fadeIn"
                      style={{ animationDelay: "0.2s" }}
                    >
                      Chúc Thầy/Cô có những giờ chấm bài thật thư thái và tìm
                      thấy nhiều niềm vui trong từng nét chữ học trò!
                    </p>

                    <div
                      className="mt-12 flex items-center gap-4 px-8 py-4 bg-white rounded-full shadow-2xl border-2 border-dashed animate-pulse transform transition-all hover:scale-105"
                      style={{ borderColor: themeConfig.primary }}
                    >
                      <div className="p-2 rounded-full bg-gray-50 shadow-inner animate-bounce">
                        <ArrowLeft
                          size={28}
                          style={{ color: themeConfig.primary }}
                        />
                      </div>
                      <span
                        className="text-lg font-black uppercase tracking-wider"
                        style={{ color: themeConfig.primary }}
                      >
                        Vui lòng chọn học sinh ở danh sách bên trái để bắt đầu
                      </span>
                    </div>
                  </div>
                ) : (
                  <textarea
                    ref={textInputRef}
                    className="w-full h-full p-6 resize-none focus:outline-none text-lg text-gray-900 bg-white font-['Times_New_Roman'] leading-relaxed"
                    value={essayContent}
                    onChange={(e) => setEssayContent(e.target.value)}
                    onPaste={handlePaste}
                    placeholder="Dán văn bản hoặc dán ảnh chụp màn hình (Ctrl+V) vào đây..."
                  />
                )}
              </div>
            </div>
          </div>
          )
        )}

        {/* ... step 4 ... */}
        {activeStep === 4 && (
          <div className="flex-1 flex flex-col h-full animate-fadeIn overflow-hidden bg-slate-50">
            <div
              className="flex-1 bg-slate-50 relative flex flex-col pt-2 overflow-hidden border-t-2"
              style={{ borderColor: themeConfig.primary }}
            >
              {/* IMAGE / TEXT VIEWER */}
              {(step4ActiveMenu === "image" || step4ActiveMenu === "text") && (
                <div className="flex-1 flex flex-col relative bg-slate-50 shadow-inner overflow-hidden">
                  <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 flex gap-2 bg-white/90 backdrop-blur-md p-1.5 rounded-full border border-gray-200 shadow-sm text-gray-900 transition hover:bg-white hover:shadow-md">
                    <button
                      onClick={() =>
                        setPreviewZoom((z) => Math.max(0.5, z - 0.1))
                      }
                      className="p-1.5 hover:bg-gray-100 rounded-full transition text-gray-700"
                      title="Thu nhỏ"
                    >
                      <ZoomOut size={16} />
                    </button>
                    <span className="text-xs font-mono w-12 text-center pt-1.5 font-bold select-none text-gray-900">
                      {Math.round(previewZoom * 100)}%
                    </span>
                    <button
                      onClick={() =>
                        setPreviewZoom((z) => Math.min(2.5, z + 0.1))
                      }
                      className="p-1.5 hover:bg-gray-100 rounded-full transition text-gray-700"
                      title="Phóng to"
                    >
                      <ZoomIn size={16} />
                    </button>
                    <div className="w-px bg-gray-300 mx-1"></div>
                    <button
                      onClick={() => setImgRotation((r) => r + 90)}
                      className="p-1.5 hover:bg-gray-100 rounded-full transition text-gray-700"
                      title="Xoay ảnh"
                    >
                      <RotateCw size={16} />
                    </button>
                  </div>
                  <div className="flex-1 overflow-auto custom-scrollbar p-8 pt-20 flex flex-col items-center gap-8">
                    {step4ActiveMenu === "image" ? (
                      selectedImages.length > 0 ? (
                        selectedImages.map((img) => (
                          <div
                            key={img.id}
                            className="transition-transform duration-300 ease-out shadow-lg origin-center"
                            style={{
                              transform: `scale(${previewZoom}) rotate(${imgRotation}deg)`,
                            }}
                          >
                            <img
                              src={img.preview}
                              className="max-w-full h-auto block rounded-sm bg-white border border-gray-200"
                              alt="Student work"
                            />
                          </div>
                        ))
                      ) : (
                        <div className="flex flex-col items-center justify-center text-gray-400 mt-20 p-8 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50/50 max-w-md w-full">
                          <ImageIcon size={48} className="mb-4 opacity-50" />
                          <p className="font-medium text-sm">
                            Chưa có ảnh scan bài làm
                          </p>
                        </div>
                      )
                    ) : (
                      <div
                        className="bg-white p-12 shadow-sm border border-gray-200 min-h-[500px] w-full max-w-3xl mx-auto text-gray-900 font-['Times_New_Roman'] leading-loose whitespace-pre-wrap transition-transform duration-300 origin-top"
                        style={{ transform: `scale(${previewZoom})` }}
                      >
                        <h4 className="text-center font-bold text-gray-900 text-xs uppercase mb-6 border-b pb-2">
                          BÀI LÀM HỌC SINH (Dạng Text)
                        </h4>
                        {essayContent || (
                          <span className="text-gray-500 italic opacity-50">
                            Chưa có nội dung bài làm văn bản...
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TEXT VIEWER END */}

              {/* REFERENCE CONTENT */}
              {(step4ActiveMenu === "rubric" ||
                step4ActiveMenu === "matrix" ||
                step4ActiveMenu === "outline" ||
                step4ActiveMenu === "instruction") && (
                <div className="flex-1 overflow-hidden p-6 w-full relative flex flex-col animate-fadeIn">
                  <ReferenceContent />
                </div>
              )}
            </div>

            {/* BOTTOM GRADE BAR */}
            <div className="p-4 bg-white border-t border-gray-200 z-50 shadow-[0_-8px_20px_-10px_rgba(0,0,0,0.1)] flex justify-between items-center px-6 md:px-12 relative shrink-0">
              <div className="flex items-center">
                {!assignmentRubric.trim() ? (
                  <p className="text-[11px] text-red-600 font-bold uppercase flex items-center bg-red-50 border border-red-100 px-3 py-1.5 rounded shadow-sm">
                    <AlertOctagon size={14} className="mr-1.5" /> Hệ thống cần
                    tiêu chí (Rubric) để có căn cứ phân tích
                  </p>
                ) : (
                  <p className="text-[11px] text-emerald-600 font-bold uppercase flex items-center bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded shadow-sm">
                    <CheckCircle size={14} className="mr-1.5" /> Đã sẵn sàng
                    phân tích AI
                  </p>
                )}
              </div>
              <button
                onClick={handleGrade}
                disabled={loading || !hasStudentSelected}
                className="px-8 py-3.5 rounded-xl font-black text-white shadow-lg uppercase text-sm flex items-center justify-center transition-all hover:shadow-xl hover:-translate-y-0.5 hover:brightness-110 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:translate-y-0 disabled:hover:brightness-100 min-w-[260px]"
                style={{ backgroundColor: themeConfig.primary }}
              >
                {loading ? "Đang phân tích..." : "THỰC HIỆN CHẤM BẰNG AI"}{" "}
                <Wand2 size={18} className="ml-2" />
              </button>
            </div>
          </div>
        )}

        {activeStep === 5 && currentResult && (
          <AssessmentWorkspace
            result={currentResult}
            studentName={studentName}
            studentClass={studentClass}
            essayContent={essayContent}
            themeConfig={themeConfig}
            selectedImages={selectedImages}
            updateFeedback={updateFeedback!}
            updateScores={updateScores!}
            onSaveAndLock={onSaveAndLock}
            onGoToPrint={() => setActiveStep(6)}
            docViewMode={docViewMode}
            previewZoom={previewZoom}
            imgRotation={imgRotation}
          />
        )}

        {activeStep === 5 && !currentResult && (
          <div className="flex-1 flex items-center justify-center bg-gray-50/50 p-6 animate-fadeIn">
            <div className="max-w-3xl w-full bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] overflow-hidden border border-gray-100 flex flex-col md:flex-row items-center p-8 md:p-12 relative overflow-hidden">
              {/* Decorative background elements */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl to-transparent rounded-bl-full opacity-60" style={{ "--tw-gradient-from": `${themeConfig.secondary} var(--tw-gradient-from-position)`, "--tw-gradient-to": "transparent", "--tw-gradient-stops": "var(--tw-gradient-from), var(--tw-gradient-to)" } as React.CSSProperties}></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr to-transparent rounded-tr-full opacity-60" style={{ "--tw-gradient-from": `${themeConfig.secondary} var(--tw-gradient-from-position)`, "--tw-gradient-to": "transparent", "--tw-gradient-stops": "var(--tw-gradient-from), var(--tw-gradient-to)" } as React.CSSProperties}></div>

              <div className="w-full md:w-1/3 flex justify-center mb-8 md:mb-0 relative z-10 md:order-last">
                <div className="w-40 h-40 relative">
                  <div className="absolute inset-0 rounded-full blur-3xl opacity-30 animate-pulse" style={{ backgroundColor: themeConfig.primary }}></div>
                  <div className="relative w-full h-full rounded-full border-4 border-white shadow-xl flex items-center justify-center bg-gray-50/50" style={{ color: themeConfig.primary }}>
                    <CheckCircle
                      size={64}
                      strokeWidth={1.5}
                      className="drop-shadow-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="flex-1 text-center md:text-left z-10 md:pr-8 md:order-first">
                <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 border" style={{ backgroundColor: themeConfig.secondary, color: themeConfig.primary, borderColor: themeConfig.border }}>
                  <Wand2 size={12} className="mr-1.5" /> Chờ phân tích AI
                </div>
                <h3 className="text-3xl font-black text-gray-900 mb-4 tracking-tight leading-tight">
                  Chưa có kết quả chấm
                </h3>
                <p className="text-[15px] text-gray-500 font-medium leading-relaxed mb-8">
                  Hệ thống cần tiêu chí chấm dựa trên{" "}
                  <span className="font-bold text-gray-800">Rubric</span> và nội
                  dung bài viết của học sinh. Xin vui lòng quay lại bước thiết
                  lập để hoàn thiện các thông tin này và nhấn nút{" "}
                  <span className="font-bold text-gray-900 bg-gray-100 px-2 py-0.5 rounded text-sm shadow-sm">
                    Thực hiện chấm
                  </span>
                  .
                </p>
                <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center md:justify-start gap-3">
                  <button
                    onClick={() => setActiveStep(4)}
                    className="w-full sm:w-auto px-6 py-3 bg-gray-900 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md hover:bg-gray-800 hover:shadow-lg hover:-translate-y-0.5 transition-all active:scale-95 flex items-center justify-center whitespace-nowrap"
                  >
                    <Settings2 size={16} className="mr-2" /> Quay lại thiết lập
                  </button>
                  <button
                    onClick={() => setActiveStep(4)}
                    className="w-full sm:w-auto px-6 py-3 bg-white border border-gray-200 text-gray-700 font-bold text-xs uppercase tracking-wider rounded-xl shadow-sm hover:border-gray-900 hover:text-gray-900 hover:bg-gray-50 transition-all active:scale-95 flex items-center justify-center whitespace-nowrap"
                  >
                    Đến trang chấm bài{" "}
                    <ChevronRight size={16} className="ml-1" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeStep === 6 && (
          <div className="flex-1 flex flex-col h-full bg-slate-50 animate-fadeIn overflow-hidden">
            <div className="bg-white p-3 border-b flex justify-between items-center shadow-sm z-10 flex-shrink-0">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-gray-100 rounded-lg text-gray-900">
                  <Printer size={20} />
                </div>
                <h3 className="text-sm font-black text-gray-900 uppercase">
                  XEM TRƯỚC PHIẾU IN
                </h3>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border bg-gray-50">
                  <span className="text-[10px] font-bold text-gray-900 uppercase">
                    Tiết kiệm mực
                  </span>
                  <button
                    onClick={() => setEcoMode(!ecoMode)}
                    className={`w-8 h-4 rounded-full p-0.5 transition-colors ${ecoMode ? "bg-green-500" : "bg-gray-300"}`}
                  >
                    <div
                      className={`w-3 h-3 bg-white rounded-full shadow-sm transform transition-transform ${ecoMode ? "translate-x-4" : ""}`}
                    ></div>
                  </button>
                </div>

                <div className="flex items-center bg-gray-50 rounded-lg border p-1">
                  <button
                    onClick={() => setPrintZoom((z) => Math.max(0.5, z - 0.1))}
                    className="p-1 hover:bg-white rounded"
                  >
                    <ZoomOut size={14} />
                  </button>
                  <span className="text-xs font-mono font-bold w-12 text-center">
                    {Math.round(printZoom * 100)}%
                  </span>
                  <button
                    onClick={() => setPrintZoom((z) => Math.min(1.5, z + 0.1))}
                    className="p-1 hover:bg-white rounded"
                  >
                    <ZoomIn size={14} />
                  </button>
                </div>

                <div className="h-6 w-px bg-gray-300"></div>

                {/* Mobile Share Button */}
                <button
                  onClick={handleShare}
                  className="px-3 py-1.5 rounded-lg border font-bold text-xs uppercase flex items-center shadow-sm transition hover:brightness-95" style={{ color: themeConfig.primary, borderColor: themeConfig.border, backgroundColor: themeConfig.secondary }}
                  title="Chia sẻ trực tiếp qua Zalo, Messenger..."
                >
                  <Share2 size={16} className="mr-2" /> Gửi Phụ Huynh
                  (Zalo/Mess)
                </button>

                <button
                  onClick={handleDownloadHtml}
                  className="px-3 py-1.5 rounded-lg border hover:bg-gray-50 text-gray-900 font-bold text-xs uppercase flex items-center"
                  title="Tải file HTML tối ưu"
                >
                  <Smartphone size={16} className="mr-2" /> Tải về (Xem trên ĐT)
                </button>

                <button
                  onClick={() => onPrintIndividual(ecoMode)}
                  className="px-4 py-2 rounded-lg text-white font-bold text-sm uppercase shadow-md hover:shadow-lg transition flex items-center"
                  style={{ backgroundColor: "#059669" }}
                >
                  IN PHIẾU
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto custom-scrollbar flex justify-center p-8 bg-slate-50 relative">
              <div
                className="bg-white shadow-2xl transition-transform duration-200 origin-top"
                style={{
                  width: "210mm",
                  minHeight: "297mm",
                  transform: `scale(${printZoom})`,
                  marginBottom: "50px",
                }}
              >
                <iframe
                  srcDoc={previewHtml}
                  className="w-full h-full min-h-[297mm] overflow-hidden pointer-events-none select-none"
                  title="Print Preview"
                  frameBorder="0"
                />
              </div>
            </div>
          </div>
        )}

        {activeStep === 7 && (
          <div className="flex-1 flex flex-col items-center justify-center bg-gray-50 p-6 text-center animate-fadeIn">
            <div className="bg-white p-8 rounded-2xl shadow-xl max-w-lg w-full border border-gray-100">
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm"
                style={{
                  backgroundColor: themeConfig.secondary,
                  color: themeConfig.primary,
                }}
              >
                <Download size={40} />
              </div>
              <h2 className="text-2xl font-black text-gray-900 mb-6 uppercase">
                Lưu Dữ Liệu
              </h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Tải xuống toàn bộ dữ liệu lớp học và kết quả chấm dưới dạng file
                JSON để lưu trữ hoặc chuyển sang máy khác.
              </p>

              <button
                onClick={() => onExportData("all")}
                className="w-full py-4 rounded-xl border-2 font-black uppercase hover:opacity-90 transition flex items-center justify-center text-white mb-6 shadow-md"
                style={{
                  backgroundColor: themeConfig.primary,
                  borderColor: themeConfig.primary,
                }}
              >
                <Download size={24} className="mr-2" /> TẢI TẤT CẢ DỮ LIỆU
              </button>

              <div className="text-sm font-bold text-gray-500 uppercase mb-4 text-left border-b border-gray-100 pb-2">
                LƯU THEO GIAI ĐOẠN
              </div>

              <div className="space-y-2.5 max-h-[250px] overflow-y-auto custom-scrollbar pr-1">
                {periods.map((period) => (
                  <button
                    key={period}
                    onClick={() => onExportData(period)}
                    className="w-full py-3 px-4 rounded-lg border-2 font-bold uppercase transition flex items-center justify-between text-gray-700 bg-white hover:bg-gray-50 group"
                    style={{ borderColor: themeConfig.primary + "40" }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.borderColor = themeConfig.primary)
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.borderColor =
                        themeConfig.primary + "40")
                    }
                  >
                    <span className="flex items-center text-xs">
                      <FileJson
                        size={16}
                        className="mr-3 opacity-60 group-hover:opacity-100 transition-opacity"
                        style={{ color: themeConfig.primary }}
                      />{" "}
                      {period}
                    </span>
                    <Download
                      size={16}
                      className="opacity-40 group-hover:opacity-100 transition-opacity"
                      style={{ color: themeConfig.primary }}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
