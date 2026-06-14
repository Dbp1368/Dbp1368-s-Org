import React from "react";

export const GeneralRubricTable: React.FC = () => {
  return (
    <div className="mt-2 p-0 bg-white border border-gray-200 rounded-lg overflow-hidden relative shadow-sm">
      <div className="bg-gray-50 p-3 border-b border-gray-200 flex justify-between items-center">
        <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest">
          TIÊU CHÍ TRÌNH BÀY & CHÍNH TẢ (DÙNG CHUNG) — TỐI ĐA 1,0 ĐIỂM
        </h4>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-xs text-left border-collapse text-gray-700">
          <thead className="bg-gray-100 border-b border-gray-300">
            <tr>
              <th className="p-3 border-r border-gray-300 font-bold text-gray-900 w-[15%] uppercase text-[11px]">
                Tiêu chí
              </th>
              <th className="p-3 border-r border-gray-300 font-bold text-gray-900 w-[40%] uppercase text-[11px]">
                Mức độ đạt được
              </th>
              <th className="p-3 border-r border-gray-300 font-bold text-gray-900 w-[10%] text-center uppercase text-[11px]">
                Điểm tối đa
              </th>
              <th className="p-3 font-bold text-gray-900 w-[35%] uppercase text-[11px]">
                Quy tắc Trigger tự động dành cho AI / Giáo viên
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            <tr className="hover:bg-gray-50 transition-colors">
              <td className="p-3 border-r border-gray-200 font-bold text-gray-900 align-top bg-gray-50/50">
                1. Chữ viết & Trình bày
              </td>
              <td className="p-3 border-r border-gray-200 text-gray-700 align-top leading-relaxed space-y-3">
                <p>
                  <strong className="text-gray-900">- Đạt tối đa:</strong> Chữ
                  viết rõ nét, đều tay, đúng độ cao và khoảng cách quy định; bài
                  làm sạch sẽ, không tẩy xóa cẩu thả.
                </p>
                <p>
                  <strong className="text-gray-900">- Bị trừ điểm:</strong> Chữ
                  viết quá xấu, khó đọc, sai độ cao hoặc trình bày nhem nhuốc,
                  tẩy xóa nhiều.
                </p>
              </td>
              <td className="p-3 border-r border-gray-200 align-top font-bold text-center text-gray-900">
                0,5đ
              </td>
              <td className="p-3 text-gray-700 align-top leading-relaxed space-y-3">
                <p>- Trình bày sạch đẹp, đúng mẫu chữ: Đạt 0,5đ.</p>
                <p>
                  - Trình bày cẩu thả, tẩy xóa bẩn hoặc sai cỡ chữ: Trừ 0,25đ.
                </p>
              </td>
            </tr>
            <tr className="hover:bg-gray-50 transition-colors">
              <td className="p-3 border-r border-gray-200 font-bold text-gray-900 align-top bg-gray-50/50">
                2. Chính tả & Dấu câu
              </td>
              <td className="p-3 border-r border-gray-200 text-gray-700 align-top leading-relaxed space-y-3">
                <p>
                  <strong className="text-gray-900">- Đạt tối đa:</strong> Không
                  mắc lỗi chính tả; sử dụng đúng các dấu câu (dấu chấm, dấu
                  phẩy, dấu chấm hỏi, dấu chấm cảm).
                </p>
                <p>
                  <strong className="text-gray-900">- Bị trừ điểm:</strong> Mắc
                  từ 4 lỗi chính tả trở lên (bao gồm lỗi lẫn lộn âm đầu{" "}
                  <em className="italic text-gray-500 font-serif">
                    l/n, ch/tr
                  </em>
                  , vần, thanh điệu hoặc không viết hoa đúng danh từ riêng).
                </p>
              </td>
              <td className="p-3 border-r border-gray-200 align-top font-bold text-center text-gray-900">
                0,5đ
              </td>
              <td className="p-3 text-gray-700 align-top leading-relaxed space-y-3">
                <p>
                  - Số lỗi chính tả N<sub className="text-[9px]">s</sub> &le; 3
                  và không sai cấu trúc câu: Đạt 0,5đ.
                </p>
                <p>
                  - Số lỗi chính tả N<sub className="text-[9px]">s</sub> &ge; 4:
                  Trừ 0,25đ.
                </p>
                <p>
                  - Mắc lỗi câu không có dấu ngắt nghỉ gây tối nghĩa: Trừ 0,25đ.
                </p>
                <p className="italic text-gray-500 mt-4 leading-normal">
                  (Lưu ý: Một lỗi chính tả lặp lại nhiều lần chỉ tính là 1 lỗi).
                </p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
