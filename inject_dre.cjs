const MOCK_DRE_JSON = {
  "status": "success",
  "data": {
    "prompt_analyzed": {
      "raw_prompt": "Em hãy viết bài văn tả cây bàng trên sân trường em vào mùa đông.",
      "extracted_grade": 5,
      "extracted_genre": "mieu_ta_cay_coi_con_vat",
      "target_entity": "cây bàng trên sân trường vào mùa đông"
    },
    "dynamic_rubric": [
      {
        "criterion_key": "bo_cuc",
        "criterion_name": "Bố cục (3 phần)",
        "weight_score": 1.5,
        "descriptors": {
          "level_A_plus": {
            "title": "TỐT (A+)",
            "score": 1.5,
            "text": "Bố cục cực kỳ rõ ràng, cân đối. Mở bài gián tiếp lôi cuốn giới thiệu được cây bàng trên sân trường vào mùa đông; Kết bài mở rộng tự nhiên, gợi suy ngẫm sâu sắc về vai trò của cây; Thân bài phân chia thành các đoạn văn miêu tả rất mạch lạc (từ bao quát đến chi tiết hoạt động/cảnh sắc của cây bàng)."
          },
          "level_A": {
            "title": "ĐẠT (A)",
            "score": 1.0,
            "text": "Đảm bảo đủ 3 phần: Mở bài (trực tiếp), Thân bài, Kết bài (không mở rộng) truyền thống về cây bàng trên sân trường vào mùa đông. Thân bài có trình tự miêu tả nhất định nhưng cách chia đoạn chưa thực sự rõ rệt."
          },
          "level_C": {
            "title": "CHƯA ĐẠT (C)",
            "score": 0.5,
            "text": "Bố cục chưa rõ ràng, thiếu một trong ba phần chính. Phần Thân bài viết thành một khối chữ liên tục, hoàn toàn không xuống dòng chia đoạn để tả cây bàng."
          }
        }
      },
      {
        "criterion_key": "sang_tao",
        "criterion_name": "Yếu tố sáng tạo",
        "weight_score": 2.0,
        "descriptors": {
          "level_A_plus": {
            "title": "TỐT (A+)",
            "score": 2.0,
            "text": "Vận dụng linh hoạt, sáng tạo các biện pháp nghệ thuật (So sánh, Nhân hóa) độc dáo để khắc họa thần thái của cây bàng trên sân trường vào mùa đông. Quan sát tinh tế bằng nhiều giác quan làm hình ảnh cây bàng trở nên vô cùng sống động, có hồn."
          },
          "level_A": {
            "title": "ĐẠT (A)",
            "score": 1.0,
            "text": "Tả đúng đặc điểm nổi bật riêng biệt của cây bàng trên sân trường vào mùa đông. Sử dụng được ít nhất >= 1 phép so sánh hoặc nhân hóa quen thuộc phù hợp với cây bàng."
          },
          "level_C": {
            "title": "CHƯA ĐẠT (C)",
            "score": 0.5,
            "text": "Chi tiết miêu tả cây bàng trên sân trường vào mùa đông nghèo nàn, rập khuôn theo văn mẫu. Hoàn toàn không sử dụng bất kỳ biện pháp nghệ thuật tu từ nào."
          }
        }
      },
      {
        "criterion_key": "dien_dat",
        "criterion_name": "Diễn đạt và Từ ngữ",
        "weight_score": 1.5,
        "descriptors": {
          "level_A_plus": {
            "title": "TỐT (A+)",
            "score": 1.5,
            "text": "Sử dụng vốn từ phong phú, giàu tính hình tượng (từ láy gợi hình, gợi thanh tả cây bàng). Câu văn viết đúng cấu trúc ngữ pháp (ưu tiên câu ghép mạch lạc), diễn đạt trôi chảy, giàu cảm xúc. Mắc không quá <= 1 lỗi chính tả."
          },
          "level_A": {
            "title": "ĐẠT (A)",
            "score": 1.0,
            "text": "Diễn đạt rõ ràng, dùng từ ngữ phù hợp để tả cây bàng trên sân trường vào mùa đông. Viết câu đúng ngữ pháp, rõ nghĩa. Mắc không quá <= 3 lỗi chính tả nhẹ."
          },
          "level_C": {
            "title": "CHƯA ĐẠT (C)",
            "score": 0.5,
            "text": "Diễn đạt lủng củng, văn phong nói lồng vào văn viết. Dùng từ chưa chính xác khi tả cây bàng, lặp từ nghiêm trọng. Mắc trên >= 4 lỗi chính tả hoặc viết câu cụt/què."
          }
        }
      }
    ]
  }
};

const fs = require('fs');

let ws = fs.readFileSync('components/Workspace.tsx', 'utf8');

// The rubric interface has "good", "pass", "improvement". We map level_A_plus to good, level_A to pass, level_C to improvement.
const mapDreToRubric = () => {
  return MOCK_DRE_JSON.data.dynamic_rubric.map(cr => ({
    criteria: cr.criterion_name,
    good: cr.descriptors.level_A_plus.text,
    pass: cr.descriptors.level_A.text,
    improvement: cr.descriptors.level_C.text
  }));
};

let componentMod1 = `
  const [currentStandard, setCurrentStandard] =
    useState<CurriculumStandard | null>(null);
  
  // DRE Mock State
  const [dynamicRubric, setDynamicRubric] = useState<RubricLevel[] | null>(null);
  const [isDRELoading, setIsDRELoading] = useState(false);

  useEffect(() => {
    if (assignmentTopic && assignmentTopic.trim().length > 5) {
      if (!dynamicRubric) {
        setIsDRELoading(true);
        const timer = setTimeout(() => {
          setDynamicRubric(${JSON.stringify(mapDreToRubric())});
          setIsDRELoading(false);
        }, 800);
        return () => clearTimeout(timer);
      }
    } else {
      setDynamicRubric(null);
    }
  }, [assignmentTopic]);
`;

ws = ws.replace(/const \[currentStandard, setCurrentStandard\] =\s*useState<CurriculumStandard \| null>\(null\);/g, componentMod1);

let componentMod2 = `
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
                        {(dynamicRubric || currentStandard.rubric).map((r, idx) => (
                          <tr
                            key={idx}
                            className="bg-white hover:bg-gray-50/50 transition-colors"
                          >
                            <td className="p-4 border-r border-gray-100 font-bold text-gray-800 align-top text-[13px]">
                              {r.criteria}
                            </td>
                            <td className="p-4 border-r border-gray-100 text-gray-600 align-top leading-relaxed text-[13px]">
                              {r.good}
                            </td>
                            <td className="p-4 border-r border-gray-100 text-gray-600 align-top leading-relaxed text-[13px]">
                              {r.pass}
                            </td>
                            <td className="p-4 text-gray-600 align-top leading-relaxed text-[13px]">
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
`;

ws = ws.replace(/\{currentStandard\?\.rubric \? \([\s\S]*?Chưa đạt dựa trên yêu cầu đề bài\.\n\s*<\/p>\n\s*<\/div>\n\s*\)}/g, componentMod2);

fs.writeFileSync('components/Workspace.tsx', ws, 'utf8');

// I also need to add Wand2 to imports if not already imported.
// Workspace.tsx already imports Wand2 from lucide-react. We can check.
console.log('Script ran successfully');
