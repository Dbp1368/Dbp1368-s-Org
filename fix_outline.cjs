const fs = require('fs');
let content = fs.readFileSync('build_curriculum.js', 'utf8');

const injection = `
curriculums.forEach(c => {
  if (c.genre.includes('cây cối, con vật')) {
    c.detailed_outline = "1. Mở bài:\\n- Giới thiệu chung về cây/con vật định tả (Tên, hoàn cảnh nhìn thấy, ấn tượng ban đầu).\\n\\n2. Thân bài:\\n- Tả bao quát: Hình dáng, kích thước, màu sắc nổi bật.\\n- Tả chi tiết: Các bộ phận quan trọng (lá, hoa, quả / mắt, mũi, đuôi...).\\n- Hoạt động / Cảnh vật xung quanh / Quá trình phát triển.\\n\\n3. Kết bài:\\n- Nêu cảm nghĩ, tình cảm của bản thân.\\n- Ấn tượng đọng lại.";
  } else if (c.genre.includes('Thuật lại một sự việc')) {
    c.detailed_outline = "1. Mở bài:\\n- Giới thiệu sự việc đã tham gia (Tên hoạt động, thời gian, địa điểm, những người tham gia).\\n\\n2. Thân bài:\\n- Diễn biến sự việc theo trình tự thời gian (bắt đầu, diễn biến chính, kết thúc).\\n- Tả chi tiết các hoạt động nổi bật.\\n- Cảm xúc, suy nghĩ trong quá trình tham gia.\\n\\n3. Kết bài:\\n- Kết quả của sự việc.\\n- Nêu cảm nghĩ, bài học rút ra, ấn tượng khó phai.";
  } else if (c.genre.includes('Viết Thư')) {
    c.detailed_outline = "1. Đầu thư:\\n- Địa điểm, thời gian viết thư.\\n- Lời thưa gửi (Kính gửi..., Chào...).\\n\\n2. Thân thư:\\n- Nêu mục đích, lý do viết thư.\\n- Thăm hỏi tình hình người nhận thư.\\n- Thông báo tình hình bản thân.\\n- Bày tỏ tình cảm, suy nghĩ.\\n\\n3. Cuối thư:\\n- Lời chúc, lời hứa hẹn.\\n- Chữ ký và ghi rõ họ tên.";
  } else if (c.genre.includes('nhân vật')) {
    c.detailed_outline = "1. Mở đoạn:\\n- Giới thiệu tên nhân vật, tác phẩm, tác giả.\\n- Nêu ấn tượng chung về nhân vật.\\n\\n2. Thân đoạn:\\n- Phân tích ngoại hình, đặc tính nổi bật của nhân vật.\\n- Phân tích hành động, lời nói, suy nghĩ thể hiện tính cách.\\n- Nêu dẫn chứng từ tác phẩm.\\n\\n3. Kết đoạn:\\n- Khẳng định lại ý nghĩa, thông điệp của nhân vật.\\n- Nêu cảm nghĩ chân thành của người viết.";
  } else if (c.genre.toLowerCase().includes('tả phong cảnh') || c.genre.toLowerCase().includes('tả người')) {
    c.detailed_outline = "1. Mở bài:\\n- Giới thiệu chung về cảnh vật/người định tả.\\n\\n2. Thân bài:\\n- Tả bao quát toàn cảnh/diện mạo chung.\\n- Tả chi tiết từng phần của cảnh theo trình tự không gian (xa-gần, trên-dưới) / tả chi tiết ngoại hình, hoạt động của người.\\n- Tả sự thay đổi, hoạt động của con người, sự vật trong cảnh.\\n\\n3. Kết bài:\\n- Nêu cảm nhận, tình cảm yêu mến với cảnh vật/con người.";
  } else if (c.genre.includes('sáng tạo')) {
    c.detailed_outline = "1. Mở bài:\\n- Giới thiệu không gian, thời gian, sự việc mở đầu câu chuyện.\\n- Có thể dùng cách mở bài gián tiếp cuốn hút.\\n\\n2. Thân bài:\\n- Kể lại diễn biến câu chuyện với những chi tiết sáng tạo mới mẻ.\\n- Xây dựng tình huống, cao trào, thắt nút và mở nút.\\n- Thay đổi góc nhìn, thêm thắt nhân vật hoặc cái kết bất ngờ.\\n\\n3. Kết bài:\\n- Đóng lại câu chuyện, nêu bài học / ý nghĩa.\\n- Để lại dư âm trong lòng người đọc.";
  } else if (c.genre.includes('bày tỏ ý kiến')) {
    c.detailed_outline = "1. Mở đoạn:\\n- Dẫn dắt, giới thiệu hiện tượng, vấn đề xã hội cần bàn luận.\\n- Nêu rõ quan điểm (đồng tình / phản đối).\\n\\n2. Thân đoạn:\\n- Giải thích vấn đề.\\n- Phân tích nguyên nhân, biểu hiện của hiện tượng.\\n- Nêu lý lẽ và dẫn chứng thực tiễn.\\n- Đánh giá, phản biện lại vấn đề.\\n\\n3. Kết đoạn:\\n- Khẳng định lại quan điểm.\\n- Rút ra bài học nhận thức và hành động.";
  } else if (c.genre.includes('báo cáo')) {
    c.detailed_outline = "1. Tiêu đề và Thủ tục:\\n- Quốc hiệu, Tiêu ngữ, Tên báo cáo.\\n- Kính gửi.\\n\\n2. Nội dung báo cáo:\\n- Thời gian, địa điểm, thành phần tham gia.\\n- Số liệu, kết quả công việc đã thực hiện.\\n- Đánh giá ưu điểm, khuyết điểm.\\n\\n3. Đề xuất & Kết thúc:\\n- Đề xuất phương hướng, kế hoạch tiếp theo.\\n- Chữ ký, họ tên người báo cáo.";
  } else {
    c.detailed_outline = "1. Mở bài (Mở đoạn)\\n- Giới thiệu vấn đề/đối tượng.\\n\\n2. Thân bài (Thân đoạn)\\n- Triển khai các ý chính.\\n- Phân tích chi tiết.\\n\\n3. Kết bài (Kết đoạn)\\n- Tổng kết, nêu cảm nghĩ.";
  }
});
`;

content = content.replace(/curriculums\.forEach\(c => \{[\s\S]*?\}\);\n/, '');
content = content.replace("const content = `export interface RubricLevel {", injection + "\nconst content = `export interface RubricLevel {");
fs.writeFileSync('build_curriculum.js', content, 'utf8');
