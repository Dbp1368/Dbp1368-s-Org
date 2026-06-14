import { GoogleGenAI } from "@google/genai";
import { EvaluationResult, ImageFile } from "../types";
import { CURRICULUM_DATA } from "../data/curriculum";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Using the requested model
const MODEL_NAME = "gemini-2.5-flash";

export const performOCR = async (images: ImageFile[]): Promise<string> => {
  if (images.length === 0)
    throw new Error("Vui lòng tải ảnh lên trước khi quét!");

  try {
    const promptText = `Bạn là chuyên gia OCR. Hãy trích xuất toàn bộ văn bản từ các hình ảnh đính kèm. 
    Yêu cầu:
    - Giữ nguyên định dạng đoạn văn.
    - Không tự động sửa lỗi chính tả (để giáo viên chấm).
    - Nếu chữ viết tay khó đọc, hãy cố gắng luận giải dựa trên ngữ cảnh.
    - Chỉ trả về văn bản thuần túy.`;

    const parts: any[] = [{ text: promptText }];

    images.forEach((img) => {
      parts.push({
        inlineData: {
          mimeType: img.mimeType,
          data: img.data,
        },
      });
    });

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: { parts },
    });

    const text = response.text;
    if (!text) throw new Error("Không nhận diện được văn bản.");
    return text;
  } catch (error: any) {
    console.error("OCR Error:", error);
    throw new Error(error.message || "Lỗi kết nối OCR");
  }
};

export const gradeEssay = async (
  studentName: string,
  studentClass: string,
  genre: string,
  topic: string,
  rubric: string,
  content: string,
  images: ImageFile[],
  assessmentType: "regular" | "periodic",
  maxScore: number = 5,
  assessmentPeriod?: string,
): Promise<EvaluationResult> => {
  const isRegular = assessmentType === "regular";

  const standard = CURRICULUM_DATA.find((c) => c.genre === genre);

  const standardCriteriaText = standard
    ? `
  [YÊU CẦU CẦN ĐẠT CỦA THỂ LOẠI NÀY]:
  ${standard.standard_requirements.map((r) => `- ${r}`).join("\n")}
  
  [YÊU CẦU NÂNG CAO (KHUYẾN KHÍCH SÁNG TẠO)]:
  ${standard.advanced_requirements.map((r) => `- ${r}`).join("\n")}
  `
    : "";

  // --- UPDATED PROMPT BASED ON "KẾT NỐI TRI THỨC" CRITERIA ---
  const promptText = `
  1. [VAI TRÒ]
  Bạn là Trợ lý Sư phạm của Cô giáo, chấm bài Tiếng Việt (Lớp 4 & Lớp 5).
  Nguyên tắc: Đánh giá vì sự tiến bộ. Nhận xét cụ thể, mang tính xây dựng.

  2. [THÔNG TIN BÀI LÀM]
  - Học sinh: ${studentName} (${studentClass})
  - Thể loại: ${genre}
  - Đề bài: ${topic}
  - Chế độ chấm: ${isRegular ? "Thường xuyên (Nhận xét)" : `Định kì (Điểm số / ${maxScore})`}.

  ${standardCriteriaText}

  3. [NGUYÊN TẮC PHÂN BỔ ĐIỂM (THANG 5.0) VÀ PHẠT LỖI TỰ ĐỘNG]
  Điểm của bài được chia thành 3 phần tiêu chí chính.
  - Tiêu chí 1 (Bố cục, quy cách): Tối đa 1.5 điểm
  - Tiêu chí 2 (Yếu tố sáng tạo, cảm xúc, lập luận): Tối đa 2.0 điểm
  - Tiêu chí 3 (Diễn đạt, từ ngữ, chính tả, ngữ pháp): Tối đa 1.5 điểm

  - Phạt lỗi tự động (áp dụng trừ vào số điểm 1.5 của Tiêu chí 3):
    Gọi Ns là số lỗi chính tả đơn lẻ, Nd là số câu sai ngữ pháp nặng/thiếu dấu câu.
    Hệ thống khấu trừ theo công thức: - (Ns * 0.05 + Nd * 0.1). Không trừ quá số điểm của Tiêu chí 3.
  
  NẾU LẠC ĐỀ: TỔNG điểm tính cả nội dung và chữ viết chỉ từ 0.5 đến 1.0.

  4. [YÊU CẦU ĐẦU RA JSON]
  BÀI LÀM: "${content}"

  Hãy trả về JSON duy nhất:
  {
    "structure_analysis": { 
        "has_intro": boolean, "has_body": boolean, "has_conclusion": boolean, 
        "missing_warning": "Cảnh báo nếu thiếu bố cục hoặc lạc đề" 
    },
    "scores": { 
        // Đặt điểm theo nguyên tắc trên.
        "part1": number, "part2": number, "part3": number, "total": number 
    },
    "evaluation_table": [ 
        { "criteria": "Tiêu chí 1: Bố cục / Quy cách", "remark": "Nhận xét chi tiết...", "suggestion": "Gợi ý sửa..." }, 
        { "criteria": "Tiêu chí 2: Sáng tạo / Lập luận / Cảm xúc", "remark": "Nhận xét chi tiết...", "suggestion": "Gợi ý từ hay hơn..." }, 
        { "criteria": "Tiêu chí 3: Chính tả & Diễn đạt", "remark": "Kêu lỗi Ns=${"..."} lỗi. Nd=${"..."} lỗi.", "suggestion": "Gợi ý lỗi..." }
    ],
    "corrected_text": "Văn bản đã sửa lỗi chính tả (giữ nguyên ý), đánh dấu các chỗ hay/dở.",
    "original_text": "Văn bản gốc",
    "teacher_feedback": { 
      "general_comment": "Lời nhận xét tổng quan, ấm áp.",
      "handwriting_comment": "", 
      "praise": "Điểm sáng nhất của bài.", 
      "improvement": "1-2 vấn đề trọng tâm cần cải thiện.",
      "level": "Chuẩn (A+)" | "Đạt (A)" | "Chưa đạt (C)"
    }
  }`;

  const parts: any[] = [{ text: promptText }];
  if (images.length > 0) {
    images.forEach((img) =>
      parts.push({
        inlineData: {
          mimeType: img.mimeType,
          data: img.data,
        },
      }),
    );
  }

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: { parts },
      config: {
        responseMimeType: "application/json",
      },
    });

    const responseText = response.text;
    if (!responseText) throw new Error("Không nhận được phản hồi từ AI.");

    let cleanText = responseText.trim();
    const firstOpen = cleanText.indexOf("{");
    const lastClose = cleanText.lastIndexOf("}");
    if (firstOpen !== -1 && lastClose !== -1) {
      cleanText = cleanText.substring(firstOpen, lastClose + 1);
    }

    const result = JSON.parse(cleanText) as EvaluationResult;

    // Inject metadata
    result.assessmentType = assessmentType;
    result.assessmentPeriod = assessmentPeriod;
    result.maxScore = maxScore;
    if (!result.original_text) result.original_text = content;
    if (!result.scores) {
      result.scores = {
        intro: 0,
        body: 0,
        conclusion: 0,
        presentation: 0,
        total: 0,
      };
    }

    return result;
  } catch (error: any) {
    console.error("Grading Error:", error);
    throw new Error(error.message || "Lỗi chấm bài. Vui lòng thử lại.");
  }
};

