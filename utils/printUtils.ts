
import { SavedRecord, ThemeConfig } from '../types';
import { THEMES } from '../constants';

export const handlePrintReport = (
  savedEvaluations: SavedRecord[],
  studentClass: string,
  schoolName: string,
  schoolYear: string,
  teacherName: string,
  currentThemeKey: string
) => {
  if (savedEvaluations.length === 0) return;
  
  const currentTheme = THEMES[currentThemeKey];
  const printWindow = window.open('', '', 'width=1200,height=900');
  if (!printWindow) return;

  const tableRows = savedEvaluations.map((rec, index) => {
      const fb = rec.result.teacher_feedback;
      const isPeriodic = rec.result.assessmentType === 'periodic';
      const score = (isPeriodic && rec.result.scores) ? `<span style="font-weight:bold; color:${currentTheme.primary}">${rec.result.scores.total}</span>` : '-';
      return `<tr><td style="text-align:center">${index + 1}</td><td>${rec.studentName}</td><td>${rec.assignmentTopic}</td><td style="text-align:center">${score}</td><td style="text-align:center">${fb.level}</td><td>${fb.praise}</td><td>${fb.improvement}</td></tr>`;
  }).join('');

  const themeColor = currentTheme.primary;
  
  const htmlContent = `<!DOCTYPE html><html><head><title>Báo Cáo Tổng Hợp</title><link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap" rel="stylesheet"><style>@media print { body { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; } @page { size: A4 landscape; margin: 1cm; } } body { font-family: 'Roboto', sans-serif; padding: 20px; font-size: 14pt; } h1 { color: ${themeColor}; text-align: center; margin: 5px 0; font-size: 24px; text-transform: uppercase; } h2 { text-align: center; margin: 5px 0; color: #555; } table { width: 100%; border-collapse: collapse; margin-top: 20px; } th, td { border: 1px solid #999; padding: 8px; text-align: left; vertical-align: top; font-size: 13pt; } th { background-color: ${currentTheme.secondary}; color: ${themeColor}; text-align: center; font-weight: bold; border-bottom: 2px solid ${themeColor}; }</style></head><body><h1>${studentClass ? `Lớp: ${studentClass}` : 'DANH SÁCH LỚP'} - BÁO CÁO TỔNG HỢP</h1><h2>${schoolName} - Năm học: ${schoolYear}</h2><table><thead><tr><th width="5%">STT</th><th width="15%">Họ và tên</th><th width="15%">Đề bài</th><th width="5%">Điểm</th><th width="10%">Mức độ</th><th width="25%">Điểm sáng</th><th width="25%">Cần cố gắng</th></tr></thead><tbody>${tableRows}</tbody></table><div style="margin-top: 30px; text-align: right; margin-right: 50px;"><p>Giáo viên</p><br/><br/><strong>${teacherName}</strong></div><script>window.onload=function(){window.print()}</script></body></html>`;
  
  printWindow.document.write(htmlContent);
  printWindow.document.close();
};

