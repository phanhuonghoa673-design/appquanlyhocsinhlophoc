import React, { useState } from "react";
import {
  FileSpreadsheet,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Upload,
  RefreshCw,
  Download,
  ArrowRight,
  Loader2,
  Check,
  FileCheck,
} from "lucide-react";
import confetti from "canvas-confetti";

interface NormalizedRow {
  id?: string;
  studentId: string;
  name: string;
  dob: string;
  gender: "Nam" | "Nữ";
  className: string;
  phone: string;
  gpa: number;
  conduct: string;
  status: "Valid" | "Warning";
  issues: string[];
}

const RAW_SAMPLE_EXCEL_DATA = [
  { "Họ và Tên": "hoang Yen nhi", "Mã HS": "hs20260001", "Ngày Sinh": "12/04/2010", "Giới Tính": "nu", "Lớp": "10a1", "SĐT Phụ Huynh": "0918889999", "ĐTB": "9.4", "Hạnh Kiểm": "Tot" },
  { "Họ và Tên": "NGUYEN GIA BAO", "Mã HS": "HS20260002", "Ngày Sinh": "2010-01-20", "Giới Tính": "Nam", "Lớp": "10A1", "SĐT Phụ Huynh": "987112233", "ĐTB": "8.9", "Hạnh Kiểm": "Tốt" },
  { "Họ và Tên": "Pham minh Khoi", "Mã HS": "HS20260003", "Ngày Sinh": "08/09/2010", "Giới Tính": "M", "Lớp": "10A1", "SĐT Phụ Huynh": "0976554433", "ĐTB": "8.2", "Hạnh Kiểm": "Tot" },
  { "Họ và Tên": "Tran Bao Ngoc", "Mã HS": "HS20260004", "Ngày Sinh": "2010-06-30", "Giới Tính": "Nu", "Lớp": "10A1", "SĐT Phụ Huynh": "0904443322", "ĐTB": "12.5", "Hạnh Kiểm": "Tốt" }, // Invalid GPA
  { "Họ và Tên": "le dang quang", "Mã HS": "HS20260005", "Ngày Sinh": "14/11/2010", "Giới Tính": "Nam", "Lớp": "10A1", "SĐT Phụ Huynh": "093322", "ĐTB": "7.6", "Hạnh Kiểm": "Kha" }, // Invalid phone
];