export const analyzeCompliance = async (
  essayContent: string,
  standards: string[],
  advancedStandards: string[],
): Promise<any> => {
  const promptText = `
  BÀI LÀM: "${essayContent}"

  YÊU CẦU CẦN ĐẠT:
  ${standards.map((s) => `- ${s}`).join("\n")}

  YÊU CẦU NÂNG CAO:
  ${advancedStandards.map((s) => `- ${s}`).join("\n")}

  NHIỆM VỤ: Thẩm định xem bài làm có đạt chuẩn không.
  
  TRẢ VỀ JSON:
  {
    "standard_check": [ { "criteria": "string", "status": "Đạt/Không đạt", "evidence": "Trích dẫn minh chứng ngắn gọn" } ],
    "advanced_check": [ { "criteria": "string", "status": "Đạt/Không đạt", "evidence": "Trích dẫn minh chứng ngắn gọn" } ],
    "conclusion": "Kết luận tổng quan (Đạt/Chưa đạt)."
  }`;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: { parts: [{ text: promptText }] },
      config: { responseMimeType: "application/json" },
    });

    let cleanText = response.text!.trim();
    const firstOpen = cleanText.indexOf("{");
    const lastClose = cleanText.lastIndexOf("}");
    if (firstOpen !== -1 && lastClose !== -1) {
      cleanText = cleanText.substring(firstOpen, lastClose + 1);
    }
    return JSON.parse(cleanText);
  } catch (error: any) {
    throw new Error("Lỗi phân tích: " + error.message);
  }
};