export const handlePrintReceipt = (
  result: SavedRecord['result'],
  studentName: string,
  studentClass: string,
  schoolLogo: string | null,
  schoolName: string,
  schoolYear: string,
  assignmentTopic: string,
  teacherName: string,
  currentThemeKey: string,
  ecoPrintMode: boolean
) => {
  if (!result) return;
  const date = new Date().toLocaleDateString('vi-VN');
  const essayText = result.original_text || result.corrected_text || "";
  const essayDisplay = essayText
    .replace(/<comment-tag.*?text="(.*?)".*?>(.*?)<\/comment-tag>/g, '<u style="text-decoration: wavy underline red;">$2</u>')
    .replace(/<[^>]*>/g, (match) => match.includes('u style') ? match : '')
    .split('\n')
    .map(line => line.trim() ? `<p style="margin-bottom: 6px; text-indent: 20px; text-align: justify; text-justify: inter-word;">${line}</p>` : '')
    .join('');
  
  const printWindow = window.open('', '', 'width=1000,height=900');
  if (!printWindow) return;

  const currentTheme = THEMES[currentThemeKey];
  const logoHtml = schoolLogo ? `<img src="${schoolLogo}" style="height: 60px; display: block; margin: 0 auto 10px auto;" alt="Logo"/>` : `<h1>${schoolName}</h1>`;
  
  const themeColor = ecoPrintMode ? 'black' : currentTheme.primary;
  const themeBg = ecoPrintMode ? 'white' : currentTheme.secondary;
  
  const ecoCSS = ecoPrintMode ? `body { background: white !important; color: black !important; } .page { box-shadow: none !important; border: 1px solid #ddd !important; } .info-box, th, .feedback-box, .score-box, .criteria-header { background-color: white !important; border: 1px solid #000 !important; color: black !important; } .header h1, .header h2, .section-title, .feedback-title { color: black !important; } .score-total { color: black !important; }` : '';
  
  const isPeriodic = result.assessmentType === 'periodic';
  
  // TITLE LOGIC
  const titleText = isPeriodic 
    ? `PHIẾU ĐÁNH GIÁ KẾT QUẢ HỌC TẬP${result.assessmentPeriod ? ` - ${result.assessmentPeriod.toUpperCase()}` : ''}`
    : "PHIẾU ĐÁNH GIÁ THƯỜNG XUYÊN";

  let scoreHtml = '';
  if (isPeriodic && result.scores && result.scores.total > 0) {
      scoreHtml = `
      <div class="score-box">
          <div class="score-item"><div>NỘI DUNG</div><b>${result.scores.intro + result.scores.body}</b></div>
          <div class="score-item"><div>KỸ NĂNG</div><b>${result.scores.conclusion}</b></div>
          <div class="score-item"><div>SÁNG TẠO</div><b>${result.scores.presentation}</b></div>
          <div class="score-item total"><div style="font-size: 10pt;">TỔNG ĐIỂM</div><b class="score-total">${result.scores.total}</b></div>
      </div>
      `;
  }

  const htmlContent = `
    <!DOCTYPE html><html><head><title>Phiếu Nhận Xét - ${studentName}</title><link href="https://fonts.googleapis.com/css2?family=Roboto+Slab:wght@400;700&family=Playfair+Display:ital,wght@0,700;1,400&family=Roboto+Mono:wght@400;700&display=swap" rel="stylesheet"><style>@page { size: A4; margin: 1cm 2cm; } @media print { body { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; margin: 0; padding: 0; background: white; } @page { margin-bottom: 0; } } body { font-family: "Times New Roman", serif; background: #525659; margin: 0; padding: 20px; display: flex; flex-direction: column; align-items: center; font-size: 14pt; } 
    .document-container { width: 210mm; min-height: 297mm; background: white; padding: 1.5cm 2cm; margin-bottom: 20px; box-shadow: 0 0 15px rgba(0,0,0,0.2); overflow: visible; position: relative; } 
    .header { text-align: center; margin-bottom: 20px; } .header h1 { color: ${themeColor}; font-size: 18pt; margin: 0; text-transform: uppercase; font-weight: 700; } .header h2 { color: ${themeColor}; font-family: 'Playfair Display', serif; font-size: 22pt; font-weight: bold; margin: 5px 0; text-transform: uppercase; } .header .sub { font-size: 11pt; font-style: italic; color: #7f8c8d; } 
    .info-box { display: flex; justify-content: space-between; background-color: ${themeBg}; padding: 8px 15px; border-radius: 6px; border-left: 4px solid ${themeColor}; margin-bottom: 15px; font-size: 14pt; } .info-box span { font-weight: bold; color: #2c3e50; } 
    .section-title { color: ${themeColor}; font-weight: bold; font-size: 14pt; text-transform: uppercase; margin-top: 20px; margin-bottom: 8px; border-bottom: 1px solid #bdc3c7; padding-bottom: 4px; font-family: 'Roboto Slab', serif; } 
    .content-box { text-align: justify; text-justify: inter-word; font-size: 14pt; line-height: 1.5; padding: 10px; background: #fff; border: 1px solid #eee; border-radius: 4px; margin-bottom: 15px; } 
    
    /* RUBRIC TABLE STYLING - UPDATED WIDTHS */
    table { width: 100%; border-collapse: collapse; margin-top: 5px; } 
    th, td { border: 1px solid #bdc3c7; padding: 8px; vertical-align: top; font-size: 14pt; } 
    th { background-color: ${themeBg}; color: ${themeColor}; text-align: left; font-weight: bold; text-transform: uppercase; font-size: 12pt; }
    .criteria-cell { font-weight: bold; width: 33%; background-color: #f9f9f9; } /* 1/3 Width */
    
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

    .clearfix::after { content: ""; clear: both; display: table; } 
    ${ecoCSS}
    </style></head><body>
      <div class="document-container clearfix">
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
          ${isPeriodic ? scoreHtml : ''}

          <table>
            <thead>
                <tr>
                    <th>Tiêu chí đánh giá</th>
                    <th>Nhận xét chi tiết & Góp ý</th>
                </tr>
            </thead>
            <tbody>
                ${result.evaluation_table.map((row: any) => `
                <tr>
                    <td class="criteria-cell">${row.criteria}</td>
                    <td>
                        <div style="margin-bottom: 4px;">${row.remark}</div>
                        <div style="font-style:italic; color:#666; font-size: 13pt;">👉 Gợi ý: ${row.suggestion}</div>
                    </td>
                </tr>`).join('')}
            </tbody>
          </table>
          
          <div class="feedback-box">
              <div class="feedback-title">NHẬN XÉT CỦA GIÁO VIÊN</div>
              <p><b>Tổng quan:</b> ${result.teacher_feedback.general_comment || '...'}</p>
              <p>🌟 <b>Điểm sáng:</b> ${result.teacher_feedback.praise}</p>
              <p>🌱 <b>Góc bồi dưỡng:</b> ${result.teacher_feedback.improvement}</p>
              
              ${result.teacher_feedback.handwriting_comment ? `<p style="margin-top: 8px; border-top: 1px dashed #ccc; padding-top: 5px;">✍️ <b>Chữ viết:</b> ${result.teacher_feedback.handwriting_comment}</p>` : ''}

              <div class="signature-section">
                  <div>
                      <b>Đánh giá chung:</b> 
                      <span class="level-badge">${result.teacher_feedback.level}</span>
                  </div>
                  <div style="text-align: center; margin-right: 20px;">
                      <div style="margin-bottom: 40px; font-style: italic; font-size: 12pt;">Giáo viên chấm bài</div>
                      <b style="text-transform: uppercase; font-size: 14pt;">${teacherName}</b>
                  </div>
              </div>
          </div>

          <div class="copyright-footer">
              <span class="copyright-item">Tác giả: <strong>NGUYỄN THỊ HUYỀN LƯƠNG</strong></span> •
              <span class="copyright-item">Email: <strong>nguyenluong@moet.edu.vn</strong></span> •
              <span class="copyright-item">Hotline: <strong>091 696 3688</strong></span>
          </div>
      </div>
      <script>window.onload=function(){window.print()}</script>
    </body></html>`;
  
  printWindow.document.write(htmlContent);
  printWindow.document.close();
};
