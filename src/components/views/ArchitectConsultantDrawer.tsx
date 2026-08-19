import React, { useState } from "react";
import {
  Sparkles,
  X,
  Send,
  Loader2,
  Copy,
  Check,
  FileCode2,
  ShieldCheck,
  Layers,
  HelpCircle,
  ExternalLink,
  ChevronRight,
  BookOpen,
} from "lucide-react";
import { ARCHITECT_SCENARIOS } from "../../data/mockData";
import { ArchitectConsultationScenario } from "../../types/ems";

interface ArchitectConsultantDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentRole?: string;
}

export const ArchitectConsultantDrawer: React.FC<ArchitectConsultantDrawerProps> = ({
  isOpen,
  onClose,
  currentRole,
}) => {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [selectedScenario, setSelectedScenario] = useState<ArchitectConsultationScenario | null>(
    ARCHITECT_SCENARIOS[0]
  );
  const [consultationHistory, setConsultationHistory] = useState<
    { query: string; response: string; timestamp: string }[]
  >([
    {
      query: "Tư vấn kiến trúc tổng quan hệ thống Cloud-based EMS cho trường phổ thông nhiều cấp học.",
      response: `### 1. Executive Summary
Hệ thống Cloud-based EMS được thiết kế theo kiến trúc Microservices hướng sự kiện (Event-Driven Architecture) đáp ứng quy mô hơn 5,000 người dùng đồng thời (High Concurrency). Nền tảng phân tách rành mạch giữa nghiệp vụ sư phạm, quản trị nhân sự và tương tác gia đình, đạt chuẩn an toàn thông tin cấp độ 3 và tương thích 100% cơ sở dữ liệu EMIS của Bộ GD&ĐT.

### 2. Detailed Implementation
* **Technical Logic:**
  - **API Gateway & Core Services:** Triển khai Nginx Ingress & Node.js Express microservices phân tải trên Google Cloud Run.
  - **Dữ liệu & Đồng bộ:** Firestore & PostgreSQL hỗ trợ Transaction ACID cho sổ điểm, kết hợp Redis Cache cho bảng điểm danh FaceID và bảng xếp hạng Gamification.
  - **Cơ chế Kéo - Thả (Drag & Drop):** Module quản lý cơ cấu lớp học và sơ đồ phòng học cập nhật State Real-time qua WebSocket không làm gián đoạn lịch sử dữ liệu khóa trước.
* **User Interface (UI/UX):**
  - **Ban Giám Hiệu:** Bảng điều khiển Analytics tổng hợp chỉ số tài chính, tỷ lệ chuyên cần theo thời gian thực và biểu đồ chất lượng theo Thông tư 22/27/58.
  - **Giáo Viên Chủ Nhiệm / Bộ Môn:** Sơ đồ lớp thông minh trực quan, bảng điểm nhập nhanh hỗ trợ phím tắt Excel và duyệt học liệu số 1 chạm.
  - **Phụ Huynh & Học Sinh:** Sổ liên lạc điện tử 2 chiều trên Web & Mobile App, nhận thông báo đẩy điểm danh FaceID và bảng thi đua tuần.

### 3. Security & Compliance
- **Xác thực Đa yếu tố (MFA):** Bắt buộc đối với BGH và Quản trị viên qua TOTP / OTP SMS.
- **Phân quyền Theo Vai trò (RBAC):** Mã hóa dữ liệu At-Rest (AES-256) và In-Transit (TLS 1.3). Sổ điểm được số hóa và ký số điện tử (Digital Signature).
- **Tuân thủ Chuẩn Bộ GD&ĐT:** Cấu trúc dữ liệu đáp ứng chuẩn kết nối EMIS ngành giáo dục.

### 4. Actionable Recommendation
1. **Pha 1 (Tháng 1):** Khởi tạo danh mục lớp, số hóa sơ đồ phòng học và kích hoạt công cụ Smart Data Normalizer để làm sạch danh sách học sinh từ file Excel.
2. **Pha 2 (Tháng 2):** Triển khai điểm danh FaceID/QR tại cổng trường kết hợp đồng bộ sổ liên lạc điện tử 2 chiều.
3. **Pha 3 (Tháng 3):** Tích hợp phân hệ Gamification thi đua và xuất báo cáo học kỳ tự động theo Thông tư 22.

### 5. Visual Representation
| Hợp Phần Hệ Thống | Công Nghệ / Giao Thức | Vai Trò Chính | Đảm Bảo An Toàn |
| :--- | :--- | :--- | :--- |
| **Identity & Access** | OAuth2 + TOTP MFA | Xác thực BGH, GV, Phụ huynh | Chống giả mạo, Rate-limiting |
| **Smart Attendance** | Edge AI + WebSocket | Điểm danh FaceID / QR | Chống ghi nhận trùng & giả lập |
| **Academic & Grading** | PostgreSQL + Audit Log | Quản lý điểm, học liệu số | Khóa sổ điểm tự động & lưu log |
| **Gamification Engine** | Redis In-memory + Cron | Tính điểm thi đua tuần/tháng | Tự động hóa xếp hạng & vinh danh |`,
      timestamp: "08:15",
    },
  ]);

  if (!isOpen) return null;

  const handleAsk = async (customText?: string) => {
    const textToSend = customText || prompt;
    if (!textToSend.trim() || loading) return;

    setLoading(true);
    try {
      const res = await fetch("/api/gemini/architect-consult", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          context: { currentRole, timestamp: new Date().toISOString() },
          scenario: selectedScenario?.title,
        }),
      });
      const data = await res.json();
      if (data.reply) {
        setConsultationHistory((prev) => [
          {
            query: textToSend,
            response: data.reply,
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          },
          ...prev,
        ]);
        setPrompt("");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/40 backdrop-blur-xs flex justify-end">
      <div className="w-full max-w-3xl bg-white h-full shadow-2xl flex flex-col border-l border-slate-200">
        {/* Header */}
        <div className="p-4 sm:px-6 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-pink-500 flex items-center justify-center text-white shadow-md shadow-indigo-900/50">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-bold text-base text-white">Senior EdTech Solutions Architect</h2>
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-indigo-500/30 text-indigo-200 border border-indigo-400/30">
                  15+ Yrs Exp
                </span>
              </div>
              <p className="text-xs text-slate-300">
                Tư vấn Kiến trúc Cloud-based EMS, Bảo mật MFA, Gamification & Chuẩn Bộ GD&ĐT
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Scenario Recommendations Bar */}
        <div className="bg-slate-50 border-b border-slate-200 p-3 sm:px-6">
          <div className="text-xs font-semibold text-slate-600 mb-2 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-indigo-600" />
            Các Kịch Bản Kiến Trúc Mẫu & Khuyến Nghị:
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
            {ARCHITECT_SCENARIOS.map((sc) => (
              <button
                key={sc.id}
                onClick={() => {
                  setSelectedScenario(sc);
                  setPrompt(sc.prompt);
                }}
                className={`shrink-0 text-left text-xs px-3 py-1.5 rounded-lg border transition-all ${
                  selectedScenario?.id === sc.id
                    ? "bg-indigo-50 border-indigo-300 text-indigo-900 font-medium shadow-xs"
                    : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100"
                }`}
              >
                <div className="font-medium truncate max-w-[200px]">{sc.title}</div>
                <div className="text-[10px] text-slate-500 truncate max-w-[200px]">{sc.category}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Conversation Stream */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 bg-slate-50/50">
          {consultationHistory.map((item, idx) => (
            <div key={idx} className="space-y-3">
              {/* User Question */}
              <div className="flex justify-end">
                <div className="max-w-xl bg-indigo-600 text-white rounded-2xl rounded-tr-xs px-4 py-2.5 text-xs shadow-sm">
                  <p className="font-medium">{item.query}</p>
                  <span className="text-[10px] text-indigo-200 block text-right mt-1">{item.timestamp}</span>
                </div>
              </div>

              {/* Architect Consultant 5-Section Reply */}
              <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-xs p-5 shadow-xs text-xs text-slate-800 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-purple-50 text-purple-700 font-semibold text-[11px] border border-purple-200">
                      Standard 5-Step Architecture Output
                    </span>
                    <span className="text-[11px] text-slate-400">Đã kiểm chứng nghiệp vụ</span>
                  </div>
                  <button
                    onClick={() => handleCopy(item.response)}
                    className="inline-flex items-center gap-1 text-[11px] text-slate-500 hover:text-indigo-600 font-medium transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? "Đã sao chép" : "Sao chép đề xuất"}
                  </button>
                </div>

                {/* Formatted Markdown Content */}
                <div className="prose prose-xs max-w-none text-slate-700 leading-relaxed space-y-3">
                  <div
                    className="whitespace-pre-wrap font-sans text-xs space-y-2"
                    dangerouslySetInnerHTML={{
                      __html: item.response
                        .replace(/### (.*?)\n/g, '<h4 class="text-sm font-bold text-slate-900 mt-4 mb-1 text-indigo-950 flex items-center gap-1.5">$1</h4>')
                        .replace(/\*\* (.*?)\*\*/g, '<strong class="font-semibold text-slate-900">$1</strong>')
                        .replace(/\* (.*?)\n/g, '<li class="ml-4 list-disc text-slate-700">$1</li>')
                        .replace(/\| (.*?) \|/g, (match) => `<div class="overflow-x-auto text-[11px]">${match}</div>`),
                    }}
                  />
                </div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-3 p-4 bg-white border border-slate-200 rounded-2xl text-xs text-slate-600 shadow-xs">
              <Loader2 className="w-4 h-4 animate-spin text-indigo-600" />
              <span>Kiến trúc sư đang phân tích mô hình, kiểm tra bảo mật MFA & quy định Bộ GD&ĐT...</span>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-white border-t border-slate-200">
          <div className="relative flex items-center">
            <textarea
              rows={2}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleAsk();
                }
              }}
              placeholder="Hỏi Kiến trúc sư giải pháp (VD: Tư vấn tích hợp FaceID, chuẩn Thông tư 22, phân quyền RBAC...)"
              className="w-full text-xs p-3 pr-24 rounded-xl border border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-hidden resize-none bg-slate-50"
            />
            <button
              onClick={() => handleAsk()}
              disabled={!prompt.trim() || loading}
              className="absolute right-2.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-all"
            >
              {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
              Gửi
            </button>
          </div>
          <div className="flex items-center justify-between mt-2 text-[10px] text-slate-400">
            <span>Nhấn Enter để gửi | Trả lời luôn tuân thủ 5 mục định dạng bắt buộc</span>
            <span>Mô hình: Gemini 3.7 Flash Cloud Engine</span>
          </div>
        </div>
      </div>
    </div>
  );
};
