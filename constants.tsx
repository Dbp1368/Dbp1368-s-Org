import React from 'react';
import { Gem, Leaf, Droplets, Flame, Mountain, Zap } from 'lucide-react';
import { ThemeConfig } from './types';

export const THEMES: Record<string, ThemeConfig> = {
  metal_1: { primary: '#475569', secondary: '#f1f5f9', border: '#cbd5e1', name: 'Kim: Xám Chì', icon: <Gem size={14}/>, chart: ['#1e293b', '#475569', '#94a3b8'] },
  metal_2: { primary: '#57534e', secondary: '#fafaf9', border: '#e7e5e4', name: 'Kim: Bạch Kim', icon: <Gem size={14}/>, chart: ['#44403c', '#78716c', '#d6d3d1'] },
  wood_1: { primary: '#059669', secondary: '#ecfdf5', border: '#6ee7b7', name: 'Mộc: Ngọc Lục Bảo', icon: <Leaf size={14}/>, chart: ['#064e3b', '#10b981', '#6ee7b7'] },
  wood_2: { primary: '#65a30d', secondary: '#f7fee7', border: '#bef264', name: 'Mộc: Xanh Mạ', icon: <Leaf size={14}/>, chart: ['#3f6212', '#84cc16', '#d9f99d'] },
  water_1: { primary: '#0284c7', secondary: '#e0f2fe', border: '#7dd3fc', name: 'Thủy: Xanh Biển', icon: <Droplets size={14}/>, chart: ['#0c4a6e', '#0ea5e9', '#bae6fd'] },
  water_2: { primary: '#0891b2', secondary: '#ecfeff', border: '#67e8f9', name: 'Thủy: Xanh Ngọc', icon: <Droplets size={14}/>, chart: ['#164e63', '#06b6d4', '#a5f3fc'] },
  fire_1: { primary: '#e11d48', secondary: '#fff1f2', border: '#fda4af', name: 'Hỏa: Đỏ Hồng', icon: <Flame size={14}/>, chart: ['#881337', '#f43f5e', '#fecdd3'] },
  fire_2: { primary: '#9333ea', secondary: '#f3e8ff', border: '#d8b4fe', name: 'Hỏa: Tím Huế', icon: <Zap size={14}/>, chart: ['#581c87', '#a855f7', '#e9d5ff'] },
  earth_1: { primary: '#d97706', secondary: '#fffbeb', border: '#fcd34d', name: 'Thổ: Hổ Phách', icon: <Mountain size={14}/>, chart: ['#78350f', '#f59e0b', '#fde68a'] },
  earth_2: { primary: '#ea580c', secondary: '#fff7ed', border: '#fdba74', name: 'Thổ: Cam Đất', icon: <Mountain size={14}/>, chart: ['#7c2d12', '#f97316', '#fed7aa'] },
};

export const COMMON_TYPOS: Record<string, string> = { 
  'dành': 'giành', 'giành': 'dành', 'truyện': 'chuyện', 'chuyện': 'truyện', 
  'sắp': 'xắp', 'xắp': 'sắp', 'xuất': 'suất', 'suất': 'xuất', 
  'dữ': 'giữ', 'giữ': 'dữ', 'bổ xung': 'bổ sung', 'trân trọng': 'chân trọng', 
  'chân trọng': 'trân trọng' 
};

// Hàm tự động tính năm học dựa trên thời gian thực
const getAutoSchoolYear = () => {
  const date = new Date();
  const month = date.getMonth() + 1; // 1-12
  const year = date.getFullYear();
  
  // Nếu tháng hiện tại >= 8 (Tháng 8), coi như đã sang năm học mới (VD: 8/2024 -> 2024-2025)
  // Nếu tháng < 8, vẫn là năm học cũ (VD: 5/2025 -> 2024-2025)
  if (month >= 8) {
    return `${year}-${year + 1}`;
  } else {
    return `${year - 1}-${year}`;
  }
};