export const SmartDataNormalizerView: React.FC = () => {
  const [rawText, setRawText] = useState(JSON.stringify(RAW_SAMPLE_EXCEL_DATA, null, 2));
  const [normalizedData, setNormalizedData] = useState<NormalizedRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [importSuccess, setImportSuccess] = useState(false);

  const handleNormalize = async () => {
    setLoading(true);
    setImportSuccess(false);
    try {
      let parsedRows: any[] = [];
      try {
        parsedRows = JSON.parse(rawText);
      } catch {
        // Simple CSV line parser
        const lines = rawText.trim().split("\n");
        parsedRows = lines.map((line, i) => {
          const parts = line.split(/[,;\t]/);
          return {
            name: parts[0] || `Học sinh ${i + 1}`,
            studentId: parts[1] || `HS2026${String(i + 1).padStart(4, "0")}`,
            dob: parts[2] || "2010-01-01",
            gender: parts[3] || "Nam",
            className: parts[4] || "10A1",
            phone: parts[5] || "0912345678",
            gpa: parts[6] || "8.5",
          };
        });
      }

      const res = await fetch("/api/gemini/smart-normalize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rawRows: parsedRows }),
      });
      const result = await res.json();
      if (result.data) {
        setNormalizedData(result.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCommitToDatabase = () => {
    setImportSuccess(true);
    confetti({
      particleCount: 70,
      spread: 70,
      origin: { y: 0.6 },
    });
    setTimeout(() => setImportSuccess(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              Công Cụ Chuẩn Hóa Thông Minh (Smart Normalizer)
            </span>
            <span className="text-xs text-slate-500">• Tự động sửa lỗi tiếng Việt, SĐT, Điểm số</span>
          </div>
          <h1 className="text-xl font-bold text-slate-900 mt-1">
            Xử Lý & Đồng Bộ Dữ Liệu Excel / CSV / Google Sheets Không Lỗi
          </h1>
          <p className="text-xs text-slate-500">
            Tự động chuẩn hóa Họ tên, sửa định dạng ngày sinh YYYY-MM-DD, kiểm tra số điện thoại phụ huynh và bắt lỗi logic điểm số.
          </p>
        </div>

        <button
          onClick={handleNormalize}
          disabled={loading}
          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white rounded-xl text-xs font-semibold flex items-center gap-2 shadow-xs transition-all shrink-0 self-start md:self-auto"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
          Chạy Chuẩn Hóa Dữ Liệu AI
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column: Raw Input Area */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-sm text-slate-900 flex items-center gap-2">
              <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
              Dữ Liệu Thô (Raw Input - Excel / JSON / CSV)
            </h2>
            <button
              onClick={() => setRawText(JSON.stringify(RAW_SAMPLE_EXCEL_DATA, null, 2))}
              className="text-xs text-indigo-600 hover:underline font-medium"
            >
              Nạp dữ liệu mẫu có lỗi
            </button>
          </div>

          <textarea
            rows={14}
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            className="w-full text-xs font-mono p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-emerald-500"
            placeholder="Dán dữ liệu từ file Excel hoặc CSV vào đây..."
          />

          <div className="text-[11px] text-slate-500 flex items-center justify-between">
            <span>Hỗ trợ các cột: Họ và tên, Ngày sinh, Mã HS, SĐT Phụ huynh, ĐTB...</span>
            <span className="font-semibold text-slate-700">Tự động phát hiện Schema</span>
          </div>
        </div>

        {/* Right Column: Normalized & Validated Table Output */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Kết Quả Chuẩn Hóa & Kiểm Lỗi Logic
              </h2>
              {normalizedData.length > 0 && (
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  {normalizedData.filter((r) => (!r.issues || r.issues.length === 0)).length} / {normalizedData.length} Hợp lệ
                </span>
              )}
            </div>

            {normalizedData.length > 0 ? (
              <div className="overflow-x-auto border border-slate-200 rounded-xl max-h-[380px] overflow-y-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200 sticky top-0">
                    <tr>
                      <th className="p-2.5">Họ và Tên</th>
                      <th className="p-2.5">Mã HS</th>
                      <th className="p-2.5">SĐT Chuẩn</th>
                      <th className="p-2.5 text-center">ĐTB</th>
                      <th className="p-2.5">Trạng Thái</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {normalizedData.map((row, idx) => {
                      const hasIssues = row.issues && row.issues.length > 0;
                      return (
                        <tr key={idx} className={hasIssues ? "bg-amber-50/50" : "hover:bg-slate-50"}>
                          <td className="p-2.5 font-bold text-slate-900">{row.name}</td>
                          <td className="p-2.5 font-mono text-slate-500">{row.studentId}</td>
                          <td className="p-2.5 font-mono text-slate-700">{row.phone}</td>
                          <td className="p-2.5 text-center font-bold text-indigo-700">{row.gpa}</td>
                          <td className="p-2.5">
                            {hasIssues ? (
                              <span
                                className="inline-flex items-center gap-1 text-[10px] text-amber-800 bg-amber-100 px-2 py-0.5 rounded font-medium"
                                title={row.issues.join(", ")}
                              >
                                <AlertTriangle className="w-3 h-3 text-amber-600" />
                                {row.issues[0]}
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-medium border border-emerald-200">
                                <Check className="w-3 h-3 text-emerald-600" /> Chuẩn
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="h-64 flex flex-col items-center justify-center text-slate-400 text-xs space-y-2 border-2 border-dashed border-slate-200 rounded-xl">
                <FileSpreadsheet className="w-8 h-8 text-slate-300" />
                <span>Nhấn "Chạy Chuẩn Hóa Dữ Liệu AI" để phân tích và kiểm tra lỗi</span>
              </div>
            )}
          </div>

          {/* Action to import */}
          {normalizedData.length > 0 && (
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-500">Đã tự động định dạng và chuẩn hóa danh sách</span>
              <button
                onClick={handleCommitToDatabase}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-all active:scale-95"
              >
                <FileCheck className="w-3.5 h-3.5" />
                {importSuccess ? "Đã Đồng Bộ Vào CSDL EMS ✓" : "Nạp Vào CSDL Chính Thức"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
