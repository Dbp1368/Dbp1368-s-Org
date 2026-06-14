export interface RubricLevel {
    criteria: string;
    good: string; // Mức Tốt
    pass: string; // Mức Đạt
    improvement: string; // Mức Cần cố gắng
}

export interface MatrixItem {
    criteria: string;
    weight: number; 
    description: string;
    levels: {
        good: string;
        pass: string;
        fail: string;
    }
}

export interface CurriculumStandard {
    grade?: string;
    genre: string;
    type: 'essay' | 'paragraph';
    description?: string; // Khái niệm / Giới thiệu
    structure?: string; // Cấu trúc tóm tắt & Chi tiết
    detailed_outline?: string; // Dàn ý chi tiết (Bổ sung thêm)
    standard_requirements: string[]; // Yêu cầu cần đạt 
    advanced_requirements: string[]; // Yêu cầu nâng cao 
    rubric?: RubricLevel[]; 
    grading_matrix?: MatrixItem[]; 
}

export const CURRICULUM_DATA: CurriculumStandard[] = [
  {
    "grade": "Lớp 4",
    "genre": "Lớp 4: Dạng 1: Bài văn Miêu tả (Tả cây cối, con vật)",
    "type": "essay",
    "description": "Tả cây cối, con vật ở Lớp 4. Yêu cầu trọng tâm: Quan sát tinh tế bằng nhiều giác quan; sử dụng được các hình ảnh so sánh, nhân hóa để khắc họa sinh động đặc điểm và thần thái của đối tượng; bài viết có cảm xúc tự nhiên.",
    "structure": "1. Mở bài (0,75 điểm)\n2. Thân bài (Tối đa 2,5 điểm)\n3. Kết bài (0,75 điểm)",
    "standard_requirements": [
      "Bố cục 3 phần rõ ràng",
      "Miêu tả bao quát và chi tiết"
    ],
    "advanced_requirements": [
      "Tả sáng tạo, cảm xúc chân thực",
      "Kết hợp linh hoạt so sánh và nhân hóa"
    ],
    "grading_matrix": [
      {
        "criteria": "Bố cục (3 phần)",
        "weight": 1.5,
        "description": "Đánh giá cấu trúc tổng thể và sự rõ ràng của bài văn.",
        "levels": {
          "good": "- Bố cục cực kỳ rõ ràng, cân đối.\n- Mở bài gián tiếp cuốn hút; Kết bài mở rộng tự nhiên, giàu tính giáo dục.\n- Thân bài được phân chia thành các đoạn văn miêu tả rất mạch lạc (tả bao quát đến tả chi tiết).",
          "pass": "- Đảm bảo đủ 3 phần: Mở bài, Thân bài, Kết bài.\n- Sử dụng mở bài/kết bài trực tiếp truyền thống.\n- Thân bài tả theo trình tự nhất định nhưng cách phân đoạn chưa thực sự rõ rệt.",
          "fail": "- Bố cục chưa rõ ràng, thiếu một trong ba phần chính.\n- Phần Thân bài viết thành một khối chữ liên tục, hoàn toàn không xuống dòng chia đoạn."
        }
      },
      {
        "criteria": "Yếu tố sáng tạo",
        "weight": 2,
        "description": "Đánh giá sự linh hoạt trong quan sát và việc sử dụng các biện pháp tu từ.",
        "levels": {
          "good": "- Vận dụng linh hoạt, sáng tạo các biện pháp nghệ thuật.\n- Sử dụng ít nhất ≥ 2 hình ảnh so sánh và nhân hóa độc đáo, hợp lý.\n- Quan sát tinh tế bằng nhiều giác quan làm câu chuyện/đối tượng miêu tả trở nên vô cùng sống động.",
          "pass": "- Thêm được một vài chi tiết mới, tả đúng đặc điểm nổi bật riêng biệt của cây/con vật.\n- Sử dụng được ít nhất ≥ 1 phép so sánh hoặc nhân hóa quen thuộc.",
          "fail": "- Chi tiết miêu tả còn nghèo nàn, rập khuôn văn mẫu.\n- Hoàn toàn không sử dụng bất kỳ biện pháp nghệ thuật tu từ nào."
        }
      },
      {
        "criteria": "Diễn đạt và Từ ngữ",
        "weight": 1.5,
        "description": "Đánh giá kỹ năng dùng từ, đặt câu, và độ chính xác chính tả.",
        "levels": {
          "good": "- Sử dụng vốn từ phong phú, giàu tính hình tượng (nhiều từ láy gợi hình, gợi thanh).\n- Câu văn có nhịp điệu, viết câu đúng cấu trúc, diễn đạt trôi chảy, giàu cảm xúc.\n- Mắc không quá ≤ 1 lỗi chính tả.",
          "pass": "- Diễn đạt rõ ràng, dùng từ phù hợp với đối tượng học sinh lớp 4.\n- Viết câu đúng ngữ pháp, rõ nghĩa.\n- Mắc không quá ≤ 3 lỗi chính tả nhẹ.",
          "fail": "- Diễn đạt lủng củng, văn phong nói lồng vào văn viết.\n- Dùng từ chưa chính xác, lặp từ nghiêm trọng.\n- Mắc trên ≥ 4 lỗi chính tả hoặc viết câu cụt/què."
        }
      }
    ],
    "detailed_outline": "1. Mở bài:\n- Giới thiệu chung về cây/con vật định tả (Tên, hoàn cảnh nhìn thấy, ấn tượng ban đầu).\n\n2. Thân bài:\n- Tả bao quát: Hình dáng, kích thước, màu sắc nổi bật.\n- Tả chi tiết: Các bộ phận quan trọng (lá, hoa, quả / mắt, mũi, đuôi...).\n- Hoạt động / Cảnh vật xung quanh / Quá trình phát triển.\n\n3. Kết bài:\n- Nêu cảm nghĩ, tình cảm của bản thân.\n- Ấn tượng đọng lại.",
    "rubric": [
      {
        "criteria": "Bố cục (3 phần)",
        "good": "- Bố cục cực kỳ rõ ràng, cân đối.\n- Mở bài gián tiếp cuốn hút; Kết bài mở rộng tự nhiên, giàu tính giáo dục.\n- Thân bài được phân chia thành các đoạn văn miêu tả rất mạch lạc (tả bao quát đến tả chi tiết).",
        "pass": "- Đảm bảo đủ 3 phần: Mở bài, Thân bài, Kết bài.\n- Sử dụng mở bài/kết bài trực tiếp truyền thống.\n- Thân bài tả theo trình tự nhất định nhưng cách phân đoạn chưa thực sự rõ rệt.",
        "improvement": "- Bố cục chưa rõ ràng, thiếu một trong ba phần chính.\n- Phần Thân bài viết thành một khối chữ liên tục, hoàn toàn không xuống dòng chia đoạn."
      },
      {
        "criteria": "Yếu tố sáng tạo",
        "good": "- Vận dụng linh hoạt, sáng tạo các biện pháp nghệ thuật.\n- Sử dụng ít nhất ≥ 2 hình ảnh so sánh và nhân hóa độc đáo, hợp lý.\n- Quan sát tinh tế bằng nhiều giác quan làm câu chuyện/đối tượng miêu tả trở nên vô cùng sống động.",
        "pass": "- Thêm được một vài chi tiết mới, tả đúng đặc điểm nổi bật riêng biệt của cây/con vật.\n- Sử dụng được ít nhất ≥ 1 phép so sánh hoặc nhân hóa quen thuộc.",
        "improvement": "- Chi tiết miêu tả còn nghèo nàn, rập khuôn văn mẫu.\n- Hoàn toàn không sử dụng bất kỳ biện pháp nghệ thuật tu từ nào."
      },
      {
        "criteria": "Diễn đạt và Từ ngữ",
        "good": "- Sử dụng vốn từ phong phú, giàu tính hình tượng (nhiều từ láy gợi hình, gợi thanh).\n- Câu văn có nhịp điệu, viết câu đúng cấu trúc, diễn đạt trôi chảy, giàu cảm xúc.\n- Mắc không quá ≤ 1 lỗi chính tả.",
        "pass": "- Diễn đạt rõ ràng, dùng từ phù hợp với đối tượng học sinh lớp 4.\n- Viết câu đúng ngữ pháp, rõ nghĩa.\n- Mắc không quá ≤ 3 lỗi chính tả nhẹ.",
        "improvement": "- Diễn đạt lủng củng, văn phong nói lồng vào văn viết.\n- Dùng từ chưa chính xác, lặp từ nghiêm trọng.\n- Mắc trên ≥ 4 lỗi chính tả hoặc viết câu cụt/què."
      }
    ]
  },
  {
    "grade": "Lớp 4",
    "genre": "Lớp 4: Dạng 2: Bài văn Thuật lại một sự việc (Lao động tập thể, Trải nghiệm)",
    "type": "essay",
    "description": "Yêu cầu: Thuật lại một cách sinh động sự việc đã tham gia, thể hiện cảm xúc chân thực.",
    "structure": "1. Mở bài\n2. Thân bài\n3. Kết bài",
    "standard_requirements": [
      "Thuật lại theo đúng trình tự",
      "Đủ 3 phần logic"
    ],
    "advanced_requirements": [
      "Chi tiết miêu tả hoạt động nổi bật",
      "Chèn cảm xúc trong lúc kể"
    ],
    "grading_matrix": [
      {
        "criteria": "Bố cục (3 phần)",
        "weight": 1.5,
        "description": "Sắp xếp trình tự thời gian và cấu trúc văn bản.",
        "levels": {
          "good": "- Bố cục rất rõ ràng, cân đối giữa các phần chuẩn bị, diễn biến chính và kết quả.\n- Dẫn dắt mở đầu lôi cuốn; phần kết thúc mở rộng giàu ý nghĩa nhận thức của bản thân.",
          "pass": "- Đảm bảo đủ 3 phần: Mở bài, Thân bài, Kết bài.\n- Kể lại diễn biến theo đúng trình tự thời gian hợp lý (trước - sau).",
          "fail": "- Bố cục lộn xộn, thiếu một trong ba phần chính.\n- Viết liền khối hoặc các sự việc kể nhảy cóc, không tuân thủ logic thời gian."
        }
      },
      {
        "criteria": "Yếu tố sáng tạo",
        "weight": 2,
        "description": "Tính sinh động của câu chuyện và cảm xúc cá nhân.",
        "levels": {
          "good": "- Vận dụng linh hoạt các động từ mạnh, từ láy miêu tả không khí khẩn trương, vui vẻ.\n- Có các chi tiết miêu tả hoạt động nổi bật của con người làm bức tranh lao động/trải nghiệm sinh động và ý nghĩa.",
          "pass": "- Kể lại đầy đủ các bước của hoạt động trải nghiệm/lao động.\n- Thêm được cảm xúc chân thực của bản thân ở các mốc thời gian diễn ra hoạt động.",
          "fail": "- Kể sơ sài, chỉ liệt kê sự việc một cách khô khan, cơ học.\n- Chi tiết miêu tả mờ nhạt, không tạo được không khí của buổi hoạt động."
        }
      },
      {
        "criteria": "Diễn đạt và Từ ngữ",
        "weight": 1.5,
        "description": "Cách sử dụng ngôn từ và các liên kết trong đoạn văn.",
        "levels": {
          "good": "- Từ ngữ giàu hình ảnh, sinh động.\n- Sử dụng hiệu quả các từ ngữ nối, câu văn uyển chuyển và liên kết chặt chẽ.\n- Không mắc lỗi ngữ pháp, sai không quá ≤ 1 lỗi chính tả.",
          "pass": "- Diễn đạt rõ ràng, dùng từ phù hợp với ngữ cảnh trải nghiệm học đường.\n- Viết câu đúng ngữ pháp.\n- Sai không quá ≤ 3 lỗi chính tả.",
          "fail": "- Diễn đạt lủng củng, tối nghĩa.\n- Lặp liên từ \"và\", \"rồi\", \"thì\" quá nhiều lần khiến câu văn rườm rà.\n- Sai ≥ 4 lỗi chính tả trở lên."
        }
      }
    ],
    "detailed_outline": "1. Mở bài:\n- Giới thiệu sự việc đã tham gia (Tên hoạt động, thời gian, địa điểm, những người tham gia).\n\n2. Thân bài:\n- Diễn biến sự việc theo trình tự thời gian (bắt đầu, diễn biến chính, kết thúc).\n- Tả chi tiết các hoạt động nổi bật.\n- Cảm xúc, suy nghĩ trong quá trình tham gia.\n\n3. Kết bài:\n- Kết quả của sự việc.\n- Nêu cảm nghĩ, bài học rút ra, ấn tượng khó phai.",
    "rubric": [
      {
        "criteria": "Bố cục (3 phần)",
        "good": "- Bố cục rất rõ ràng, cân đối giữa các phần chuẩn bị, diễn biến chính và kết quả.\n- Dẫn dắt mở đầu lôi cuốn; phần kết thúc mở rộng giàu ý nghĩa nhận thức của bản thân.",
        "pass": "- Đảm bảo đủ 3 phần: Mở bài, Thân bài, Kết bài.\n- Kể lại diễn biến theo đúng trình tự thời gian hợp lý (trước - sau).",
        "improvement": "- Bố cục lộn xộn, thiếu một trong ba phần chính.\n- Viết liền khối hoặc các sự việc kể nhảy cóc, không tuân thủ logic thời gian."
      },
      {
        "criteria": "Yếu tố sáng tạo",
        "good": "- Vận dụng linh hoạt các động từ mạnh, từ láy miêu tả không khí khẩn trương, vui vẻ.\n- Có các chi tiết miêu tả hoạt động nổi bật của con người làm bức tranh lao động/trải nghiệm sinh động và ý nghĩa.",
        "pass": "- Kể lại đầy đủ các bước của hoạt động trải nghiệm/lao động.\n- Thêm được cảm xúc chân thực của bản thân ở các mốc thời gian diễn ra hoạt động.",
        "improvement": "- Kể sơ sài, chỉ liệt kê sự việc một cách khô khan, cơ học.\n- Chi tiết miêu tả mờ nhạt, không tạo được không khí của buổi hoạt động."
      },
      {
        "criteria": "Diễn đạt và Từ ngữ",
        "good": "- Từ ngữ giàu hình ảnh, sinh động.\n- Sử dụng hiệu quả các từ ngữ nối, câu văn uyển chuyển và liên kết chặt chẽ.\n- Không mắc lỗi ngữ pháp, sai không quá ≤ 1 lỗi chính tả.",
        "pass": "- Diễn đạt rõ ràng, dùng từ phù hợp với ngữ cảnh trải nghiệm học đường.\n- Viết câu đúng ngữ pháp.\n- Sai không quá ≤ 3 lỗi chính tả.",
        "improvement": "- Diễn đạt lủng củng, tối nghĩa.\n- Lặp liên từ \"và\", \"rồi\", \"thì\" quá nhiều lần khiến câu văn rườm rà.\n- Sai ≥ 4 lỗi chính tả trở lên."
      }
    ]
  },
  {
    "grade": "Lớp 4",
    "genre": "Lớp 4: Dạng 3: Viết Thư thăm hỏi, chúc mừng",
    "type": "essay",
    "description": "Viết bức thư đúng định dạng, thể hiện tình cảm.",
    "structure": "1. Đầu thư\n2. Thân thư\n3. Cuối thư",
    "standard_requirements": [
      "Viết đúng 3 phần của bức thư",
      "Hỏi han tình hình hợp lý"
    ],
    "advanced_requirements": [
      "Tâm tình chân thành cảm xúc",
      "Cách xưng hô phù hợp vai vế"
    ],
    "grading_matrix": [
      {
        "criteria": "Bố cục (Thể thức)",
        "weight": 1.5,
        "description": "Yêu cầu quy chuẩn văn phong thư tín.",
        "levels": {
          "good": "- Trình bày đúng quy cách bức thư một cách hoàn hảo.\n- Lời thưa gửi đầu thư ấm áp; phần cuối thư phân chia lời chúc, chữ ký rất ngay ngắn và cân đối.",
          "pass": "- Đảm bảo đủ các thành phần chính của bức thư: Đầu thư (ngày tháng, địa điểm, thưa gửi); Thân thư; Cuối thư (chúc, hứa hẹn, chữ ký).",
          "fail": "- Thể thức chưa rõ ràng, thiếu phần đầu thư hoặc cuối thư.\n- Không phân tách đoạn giữa nội dung hỏi thăm người nhận và chia sẻ của người viết."
        }
      },
      {
        "criteria": "Yêu cầu tình cảm",
        "weight": 2,
        "description": "Tâm ý trong bức thư, sự gắn kết cá nhân.",
        "levels": {
          "good": "- Lời hỏi thăm tinh tế, thể hiện sự quan tâm thực sự đến người nhận.\n- Chia sẻ tình hình cá nhân chân thực, khéo léo lồng ghép kỷ niệm chung độc đáo, gợi nhiều cảm xúc nhớ thương.",
          "pass": "- Hỏi thăm đầy đủ về sức khỏe, công việc của bạn bè/người thân.\n- Chia sẻ được tình hình học tập và cuộc sống hiện tại của bản thân một cách hợp lý.",
          "fail": "- Nội dung thư hời hợt, sáo rỗng, viết như đối phó hoặc trả lời câu hỏi gợi ý mẫu.\n- Thiếu tình cảm và sự tinh tế phù hợp với mối quan hệ thân nhân/bạn bè."
        }
      },
      {
        "criteria": "Diễn đạt và Từ ngữ",
        "weight": 1.5,
        "description": "Kỹ năng tu từ, ngữ pháp trong thư tín.",
        "levels": {
          "good": "- Sử dụng ngôn từ ấm áp, giàu tình cảm.\n- Xưng hô tinh tế, thể hiện rõ sự kính trọng (với người lớn) hoặc thân mật (với bạn bè).\n- Không mắc lỗi ngữ pháp, sai ≤ 1 lỗi chính tả.",
          "pass": "- Diễn đạt rõ ràng, dùng từ phù hợp, xưng hô đúng vai vế văn hóa.\n- Viết câu đúng ngữ pháp tiếng Việt.\n- Sai ≤ 3 lỗi chính tả.",
          "fail": "- Diễn đạt lủng củng, dùng từ chưa chính xác.\n- Cách xưng hô không phù hợp, trống không hoặc lẫn lộn vai vế trong thư.\n- Sai ≥ 4 lỗi chính tả."
        }
      }
    ],
    "detailed_outline": "1. Đầu thư:\n- Địa điểm, thời gian viết thư.\n- Lời thưa gửi (Kính gửi..., Chào...).\n\n2. Thân thư:\n- Nêu mục đích, lý do viết thư.\n- Thăm hỏi tình hình người nhận thư.\n- Thông báo tình hình bản thân.\n- Bày tỏ tình cảm, suy nghĩ.\n\n3. Cuối thư:\n- Lời chúc, lời hứa hẹn.\n- Chữ ký và ghi rõ họ tên.",
    "rubric": [
      {
        "criteria": "Bố cục (Thể thức)",
        "good": "- Trình bày đúng quy cách bức thư một cách hoàn hảo.\n- Lời thưa gửi đầu thư ấm áp; phần cuối thư phân chia lời chúc, chữ ký rất ngay ngắn và cân đối.",
        "pass": "- Đảm bảo đủ các thành phần chính của bức thư: Đầu thư (ngày tháng, địa điểm, thưa gửi); Thân thư; Cuối thư (chúc, hứa hẹn, chữ ký).",
        "improvement": "- Thể thức chưa rõ ràng, thiếu phần đầu thư hoặc cuối thư.\n- Không phân tách đoạn giữa nội dung hỏi thăm người nhận và chia sẻ của người viết."
      },
      {
        "criteria": "Yêu cầu tình cảm",
        "good": "- Lời hỏi thăm tinh tế, thể hiện sự quan tâm thực sự đến người nhận.\n- Chia sẻ tình hình cá nhân chân thực, khéo léo lồng ghép kỷ niệm chung độc đáo, gợi nhiều cảm xúc nhớ thương.",
        "pass": "- Hỏi thăm đầy đủ về sức khỏe, công việc của bạn bè/người thân.\n- Chia sẻ được tình hình học tập và cuộc sống hiện tại của bản thân một cách hợp lý.",
        "improvement": "- Nội dung thư hời hợt, sáo rỗng, viết như đối phó hoặc trả lời câu hỏi gợi ý mẫu.\n- Thiếu tình cảm và sự tinh tế phù hợp với mối quan hệ thân nhân/bạn bè."
      },
      {
        "criteria": "Diễn đạt và Từ ngữ",
        "good": "- Sử dụng ngôn từ ấm áp, giàu tình cảm.\n- Xưng hô tinh tế, thể hiện rõ sự kính trọng (với người lớn) hoặc thân mật (với bạn bè).\n- Không mắc lỗi ngữ pháp, sai ≤ 1 lỗi chính tả.",
        "pass": "- Diễn đạt rõ ràng, dùng từ phù hợp, xưng hô đúng vai vế văn hóa.\n- Viết câu đúng ngữ pháp tiếng Việt.\n- Sai ≤ 3 lỗi chính tả.",
        "improvement": "- Diễn đạt lủng củng, dùng từ chưa chính xác.\n- Cách xưng hô không phù hợp, trống không hoặc lẫn lộn vai vế trong thư.\n- Sai ≥ 4 lỗi chính tả."
      }
    ]
  },
  {
    "grade": "Lớp 4",
    "genre": "Lớp 4: Dạng 4: Viết Đoạn văn bày tỏ tình cảm, cảm xúc về nhân vật văn học",
    "type": "paragraph",
    "description": "Viết đoạn văn biểu cảm, cảm nhận về nhân vật.",
    "structure": "Mở đoạn, Thân đoạn, Kết đoạn (không xuống dòng)",
    "standard_requirements": [
      "Tập trung vào một nhân vật",
      "Không xuống dòng"
    ],
    "advanced_requirements": [
      "Dẫn chứng cụ thể, lời lẽ lay động",
      "Cảm xúc cá nhân nổi trội"
    ],
    "grading_matrix": [
      {
        "criteria": "Bố cục (Đoạn văn)",
        "weight": 1.5,
        "description": "Hình thức trình bày đoạn văn mạch lạc.",
        "levels": {
          "good": "- Trình bày đúng hình thức đoạn văn (không xuống dòng tùy tiện).\n- Câu mở đoạn ấn tượng; các câu phát triển đoạn liên kết vô cùng chặt chẽ; câu kết đoạn đọng lại bài học nhận thức sâu sắc.",
          "pass": "- Đảm bảo cấu trúc đoạn văn đầy đủ 3 phần: Mở đoạn, Thân đoạn, Kết đoạn.\n- Các câu văn mạch lạc, đúng chủ đề nhân vật định bàn luận.",
          "fail": "- Hình thức đoạn văn chưa rõ ràng, xuống dòng tùy tiện giữa đoạn.\n- Thiếu câu mở đoạn hoặc câu kết đoạn."
        }
      },
      {
        "criteria": "Yếu tố cảm xúc",
        "weight": 2,
        "description": "Chất cảm xúc tự nhiên, thuyết phục.",
        "levels": {
          "good": "- Bày tỏ tình cảm, cảm xúc một cách tự nhiên, sâu sắc.\n- Lựa chọn và phân tích được những chi tiết (hành động, lời nói) đắt giá trong tác phẩm để lý giải thuyết phục cho cảm xúc của mình.",
          "pass": "- Nêu được cảm xúc yêu mến, khâm phục dành cho nhân vật.\n- Chỉ ra được phẩm chất tốt đẹp của nhân vật thông qua dẫn chứng từ câu chuyện đã học.",
          "fail": "- Cảm xúc hời hợt, rập khuôn văn mẫu.\n- Chỉ kể lại diễn biến cốt truyện một cách máy móc mà không phân tích cảm xúc hoặc phẩm chất nhân vật."
        }
      },
      {
        "criteria": "Diễn đạt và Từ ngữ",
        "weight": 1.5,
        "description": "Vốn từ biểu cảm, câu từ trau chuốt.",
        "levels": {
          "good": "- Từ ngữ giàu hình ảnh, biểu cảm tốt.\n- Sử dụng đa dạng các từ ngữ chuyển tiếp nối câu giúp đoạn văn mượt mà.\n- Câu văn giàu cảm xúc, viết câu đúng ngữ pháp, sai ≤ 1 lỗi chính tả.",
          "pass": "- Diễn đạt rõ ràng, dùng từ ngữ phù hợp ngữ cảnh câu chuyện.\n- Viết câu đúng cấu trúc chủ - vị.\n- Mắc không quá ≤ 3 lỗi chính tả.",
          "fail": "- Diễn đạt lủng củng, từ vựng nghèo nàn.\n- Viết câu thiếu bộ phận chính (câu cụt) hoặc lặp từ liên tục.\n- Mắc ≥ 4 lỗi chính tả trở lên."
        }
      }
    ],
    "detailed_outline": "1. Mở đoạn:\n- Giới thiệu tên nhân vật, tác phẩm, tác giả.\n- Nêu ấn tượng chung về nhân vật.\n\n2. Thân đoạn:\n- Phân tích ngoại hình, đặc tính nổi bật của nhân vật.\n- Phân tích hành động, lời nói, suy nghĩ thể hiện tính cách.\n- Nêu dẫn chứng từ tác phẩm.\n\n3. Kết đoạn:\n- Khẳng định lại ý nghĩa, thông điệp của nhân vật.\n- Nêu cảm nghĩ chân thành của người viết.",
    "rubric": [
      {
        "criteria": "Bố cục (Đoạn văn)",
        "good": "- Trình bày đúng hình thức đoạn văn (không xuống dòng tùy tiện).\n- Câu mở đoạn ấn tượng; các câu phát triển đoạn liên kết vô cùng chặt chẽ; câu kết đoạn đọng lại bài học nhận thức sâu sắc.",
        "pass": "- Đảm bảo cấu trúc đoạn văn đầy đủ 3 phần: Mở đoạn, Thân đoạn, Kết đoạn.\n- Các câu văn mạch lạc, đúng chủ đề nhân vật định bàn luận.",
        "improvement": "- Hình thức đoạn văn chưa rõ ràng, xuống dòng tùy tiện giữa đoạn.\n- Thiếu câu mở đoạn hoặc câu kết đoạn."
      },
      {
        "criteria": "Yếu tố cảm xúc",
        "good": "- Bày tỏ tình cảm, cảm xúc một cách tự nhiên, sâu sắc.\n- Lựa chọn và phân tích được những chi tiết (hành động, lời nói) đắt giá trong tác phẩm để lý giải thuyết phục cho cảm xúc của mình.",
        "pass": "- Nêu được cảm xúc yêu mến, khâm phục dành cho nhân vật.\n- Chỉ ra được phẩm chất tốt đẹp của nhân vật thông qua dẫn chứng từ câu chuyện đã học.",
        "improvement": "- Cảm xúc hời hợt, rập khuôn văn mẫu.\n- Chỉ kể lại diễn biến cốt truyện một cách máy móc mà không phân tích cảm xúc hoặc phẩm chất nhân vật."
      },
      {
        "criteria": "Diễn đạt và Từ ngữ",
        "good": "- Từ ngữ giàu hình ảnh, biểu cảm tốt.\n- Sử dụng đa dạng các từ ngữ chuyển tiếp nối câu giúp đoạn văn mượt mà.\n- Câu văn giàu cảm xúc, viết câu đúng ngữ pháp, sai ≤ 1 lỗi chính tả.",
        "pass": "- Diễn đạt rõ ràng, dùng từ ngữ phù hợp ngữ cảnh câu chuyện.\n- Viết câu đúng cấu trúc chủ - vị.\n- Mắc không quá ≤ 3 lỗi chính tả.",
        "improvement": "- Diễn đạt lủng củng, từ vựng nghèo nàn.\n- Viết câu thiếu bộ phận chính (câu cụt) hoặc lặp từ liên tục.\n- Mắc ≥ 4 lỗi chính tả trở lên."
      }
    ]
  },
  {
    "grade": "Lớp 5",
    "genre": "Lớp 5: Dạng 1: Bài văn Miêu tả chuyên sâu (Tả người đang hoạt động, tả phong cảnh)",
    "type": "essay",
    "description": "Miêu tả chi tiết người đang hoạt động hoặc tả phong cảnh sắc nét.",
    "structure": "3 phần rõ rệt, kết nối mạch lạc.",
    "standard_requirements": [
      "Biết cách chọn lọc chi tiết miêu tả",
      "Miêu tả theo trình tự rõ ràng"
    ],
    "advanced_requirements": [
      "Khắc họa được thần thái / linh hồn đối tượng",
      "So sánh, nhân hóa xuất sắc"
    ],
    "grading_matrix": [
      {
        "criteria": "Bố cục (3 phần)",
        "weight": 1.5,
        "description": "Bố cục, quy cách phân đoạn văn tả chuyên sâu.",
        "levels": {
          "good": "- Bố cục cân đối tuyệt đối giữa các phần.\n- Mở bài gián tiếp sáng tạo, tạo không khí miêu tả; Kết bài mở rộng tự nhiên, gợi suy ngẫm sâu sắc.\n- Thân bài chia đoạn khoa học theo trình tự logic (thời gian/không gian).",
          "pass": "- Đảm bảo đủ 3 phần: Mở bài, Thân bài, Kết bài rõ rệt.\n- Thân bài miêu tả đúng trình tự tả đã chọn (bao quát sang chi tiết).\n- Có phân đoạn ở Thân bài nhưng phân bổ dung lượng chưa thực sự cân đối.",
          "fail": "- Bố cục lộn xộn, thiếu một trong ba phần chính.\n- Toàn bộ bài văn viết liền một mạch, hoàn toàn không xuống dòng chia đoạn."
        }
      },
      {
        "criteria": "Yếu tố nghệ thuật",
        "weight": 2,
        "description": "Khả năng quan sát tinh tế và sử dụng biện pháp tu từ.",
        "levels": {
          "good": "- Vận dụng kết hợp nhuần nhuyễn, linh hoạt các biện pháp nghệ thuật So sánh và Nhân hóa một cách độc đáo.\n- Quan sát tinh tế bằng nhiều giác quan khắc họa xuất sắc thần thái của người hoặc linh hồn của cảnh vật.",
          "pass": "- Thêm được các chi tiết tả hoạt động sinh động hoặc thay đổi điểm nhìn miêu tả hợp lý.\n- Sử dụng được ít nhất ≥ 1 hình ảnh so sánh hoặc nhân hóa đắt giá.",
          "fail": "- Miêu tả khô khan, chỉ liệt kê đặc điểm giống như báo cáo khoa học.\n- Hoàn toàn không có hình ảnh so sánh hay nhân hóa nào trong bài viết."
        }
      },
      {
        "criteria": "Diễn đạt và Từ ngữ",
        "weight": 1.5,
        "description": "Khả năng vận dụng từ láy, từ gợi cảm, điệu câu.",
        "levels": {
          "good": "- Sử dụng từ ngữ giàu tính gợi hình, gợi cảm (từ láy biểu cảm, tính từ mạnh).\n- Sử dụng tốt câu ghép có quan hệ từ liên kết giúp câu văn có nhịp điệu bay bổng.\n- Sai ≤ 1 lỗi chính tả.",
          "pass": "- Diễn đạt rõ ràng, dùng từ ngữ phù hợp đối tượng học sinh lớp 5.\n- Viết câu đúng cấu trúc, sử dụng liên kết câu mạch lạc.\n- Sai không quá ≤ 3 lỗi chính tả.",
          "fail": "- Diễn đạt còn lủng củng, lặp từ nặng nề.\n- Viết câu sai ngữ pháp (câu quá dài không ngắt câu, câu ghép sai quan hệ từ).\n- Sai ≥ 4 lỗi chính tả trở lên."
        }
      }
    ],
    "detailed_outline": "1. Mở bài:\n- Giới thiệu chung về cảnh vật/người định tả.\n\n2. Thân bài:\n- Tả bao quát toàn cảnh/diện mạo chung.\n- Tả chi tiết từng phần của cảnh theo trình tự không gian (xa-gần, trên-dưới) / tả chi tiết ngoại hình, hoạt động của người.\n- Tả sự thay đổi, hoạt động của con người, sự vật trong cảnh.\n\n3. Kết bài:\n- Nêu cảm nhận, tình cảm yêu mến với cảnh vật/con người.",
    "rubric": [
      {
        "criteria": "Bố cục (3 phần)",
        "good": "- Bố cục cân đối tuyệt đối giữa các phần.\n- Mở bài gián tiếp sáng tạo, tạo không khí miêu tả; Kết bài mở rộng tự nhiên, gợi suy ngẫm sâu sắc.\n- Thân bài chia đoạn khoa học theo trình tự logic (thời gian/không gian).",
        "pass": "- Đảm bảo đủ 3 phần: Mở bài, Thân bài, Kết bài rõ rệt.\n- Thân bài miêu tả đúng trình tự tả đã chọn (bao quát sang chi tiết).\n- Có phân đoạn ở Thân bài nhưng phân bổ dung lượng chưa thực sự cân đối.",
        "improvement": "- Bố cục lộn xộn, thiếu một trong ba phần chính.\n- Toàn bộ bài văn viết liền một mạch, hoàn toàn không xuống dòng chia đoạn."
      },
      {
        "criteria": "Yếu tố nghệ thuật",
        "good": "- Vận dụng kết hợp nhuần nhuyễn, linh hoạt các biện pháp nghệ thuật So sánh và Nhân hóa một cách độc đáo.\n- Quan sát tinh tế bằng nhiều giác quan khắc họa xuất sắc thần thái của người hoặc linh hồn của cảnh vật.",
        "pass": "- Thêm được các chi tiết tả hoạt động sinh động hoặc thay đổi điểm nhìn miêu tả hợp lý.\n- Sử dụng được ít nhất ≥ 1 hình ảnh so sánh hoặc nhân hóa đắt giá.",
        "improvement": "- Miêu tả khô khan, chỉ liệt kê đặc điểm giống như báo cáo khoa học.\n- Hoàn toàn không có hình ảnh so sánh hay nhân hóa nào trong bài viết."
      },
      {
        "criteria": "Diễn đạt và Từ ngữ",
        "good": "- Sử dụng từ ngữ giàu tính gợi hình, gợi cảm (từ láy biểu cảm, tính từ mạnh).\n- Sử dụng tốt câu ghép có quan hệ từ liên kết giúp câu văn có nhịp điệu bay bổng.\n- Sai ≤ 1 lỗi chính tả.",
        "pass": "- Diễn đạt rõ ràng, dùng từ ngữ phù hợp đối tượng học sinh lớp 5.\n- Viết câu đúng cấu trúc, sử dụng liên kết câu mạch lạc.\n- Sai không quá ≤ 3 lỗi chính tả.",
        "improvement": "- Diễn đạt còn lủng củng, lặp từ nặng nề.\n- Viết câu sai ngữ pháp (câu quá dài không ngắt câu, câu ghép sai quan hệ từ).\n- Sai ≥ 4 lỗi chính tả trở lên."
      }
    ]
  },
  {
    "grade": "Lớp 5",
    "genre": "Lớp 5: Dạng 2: Bài văn Kể chuyện sáng tạo (Thay đổi ngôi kể/Thêm kết thúc mới)",
    "type": "essay",
    "description": "Sáng tạo thêm chi tiết hoặc thay đổi ngôi kể cho cốt truyện đã biết.",
    "structure": "3 phần đầy đủ, xoáy sâu vào sáng tạo cốt.",
    "standard_requirements": [
      "Tôn trọng cốt truyện gốc",
      "Thể hiện được sự mới mẻ ở kết thúc / ngôi kể"
    ],
    "advanced_requirements": [
      "Hòa nhập nội tâm xuất sắc",
      "Cao trào truyện hấp dẫn"
    ],
    "grading_matrix": [
      {
        "criteria": "Bố cục (3 phần)",
        "weight": 1.5,
        "description": "Sự cân đối và tính nhất quán của dòng chảy kể chuyện.",
        "levels": {
          "good": "- Bố cục rất rõ ràng, cân đối.\n- Ngôi xưng nhập vai (ví dụ: xưng \"tôi\") được giữ vững nhất quán từ mở bài đến kết bài.\n- Dẫn dắt câu chuyện có cao trào, nút thắt và mở nút kịch tính, hấp dẫn.",
          "pass": "- Đảm bảo đủ 3 phần: Mở bài, Thân bài, Kết bài.\n- Giữ đúng ngôi kể đã lựa chọn trong toàn bộ diễn biến chính của truyện.",
          "fail": "- Bố cục lộn xộn, thiếu một trong ba phần chính.\n- Bị lẫn lộn ngôi kể trong bài viết (lúc xưng \"tôi\", lúc lại gọi tên nhân vật ở ngôi thứ ba)."
        }
      },
      {
        "criteria": "Yếu tố sáng tạo",
        "weight": 2,
        "description": "Khả năng bùng nổ ý tưởng vượt ra khỏi văn bản gốc.",
        "levels": {
          "good": "- Vận dụng trí tưởng tượng vô cùng bay bổng nhưng hợp lý.\n- Khắc họa sâu sắc suy nghĩ nội tâm nhân vật nhập vai; sáng tạo thêm chi tiết mới hoặc kết cục mới cực kỳ giàu tính nhân văn.",
          "pass": "- Thêm được một vài chi tiết mới miêu tả ngoại cảnh/ngoại hình nhân vật hoặc thay đổi kết thúc truyện hợp lý.",
          "fail": "- Kể lại y hệt câu chuyện gốc, hoàn toàn không có bất kỳ chi tiết sáng tạo hay tưởng tượng nào."
        }
      },
      {
        "criteria": "Diễn đạt và Từ ngữ",
        "weight": 1.5,
        "description": "Cách sử dụng câu, lời thoại tự nhiên sinh động.",
        "levels": {
          "good": "- Sử dụng từ ngữ giàu hình ảnh, biểu cảm.\n- Lời thoại nhân vật tự nhiên, sinh động, phù hợp lứa tuổi.\n- Sử dụng linh hoạt các kiểu câu (câu hỏi tu từ, câu cảm) bộc lộ cảm xúc.\n- Sai ≤ 1 lỗi chính tả.",
          "pass": "- Diễn đạt rõ ràng, dùng từ phù hợp ngữ cảnh cổ tích/đời sống.\n- Viết câu đúng ngữ pháp, rõ ràng nghĩa.\n- Mắc không quá ≤ 3 lỗi chính tả.",
          "fail": "- Diễn đạt còn lủng củng, tối nghĩa.\n- Văn phong nói lồng ghép bừa bãi, lặp đi lặp lại liên từ \"và\", \"rồi\" làm câu văn rườm rà.\n- Sai ≥ 4 lỗi chính tả."
        }
      }
    ],
    "detailed_outline": "1. Mở bài:\n- Giới thiệu không gian, thời gian, sự việc mở đầu câu chuyện.\n- Có thể dùng cách mở bài gián tiếp cuốn hút.\n\n2. Thân bài:\n- Kể lại diễn biến câu chuyện với những chi tiết sáng tạo mới mẻ.\n- Xây dựng tình huống, cao trào, thắt nút và mở nút.\n- Thay đổi góc nhìn, thêm thắt nhân vật hoặc cái kết bất ngờ.\n\n3. Kết bài:\n- Đóng lại câu chuyện, nêu bài học / ý nghĩa.\n- Để lại dư âm trong lòng người đọc.",
    "rubric": [
      {
        "criteria": "Bố cục (3 phần)",
        "good": "- Bố cục rất rõ ràng, cân đối.\n- Ngôi xưng nhập vai (ví dụ: xưng \"tôi\") được giữ vững nhất quán từ mở bài đến kết bài.\n- Dẫn dắt câu chuyện có cao trào, nút thắt và mở nút kịch tính, hấp dẫn.",
        "pass": "- Đảm bảo đủ 3 phần: Mở bài, Thân bài, Kết bài.\n- Giữ đúng ngôi kể đã lựa chọn trong toàn bộ diễn biến chính của truyện.",
        "improvement": "- Bố cục lộn xộn, thiếu một trong ba phần chính.\n- Bị lẫn lộn ngôi kể trong bài viết (lúc xưng \"tôi\", lúc lại gọi tên nhân vật ở ngôi thứ ba)."
      },
      {
        "criteria": "Yếu tố sáng tạo",
        "good": "- Vận dụng trí tưởng tượng vô cùng bay bổng nhưng hợp lý.\n- Khắc họa sâu sắc suy nghĩ nội tâm nhân vật nhập vai; sáng tạo thêm chi tiết mới hoặc kết cục mới cực kỳ giàu tính nhân văn.",
        "pass": "- Thêm được một vài chi tiết mới miêu tả ngoại cảnh/ngoại hình nhân vật hoặc thay đổi kết thúc truyện hợp lý.",
        "improvement": "- Kể lại y hệt câu chuyện gốc, hoàn toàn không có bất kỳ chi tiết sáng tạo hay tưởng tượng nào."
      },
      {
        "criteria": "Diễn đạt và Từ ngữ",
        "good": "- Sử dụng từ ngữ giàu hình ảnh, biểu cảm.\n- Lời thoại nhân vật tự nhiên, sinh động, phù hợp lứa tuổi.\n- Sử dụng linh hoạt các kiểu câu (câu hỏi tu từ, câu cảm) bộc lộ cảm xúc.\n- Sai ≤ 1 lỗi chính tả.",
        "pass": "- Diễn đạt rõ ràng, dùng từ phù hợp ngữ cảnh cổ tích/đời sống.\n- Viết câu đúng ngữ pháp, rõ ràng nghĩa.\n- Mắc không quá ≤ 3 lỗi chính tả.",
        "improvement": "- Diễn đạt còn lủng củng, tối nghĩa.\n- Văn phong nói lồng ghép bừa bãi, lặp đi lặp lại liên từ \"và\", \"rồi\" làm câu văn rườm rà.\n- Sai ≥ 4 lỗi chính tả."
      }
    ]
  },
  {
    "grade": "Lớp 5",
    "genre": "Lớp 5: Dạng 3: Viết Đoạn văn bày tỏ ý kiến về hiện tượng học đường, xã hội",
    "type": "paragraph",
    "description": "Nghị luận xã hội nhẹ nhàng vừa sức học sinh Tiểu học.",
    "structure": "Đoạn văn hoàn chỉnh, logic.",
    "standard_requirements": [
      "Quan điểm rõ ràng (đồng tình / phản đối)",
      "Lý lẽ phù hợp với vấn đề"
    ],
    "advanced_requirements": [
      "Lập luận sắc bén",
      "Dẫn chứng có sức nặng, tính thời sự"
    ],
    "grading_matrix": [
      {
        "criteria": "Bố cục (Đoạn văn)",
        "weight": 1.5,
        "description": "Tính chặt chẽ của bố cục trình bày ý kiến.",
        "levels": {
          "good": "- Trình bày đúng hình thức đoạn văn (không ngắt dòng tùy ý).\n- Câu mở đoạn nêu rõ chủ kiến dứt khoát; các câu thân đoạn liên kết cực kỳ chặt chẽ bằng các từ chuyển ý đa dạng.",
          "pass": "- Đảm bảo cấu trúc đoạn văn mạch lạc: Mở đoạn, Thân đoạn, Kết đoạn rõ rệt.\n- Các câu văn tập trung làm rõ một chủ đề xã hội/học đường định bàn luận.",
          "fail": "- Hình thức đoạn văn chưa rõ ràng, xuống dòng tùy tiện giữa đoạn.\n- Thiếu câu mở đoạn nêu quan điểm hoặc câu kết đoạn khẳng định lại vấn đề."
        }
      },
      {
        "criteria": "Yếu tố lập luận",
        "weight": 2,
        "description": "Mức độ thuyết phục trong lý lẽ và thực tiễn của dẫn chứng.",
        "levels": {
          "good": "- Đưa ra các lý lẽ thuyết phục, lập luận chặt chẽ và sắc bén.\n- Dẫn chứng thực tế từ đời sống học đường/xã hội vô cùng sinh động, mang tính thời sự cao và có sức nặng chứng minh.",
          "pass": "- Trình bày được ý kiến đồng tình hoặc phản đối rõ ràng.\n- Có lý lẽ giải thích và đưa ra được dẫn chứng thực tế phù hợp để chứng minh.",
          "fail": "- Ý kiến mơ hồ, lập luận cảm tính, thiếu tính thuyết phục.\n- Không có dẫn chứng minh họa hoặc dẫn chứng đưa ra hoàn toàn lạc đề."
        }
      },
      {
        "criteria": "Diễn đạt và Từ ngữ",
        "weight": 1.5,
        "description": "Văn phong khách quan, câu ghép liên kết.",
        "levels": {
          "good": "- Ngôn từ khách quan, mang tính nghị luận cao, có sức thuyết phục mạnh mẽ.\n- Sử dụng tốt các câu ghép liên kết để diễn đạt lập luận phức tạp.\n- Sai ≤ 1 lỗi chính tả.",
          "pass": "- Diễn đạt rõ ràng, mạch lạc, dùng từ phù hợp với vấn đề bàn luận.\n- Viết câu đúng ngữ pháp.\n- Sai không quá ≤ 3 lỗi chính tả.",
          "fail": "- Diễn đạt lủng củng, dùng từ ngữ cảm tính không phù hợp văn nghị luận.\n- Viết câu què, câu cụt hoặc dùng sai quan hệ từ câu ghép.\n- Sai ≥ 4 lỗi chính tả."
        }
      }
    ],
    "detailed_outline": "1. Mở đoạn:\n- Dẫn dắt, giới thiệu hiện tượng, vấn đề xã hội cần bàn luận.\n- Nêu rõ quan điểm (đồng tình / phản đối).\n\n2. Thân đoạn:\n- Giải thích vấn đề.\n- Phân tích nguyên nhân, biểu hiện của hiện tượng.\n- Nêu lý lẽ và dẫn chứng thực tiễn.\n- Đánh giá, phản biện lại vấn đề.\n\n3. Kết đoạn:\n- Khẳng định lại quan điểm.\n- Rút ra bài học nhận thức và hành động.",
    "rubric": [
      {
        "criteria": "Bố cục (Đoạn văn)",
        "good": "- Trình bày đúng hình thức đoạn văn (không ngắt dòng tùy ý).\n- Câu mở đoạn nêu rõ chủ kiến dứt khoát; các câu thân đoạn liên kết cực kỳ chặt chẽ bằng các từ chuyển ý đa dạng.",
        "pass": "- Đảm bảo cấu trúc đoạn văn mạch lạc: Mở đoạn, Thân đoạn, Kết đoạn rõ rệt.\n- Các câu văn tập trung làm rõ một chủ đề xã hội/học đường định bàn luận.",
        "improvement": "- Hình thức đoạn văn chưa rõ ràng, xuống dòng tùy tiện giữa đoạn.\n- Thiếu câu mở đoạn nêu quan điểm hoặc câu kết đoạn khẳng định lại vấn đề."
      },
      {
        "criteria": "Yếu tố lập luận",
        "good": "- Đưa ra các lý lẽ thuyết phục, lập luận chặt chẽ và sắc bén.\n- Dẫn chứng thực tế từ đời sống học đường/xã hội vô cùng sinh động, mang tính thời sự cao và có sức nặng chứng minh.",
        "pass": "- Trình bày được ý kiến đồng tình hoặc phản đối rõ ràng.\n- Có lý lẽ giải thích và đưa ra được dẫn chứng thực tế phù hợp để chứng minh.",
        "improvement": "- Ý kiến mơ hồ, lập luận cảm tính, thiếu tính thuyết phục.\n- Không có dẫn chứng minh họa hoặc dẫn chứng đưa ra hoàn toàn lạc đề."
      },
      {
        "criteria": "Diễn đạt và Từ ngữ",
        "good": "- Ngôn từ khách quan, mang tính nghị luận cao, có sức thuyết phục mạnh mẽ.\n- Sử dụng tốt các câu ghép liên kết để diễn đạt lập luận phức tạp.\n- Sai ≤ 1 lỗi chính tả.",
        "pass": "- Diễn đạt rõ ràng, mạch lạc, dùng từ phù hợp với vấn đề bàn luận.\n- Viết câu đúng ngữ pháp.\n- Sai không quá ≤ 3 lỗi chính tả.",
        "improvement": "- Diễn đạt lủng củng, dùng từ ngữ cảm tính không phù hợp văn nghị luận.\n- Viết câu què, câu cụt hoặc dùng sai quan hệ từ câu ghép.\n- Sai ≥ 4 lỗi chính tả."
      }
    ]
  },
  {
    "grade": "Lớp 5",
    "genre": "Lớp 5: Dạng 4: Viết Bản báo cáo công việc hoặc Chương trình hoạt động",
    "type": "essay",
    "description": "Viết văn bản hành chính, văn bản thông tin chính xác, khách quan.",
    "structure": "Quy chuẩn hành chính",
    "standard_requirements": [
      "Trình bày đúng thể thức",
      "Thông tin rõ ràng, thực tiễn"
    ],
    "advanced_requirements": [
      "Số liệu chi tiết minh bạch",
      "Tính khả thi của kế hoạch được đề xuất cao"
    ],
    "grading_matrix": [
      {
        "criteria": "Bố cục (Quy cách)",
        "weight": 1.5,
        "description": "Quy chuẩn hành chính, bố cục phân minh.",
        "levels": {
          "good": "- Bố cục văn bản cực kỳ khoa học, sạch đẹp, đúng quy chuẩn văn bản hành chính.\n- Phân chia các đề mục rõ ràng bằng ký hiệu số hoặc chữ số ngắn gọn; căn lề ngay ngắn.",
          "pass": "- Đảm bảo đầy đủ các thành phần chính: Tiêu đề báo cáo, Người nhận, Người viết báo cáo, Ngày tháng năm và Chữ ký xác nhận.",
          "fail": "- Quy chuẩn trình bày chưa rõ ràng, thiếu các phần thủ tục hành chính cốt lõi.\n- Trình bày lộn xộn, thiếu tính khoa học của văn bản báo cáo thông tin."
        }
      },
      {
        "criteria": "Tính chuẩn xác",
        "weight": 2,
        "description": "Độ khả thi, tính logic của thông tin / kế hoạch.",
        "levels": {
          "good": "- Các số liệu thống kê kết quả hoặc lịch trình phân công công việc vô cùng chi tiết, rõ ràng và logic.\n- Đề xuất phương hướng hoặc chương trình hoạt động tiếp theo có tính thực tiễn và khả thi cao.",
          "pass": "- Đưa ra được các số liệu công việc cụ thể đã hoàn thành.\n- Đánh giá được ưu khuyết điểm một cách trung thực và đề xuất kế hoạch tiếp theo.",
          "fail": "- Số liệu thống kê mơ hồ, không thực tế hoặc thiếu thông tin.\n- Phần đánh giá hời hợt; chương trình hoạt động phân công chồng chéo, không khả thi."
        }
      },
      {
        "criteria": "Diễn đạt và Từ ngữ",
        "weight": 1.5,
        "description": "Văn phong hành chính súc tích.",
        "levels": {
          "good": "- Ngôn từ khách quan, súc tích, ngắn gọn tuyệt đối.\n- Không mắc bất kỳ lỗi ngữ pháp hay lỗi chính tả nào.\n- Sử dụng thuật ngữ công việc chuẩn xác.",
          "pass": "- Diễn đạt rõ ràng, mạch lạc, đúng văn phong hành chính thông tin.\n- Không sử dụng từ ngữ biểu cảm thái quá; câu văn đúng ngữ pháp.\n- Sai ≤ 2 lỗi chính tả.",
          "fail": "- Hành văn rườm rà, lủng củng, kể lể dông dài.\n- Dùng nhiều từ ngữ biểu lộ cảm xúc cá nhân không phù hợp văn bản báo cáo.\n- Sai ≥ 3 lỗi chính tả."
        }
      }
    ],
    "detailed_outline": "1. Tiêu đề và Thủ tục:\n- Quốc hiệu, Tiêu ngữ, Tên báo cáo.\n- Kính gửi.\n\n2. Nội dung báo cáo:\n- Thời gian, địa điểm, thành phần tham gia.\n- Số liệu, kết quả công việc đã thực hiện.\n- Đánh giá ưu điểm, khuyết điểm.\n\n3. Đề xuất & Kết thúc:\n- Đề xuất phương hướng, kế hoạch tiếp theo.\n- Chữ ký, họ tên người báo cáo.",
    "rubric": [
      {
        "criteria": "Bố cục (Quy cách)",
        "good": "- Bố cục văn bản cực kỳ khoa học, sạch đẹp, đúng quy chuẩn văn bản hành chính.\n- Phân chia các đề mục rõ ràng bằng ký hiệu số hoặc chữ số ngắn gọn; căn lề ngay ngắn.",
        "pass": "- Đảm bảo đầy đủ các thành phần chính: Tiêu đề báo cáo, Người nhận, Người viết báo cáo, Ngày tháng năm và Chữ ký xác nhận.",
        "improvement": "- Quy chuẩn trình bày chưa rõ ràng, thiếu các phần thủ tục hành chính cốt lõi.\n- Trình bày lộn xộn, thiếu tính khoa học của văn bản báo cáo thông tin."
      },
      {
        "criteria": "Tính chuẩn xác",
        "good": "- Các số liệu thống kê kết quả hoặc lịch trình phân công công việc vô cùng chi tiết, rõ ràng và logic.\n- Đề xuất phương hướng hoặc chương trình hoạt động tiếp theo có tính thực tiễn và khả thi cao.",
        "pass": "- Đưa ra được các số liệu công việc cụ thể đã hoàn thành.\n- Đánh giá được ưu khuyết điểm một cách trung thực và đề xuất kế hoạch tiếp theo.",
        "improvement": "- Số liệu thống kê mơ hồ, không thực tế hoặc thiếu thông tin.\n- Phần đánh giá hời hợt; chương trình hoạt động phân công chồng chéo, không khả thi."
      },
      {
        "criteria": "Diễn đạt và Từ ngữ",
        "good": "- Ngôn từ khách quan, súc tích, ngắn gọn tuyệt đối.\n- Không mắc bất kỳ lỗi ngữ pháp hay lỗi chính tả nào.\n- Sử dụng thuật ngữ công việc chuẩn xác.",
        "pass": "- Diễn đạt rõ ràng, mạch lạc, đúng văn phong hành chính thông tin.\n- Không sử dụng từ ngữ biểu cảm thái quá; câu văn đúng ngữ pháp.\n- Sai ≤ 2 lỗi chính tả.",
        "improvement": "- Hành văn rườm rà, lủng củng, kể lể dông dài.\n- Dùng nhiều từ ngữ biểu lộ cảm xúc cá nhân không phù hợp văn bản báo cáo.\n- Sai ≥ 3 lỗi chính tả."
      }
    ]
  }
];