export const DEFAULT_RUBRIC_TEXT = `HỆ THỐNG TIÊU CHÍ ĐÁNH GIÁ & RUBRICS CHI TIẾT THANG ĐIỂM 5

(Thiết kế chuẩn hóa dành cho các dạng văn viết Lớp 4 & Lớp 5 theo Chương trình GDPT 2018)

I. NGUYÊN TẮC PHÂN BỔ ĐIỂM TỔNG QUÁT (THANG ĐIỂM 5,0)

Để đảm bảo tính khách quan và dễ dàng định lượng hóa trong cả chấm thi thủ công lẫn chấm thi tự động bằng AI, điểm số của mọi bài làm (bài văn hoặc đoạn văn) thuộc Khối 4 và Lớp 5 được chia thành hai phần độc lập:

Phần Kỹ thuật & Trình bày (Tối đa 1,0 điểm): Đánh giá chữ viết, quy cách trình bày và chính tả dùng chung cho mọi thể loại bài viết.

Phần Nội dung & Triển khai (Tối đa 4,0 điểm): Đánh giá đặc thù theo từng thể loại văn bản (miêu tả, kể chuyện, viết thư, đoạn văn bày tỏ ý kiến, báo cáo).

Tổng điểm bài viết (S_total) = S_trình_bày + S_nội_dung = 5,0 điểm

II. TIÊU CHÍ TRÌNH BÀY & CHÍNH TẢ (DÙNG CHUNG) — TỐI ĐA 1,0 ĐIỂM

Tiêu chí
Mức độ đạt được
Điểm tối đa
Quy tắc Trigger tự động dành cho AI / Giáo viên

1. Chữ viết & Trình bày
- Đạt tối đa: Chữ viết rõ nét, đều tay, đúng độ cao và khoảng cách quy định; bài làm sạch sẽ, không tẩy xóa cẩu thả.

- Bị trừ điểm: Chữ viết quá xấu, khó đọc, sai độ cao hoặc trình bày nhem nhuốc, tẩy xóa nhiều.

0,5đ

- Trình bày sạch đẹp, đúng mẫu chữ: Đạt 0,5đ.

- Trình bày cẩu thả, tẩy xóa bẩn hoặc sai cỡ chữ: Trừ 0,25đ.

2. Chính tả & Dấu câu
- Đạt tối đa: Không mắc lỗi chính tả; sử dụng đúng các dấu câu (dấu chấm, dấu phẩy, dấu chấm hỏi, dấu chấm cảm).

- Bị trừ điểm: Mắc từ 4 lỗi chính tả trở lên (bao gồm lỗi lẫn lộn âm đầu l/n, ch/tr, vần, thanh điệu hoặc không viết hoa đúng danh từ riêng).

0,5đ

- Số lỗi chính tả Ns <= 3 và không sai cấu trúc câu: Đạt 0,5đ.

- Số lỗi chính tả Ns >= 4: Trừ 0,25đ.

- Mắc lỗi câu không có dấu ngắt nghỉ gây tối nghĩa: Trừ 0,25đ. 

(Lưu ý: Một lỗi chính tả lặp lại nhiều lần chỉ tính là 1 lỗi).

III. TIÊU CHÍ NỘI DUNG & TRIỂN KHAI THEO TỪNG DẠNG BÀI — TỐI ĐA 4,0 ĐIỂM

Dạng 1: Bài văn Miêu tả (Tả cây cối, con vật ở Lớp 4; Tả phong cảnh, người ở Lớp 5)
Yêu cầu trọng tâm: Quan sát tinh tế bằng nhiều giác quan; sử dụng được các hình ảnh so sánh, nhân hóa để khắc họa sinh động đặc điểm và thần thái của đối tượng; bài viết có cảm xúc tự nhiên.

a) Mở bài (0,75 điểm):
Giới thiệu trực diện (trực tiếp) hoặc khéo léo (gián tiếp) đối tượng miêu tả (cảnh vật, con người, cây cối, con vật) và nêu ấn tượng bao quát ban đầu.

b) Thân bài (Tối đa 2,5 điểm):
Tả bao quát (1,0 điểm): Khắc họa diện mạo chung từ các góc độ không gian phù hợp (nhìn từ xa đến khi lại gần, từ cao xuống thấp).
Tả chi tiết (1,0 điểm): Đi sâu miêu tả các đặc điểm nổi bật riêng biệt, sự thay đổi theo thời gian hoặc hoạt động của con người/con vật. Bắt buộc có ít nhất 1 phép so sánh và 1 phép nhân hóa, sử dụng linh hoạt các từ láy gợi hình, gợi thanh.
Cảm xúc người viết (0,5 điểm): Lồng ghép khéo léo tình cảm yêu mến, chăm sóc hoặc kỷ niệm sâu sắc gắn bó với đối tượng.

c) Kết bài (0,75 điểm):
Nêu cảm nghĩ sâu đậm về đối tượng được tả hoặc bày tỏ mong ước, lời hứa hẹn, thông điệp bảo vệ (chấp nhận kết bài mở rộng hoặc không mở rộng).

Dạng 2: Bài văn Kể chuyện / Kể chuyện sáng tạo (Thuật lại việc đã chứng kiến ở Lớp 4; Kể chuyện sáng tạo đổi ngôi kể/kết thúc ở Lớp 5)
Yêu cầu trọng tâm: Giữ vững cốt truyện gốc, sắp xếp sự việc theo trình tự thời gian/không gian hợp lý; thể hiện sự sáng tạo logic thông qua thay đổi điểm nhìn (ngôi kể), miêu tả tâm lý hoặc bổ sung chi tiết tưởng tượng giàu tính nhân văn.

a) Mở bài (0,75 điểm):
Giới thiệu câu chuyện/sự việc định kể. Nếu kể nhập vai sáng tạo (Lớp 5), học sinh phải xác định và xưng ngôi kể (ví dụ xưng "tôi") nhất quán ngay từ phần mở bài.

b) Thân bài (Tối đa 2,5 điểm):
Diễn biến cốt truyện (1,0 điểm): Kể rõ ràng diễn biến các sự việc chính, có mở đầu, cao trào và giải quyết mâu thuẫn một cách tự nhiên, logic.
Sáng tạo & Tưởng tượng (1,0 điểm): Thêm các chi tiết miêu tả ngoại cảnh, nội tâm nhân vật sinh động hoặc thay đổi đoạn kết mới vô cùng ý nghĩa mà không phá vỡ logic đời sống.
Ngôn từ đối thoại & Biểu cảm (0,5 điểm): Lời thoại nhân vật tự nhiên, câu văn trôi chảy, không lặp từ hoặc lặp các liên từ ("và", "thì", "rồi") liên tục.

c) Kết bài (0,75 điểm):
Nêu bật được ý nghĩa giáo dục, bài học nhận thức rút ra từ câu chuyện hoặc bộc lộ suy nghĩ cá nhân sâu sắc sau khi câu chuyện khép lại.

Dạng 3: Viết Đoạn văn bày tỏ ý kiến / Đoạn văn biểu cảm (Bày tỏ tình cảm về nhân vật ở Lớp 4; Biểu cảm về bài thơ, hiện tượng ở Lớp 5)
Yêu cầu trọng tâm: Đoạn văn mạch lạc, đúng quy cách (không xuống dòng giữa đoạn); nêu rõ chủ kiến/cảm xúc bao trùm; sử dụng lý lẽ logic và dẫn chứng thuyết phục từ văn bản học tập hoặc đời sống thực tế.

a) Mở đoạn (0,75 điểm):
Giới thiệu đối tượng (nhân vật, sự việc, bài thơ) và phát biểu rõ ràng ý kiến cá nhân hoặc cảm xúc chủ đạo bao trùm toàn đoạn văn.

b) Thân đoạn (Tối đa 2,5 điểm):
Trình bày lý lẽ (1,0 điểm): Đưa ra các lập luận logic, lý lẽ sắc bén và thuyết phục để lý giải vì sao bản thân lại có ý kiến/cảm xúc đó.
Phân tích dẫn chứng (1,0 điểm): Chỉ ra các chi tiết, hành động cụ thể của nhân vật hoặc trích dẫn các từ ngữ, hình ảnh thơ đẹp trong tác phẩm để chứng minh cho lý lẽ của mình.
Nghệ thuật & Liên kết (0,5 điểm): Sử dụng hiệu quả các từ ngữ nối, từ chuyển ý giữa các câu (Trước hết, Bên cạnh đó, Hơn nữa, Tóm lại...) giúp đoạn văn kết cấu chặt chẽ.

c) Kết đoạn (0,75 điểm):
Khẳng định lại ý kiến/tình cảm của mình hoặc rút ra thông điệp hành động, liên hệ sâu sắc đến nhận thức của bản thân.

Dạng 4: Viết Thư (Thư thăm hỏi, chúc mừng người thân, bạn bè — Thường gặp ở Lớp 4)
Yêu cầu trọng tâm: Viết đúng thể thức của một bức thư; lời văn ấm áp, chân thành, thể hiện rõ mối quan hệ thân mật hoặc trang trọng giữa người viết và người nhận.

a) Thể thức Đầu thư (0,5 điểm):
Địa điểm, thời gian viết thư (Ví dụ: Yên Cang, ngày 10 tháng 6 năm 2026) và lời xưng hô chào hỏi đầu thư đúng mực, phù hợp với vai vế (Ví dụ: Bà kính yêu!, Nam thân mến!).

b) Thân thư (Tối đa 3,0 điểm):
Thăm hỏi tình hình (1,0 điểm): Hỏi han tinh tế về sức khỏe, công việc, cuộc sống hoặc việc học tập của người nhận thư.
Thông báo tình hình (1,0 điểm): Chia sẻ ngắn gọn, chân thực các tin tức về bản thân, gia đình hoặc kết quả học tập vừa qua để người nhận yên lòng.
Tình cảm & Nguyện vọng (1,0 điểm): Bày tỏ sự nhớ thương, mong mỏi sớm gặp lại hoặc kể về một kỷ niệm nhỏ giữa hai người bằng lời văn giàu cảm xúc.

c) Thể thức Cuối thư (0,5 điểm):
Lời chúc tốt đẹp, lời hứa hẹn quyết tâm học tập, lời chào tạm biệt, chữ ký và họ tên đầy đủ của người viết thư.

Dạng 5: Văn bản Thông tin / Hành chính (Báo cáo công việc, chương trình hoạt động — Thường gặp ở Lớp 5)
Yêu cầu trọng tâm: Trình bày đúng quy cách, ngắn gọn, súc tích; thông tin chính xác, khách quan; không lồng ghép tình cảm cá nhân thái quá; có tính thực tiễn cao.

a) Thể thức hành chính chuẩn (1,0 điểm):
Có đầy đủ Tiêu đề báo cáo, nơi nhận (Người nhận), người báo cáo (Người viết), ngày tháng năm báo cáo.
Sử dụng các ký hiệu phân mục rõ ràng (1, 2, 3 hoặc a, b, c), các gạch đầu dòng khoa học; căn lề ngay ngắn.

b) Nội dung thông tin (Tối đa 3,0 điểm):
Tính chuẩn xác & Logic (1,5 điểm): Số liệu thống kê trung thực; phân công nhiệm vụ cụ thể, rõ ràng cho từng cá nhân, tổ chức; thời gian tiến hành khả thi.
Ngôn ngữ súc tích (1,5 điểm): Văn phong trang trọng, ngắn gọn, dễ hiểu; tuyệt đối không sử dụng các từ ngữ biểu cảm thái quá hay kể lể dông dài.

IV. QUY TẮC CỘNG/TRỪ ĐIỂM TỰ ĐỘNG KHỚP VỚI THANG ĐIỂM 5

(Thuật toán tối ưu hóa dành cho các kỹ sư phát triển phần mềm TRỢ LÍ CHẤM BÀI MÔN TIẾNG VIỆT)

Để không bị trừ điểm quá nặng trên thang điểm nhỏ (5,0đ), hệ thống chấm bài tự động cần áp dụng quy tắc phạt lỗi có biên độ hẹp:

Lỗi chính tả đơn lẻ: Mỗi lỗi chính tả (Ns) bị trừ 0,05đ thay vì 0,25đ của thang điểm 10.

Công thức tính điểm Trình bày & Chính tả tự động (S_trình_bày):
S_trình_bày = max(0 ; 1,0 - Ns * 0,05 - Nd * 0,1)

(Trong đó Ns là số lỗi chính tả độc nhất, Nd là số câu sai ngữ pháp nặng hoặc thiếu dấu câu).

Điểm thưởng sáng tạo: Điểm thưởng không được vượt quá tối đa phần nội dung (4,0đ), nhưng giáo viên có thể chủ động cộng từ 0,25đ đến 0,5đ vào tiêu chí sáng tạo nếu bài văn có mở bài gián tiếp và kết bài mở rộng xuất sắc.`;

export const DEFAULT_CONFIG = {
  teacherName: 'Cô Nguyễn Lương',
  schoolName: 'TIỂU HỌC YÊN CANG',
  schoolYear: getAutoSchoolYear(), // Tự động cập nhật
  competitionName: 'SÁNG TẠO - AI - TRONG GIÁO DỤC',
  provinceName: 'ĐIỆN BIÊN',
  theme: 'fire_2'
};