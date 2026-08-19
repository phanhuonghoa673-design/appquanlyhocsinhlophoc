import React, { useState } from "react";
import {
  FileCheck,
  X,
  Printer,
  Download,
  CheckCircle2,
  FileSpreadsheet,
  Building2,
  Award,
} from "lucide-react";
import { Student, ClassRoom } from "../../types/ems";

interface MoetReportExporterModalProps {
  isOpen: boolean;
  onClose: () => void;
  classes: ClassRoom[];
  students: Student[];
}

export const MoetReportExporterModal: React.FC<MoetReportExporterModalProps> = ({
  isOpen,
  onClose,
  classes,
  students,
}) => {
  const [circular, setCircular] = useState<"tt22" | "tt58" | "emis">("tt22");
  const [selectedClass, setSelectedClass] = useState<string>("ALL");
  const [downloaded, setDownloaded] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadCSV = () => {
    const csvHeader = "Mã HS,Họ và Tên,Lớp,Ngày Sinh,Giới Tính,ĐTB Học Tập,Hạnh Kiểm,Tỉ Lệ Chuyên Cần,Xếp Loại Thông Tư 22\n";
    const csvRows = students
      .map((s) => {
        const rank = s.gpa >= 9.0 ? "Xuất sắc" : s.gpa >= 8.0 ? "Giỏi" : s.gpa >= 6.5 ? "Đạt" : "Chưa đạt";
        return `"${s.studentId}","${s.name}","${s.className}","${s.dob}","${s.gender}",${s.gpa},"${s.conduct}",${s.attendanceRate}%,"${rank}"`;
      })
      .join("\n");

    const blob = new Blob([`\uFEFF${csvHeader}${csvRows}`], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Bao_Cao_Chuan_Bo_Giao_Duc_${circular.toUpperCase()}_2026.csv`;
    a.click();
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-3xl w-full shadow-2xl border border-slate-200 overflow-hidden my-8">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center">
              <FileCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-base text-white">Xuất Báo Cáo Chuẩn Bộ Giáo Dục & Đào Tạo</h2>
              <p className="text-xs text-slate-300">Tương thích CSDL ngành EMIS & Thông tư 22/2021/TT-BGDĐT</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Configuration Toolbar */}
        <div className="bg-slate-50 p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <label className="font-bold text-slate-700">Mẫu Báo Cáo:</label>
            <select
              value={circular}
              onChange={(e) => setCircular(e.target.value as any)}
              className="bg-white border border-slate-200 rounded-lg px-3 py-1.5 font-medium text-slate-800 focus:outline-indigo-500"
            >
              <option value="tt22">Thông tư 22/2021/TT-BGDĐT (Đánh giá học sinh THPT)</option>
              <option value="tt58">Thông tư 58/2011/TT-BGDĐT (Học lực & Hạnh kiểm)</option>
              <option value="emis">Chuẩn Đồng Bộ CSDL Quốc Gia EMIS</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadCSV}
              className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold flex items-center gap-1.5 shadow-xs transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              {downloaded ? "Đã Tải CSV ✓" : "Xuất File CSV / Excel"}
            </button>
            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-900 text-white rounded-lg font-semibold flex items-center gap-1.5 shadow-xs transition-all"
            >
              <Printer className="w-3.5 h-3.5" /> In Báo Cáo
            </button>
          </div>
        </div>

        {/* Printable Official Document Preview */}
        <div className="p-6 sm:p-8 space-y-6 text-xs text-slate-900 bg-white" id="printable-moet-report">
          {/* Official Document Header */}
          <div className="flex justify-between items-start text-center border-b pb-4 border-slate-200">
            <div>
              <div className="font-bold uppercase tracking-wider text-[11px]">SỞ GIÁO DỤC VÀ ĐÀO TẠO TP. HÀ NỘI</div>
              <div className="font-bold text-xs uppercase text-indigo-950">TRƯỜNG THPT CHUYÊN QUỐC GIA EDUCLOUD</div>
              <div className="text-[10px] text-slate-500">Mã trường: 010042 • Năm học: 2025 - 2026</div>
            </div>
            <div>
              <div className="font-bold uppercase tracking-wider text-[11px]">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</div>
              <div className="font-bold text-xs">Độc lập - Tự do - Hạnh phúc</div>
              <div className="text-[10px] text-slate-500 italic mt-1">Hà Nội, ngày 19 tháng 08 năm 2026</div>
            </div>
          </div>

          {/* Title */}
          <div className="text-center space-y-1">
            <h1 className="text-base font-extrabold uppercase text-slate-900 tracking-wide">
              BÁO CÁO TỔNG KẾT KẾT QUẢ RÈN LUYỆN VÀ HỌC TẬP HỌC KỲ I
            </h1>
            <p className="text-[11px] text-slate-600 italic">
              (Ban hành theo Thông tư số 22/2021/TT-BGDĐT ngày 20/07/2021 của Bộ trưởng Bộ Giáo dục và Đào tạo)
            </p>
          </div>

          {/* Summary Table */}
          <div className="border border-slate-300 rounded-xl overflow-hidden">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-100 font-bold text-slate-800 border-b border-slate-300">
                <tr>
                  <th className="p-2.5 border-r border-slate-300">STT</th>
                  <th className="p-2.5 border-r border-slate-300">Mã HS</th>
                  <th className="p-2.5 border-r border-slate-300">Họ và Tên</th>
                  <th className="p-2.5 border-r border-slate-300">Lớp</th>
                  <th className="p-2.5 text-center border-r border-slate-300">ĐTB Học Tập</th>
                  <th className="p-2.5 text-center border-r border-slate-300">Kết Quả Rèn Luyện</th>
                  <th className="p-2.5 text-center font-bold text-indigo-900">Mức Đánh Giá (TT22)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {students.map((stu, i) => {
                  const evalLevel = stu.gpa >= 9.0 ? "Xuất sắc" : stu.gpa >= 8.0 ? "Giỏi" : stu.gpa >= 6.5 ? "Đạt" : "Chưa đạt";
                  return (
                    <tr key={stu.id}>
                      <td className="p-2 border-r border-slate-200 text-center font-mono">{i + 1}</td>
                      <td className="p-2 border-r border-slate-200 font-mono text-slate-600">{stu.studentId}</td>
                      <td className="p-2 border-r border-slate-200 font-bold">{stu.name}</td>
                      <td className="p-2 border-r border-slate-200 text-center">{stu.className}</td>
                      <td className="p-2 border-r border-slate-200 text-center font-bold">{stu.gpa}</td>
                      <td className="p-2 border-r border-slate-200 text-center">{stu.conduct}</td>
                      <td className="p-2 text-center font-bold text-indigo-700">{evalLevel}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Digital Signature & Certification */}
          <div className="grid grid-cols-2 pt-6 text-center text-xs">
            <div>
              <div className="font-bold uppercase">NGƯỜI LẬP BÁO CÁO</div>
              <div className="text-slate-500 text-[10px]">(Ký và ghi rõ họ tên)</div>
              <div className="mt-12 font-bold text-slate-800">Cô Lê Thị Mai Hương</div>
              <div className="text-[10px] text-slate-400">Giáo viên Chủ nhiệm</div>
            </div>
            <div>
              <div className="font-bold uppercase">HIỆU TRƯỞNG</div>
              <div className="text-slate-500 text-[10px]">(Ký tên và đóng dấu điện tử)</div>
              <div className="mt-12 font-bold text-indigo-900">ThS. Nguyễn Văn Thành</div>
              <div className="text-[10px] text-emerald-600 font-semibold">
                [ĐÃ KÝ SỐ CA-MOET CERTIFIED]
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
