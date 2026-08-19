import React, { useState } from "react";
import {
  FileText,
  Presentation,
  Sparkles,
  Download,
  CheckCircle2,
  BookOpen,
  Layers,
  HelpCircle,
  FileSpreadsheet,
  Check,
  RefreshCw,
  Copy,
} from "lucide-react";

interface ExamAndLessonGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ExamAndLessonGeneratorModal: React.FC<ExamAndLessonGeneratorModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [docType, setDocType] = useState<"docx_exam" | "pptx_slides">("docx_exam");
  const [subject, setSubject] = useState("Toán Học");
  const [gradeLevel, setGradeLevel] = useState(10);
  const [topic, setTopic] = useState("Hệ Thức Lượng Trong Tam Giác & Ứng Dụng");
  const [questionCount, setQuestionCount] = useState(20);
  const [includeAnswers, setIncludeAnswers] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedSuccess, setGeneratedSuccess] = useState(false);
  const [previewContent, setPreviewContent] = useState("");

  if (!isOpen) return null;

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    setGeneratedSuccess(false);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    if (docType === "docx_exam") {
      setPreviewContent(` BỘ GIÁO DỤC VÀ ĐÀO TẠO - THPT CHUYÊN
ĐỀ THI VÀ BÀI TẬP ĐÁNH GIÁ ĐỊNH KỲ MÔN ${subject.toUpperCase()} - KHỐI ${gradeLevel}
Chủ đề: ${topic}
Thời gian làm bài: 45 phút (Không kể thời gian phát đề)
=====================================================

I. PHẦN TRẮC NGHIỆM (${questionCount} CÂU - 7.0 ĐIỂM)

Câu 1. Cho tam giác ABC có a = 8, b = 10, góc C = 60°. Độ dài cạnh c bằng:
A. 2√19          B. 14          C. 2√21          D. 12

Câu 2. Diện tích S của tam giác ABC được tính theo công thức nào sau đây?
A. S = 1/2*a*b*sinC              B. S = a*b*sinC
C. S = 1/2*a*b*cosC              D. S = a*b*cosC

Câu 3. Bán kính đường tròn ngoại tiếp R của tam giác ABC có a/sinA bằng:
A. R             B. 2R          C. R/2           D. 4R

... [Đã tạo tự động ${questionCount} câu trắc nghiệm chuẩn ma trận Nhận biết - Thông hiểu - Vận dụng] ...

II. PHẦN TỰ LUẬN (3.0 ĐIỂM)
Câu 21. Một tàu cá xuất phát từ cảng A chạy theo hướng N30°E với vận tốc 20 km/h. Sau 2 giờ, tàu đổi hướng chạy về phía Đông với vận tốc 15 km/h. Tính khoảng cách từ tàu đến cảng A sau 3.5 giờ.

${includeAnswers ? `=====================================================
 HƯỚNG DẪN CHẤM & ĐÁP ÁN CHI TIẾT (.DOCX EXAM)
1-A | 2-A | 3-B | 4-C | 5-D | 6-A | 7-B | 8-C | 9-A | 10-D
Câu 21 (Tự luận): Áp dụng Định lý Cosin trong tam giác đường đi. Khoảng cách = 52.4 km.` : ""}`);
    } else {
      setPreviewContent(` SLIDE BÀI GIẢNG ĐIỆN TỬ POWERPOINT (.PPTX)
Môn: ${subject} Khối ${gradeLevel} • Bài: ${topic}
=====================================================

[Slide 1: Tiêu Đề Bài Học]
• ${topic}
• Giáo viên giảng dạy: Thầy/Cô Bộ Môn ${subject}

[Slide 2: Mục Tiêu Bài Học (Bloom Taxonomy)]
• Kiến thức: Nắm vững các công thức định lý Cosin, Sine và công thức diện tích.
• Kỹ năng: Vận dụng giải các bài toán thực tế đo chiều cao, khoảng cách.
• Phẩm chất: Rèn luyện tư duy logic và tính cẩn thận.

[Slide 3: Khởi Động & Tình Huống Thực Tế]
• Hình ảnh đo chiều rộng sông không thể qua sông.
• Câu hỏi gợi mở cho học sinh.

[Slide 4: Kiến Thức Trọng Tâm - Định Lý Cosin]
• Công thức: a² = b² + c² - 2bc*cosA
• Hệ quả tính góc: cosA = (b² + c² - a²) / (2bc)

[Slide 5: Ví Dụ Mẫu & Hướng Dẫn Giải]
[Slide 6: Luyện Tập Nhóm & Minigame Tương Tác]
[Slide 7: Củng Cố & Bài Tập Về Nhà]`);
    }

    setIsGenerating(false);
    setGeneratedSuccess(true);
  };

  // Download Simulated File (.docx or .pptx)
  const handleDownload = () => {
    const filename = docType === "docx_exam"
      ? `De_Thi_${subject}_Khoi${gradeLevel}_${Date.now()}.docx`
      : `Slide_BaiGiang_${subject}_Khoi${gradeLevel}_${Date.now()}.pptx`;

    const blob = new Blob([previewContent], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-150 max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white flex items-center justify-center font-bold shadow-md shadow-indigo-200">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                AI Auto-Generator: Đề Thi (.docx) & Slide Bài Giảng (.pptx)
              </h2>
              <p className="text-xs text-slate-500">
                Tích hợp Skill `docx-official` & `pptx-official` chuẩn cấu trúc Bộ Giáo dục & Đào tạo.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 text-lg font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Doc Type Tabs */}
        <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => {
              setDocType("docx_exam");
              setGeneratedSuccess(false);
            }}
            className={`flex-1 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              docType === "docx_exam"
                ? "bg-white text-indigo-700 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <FileText className="w-4 h-4 text-blue-600" />
            Tạo Đề Thi & Bài Tập (.DOCX Word)
          </button>

          <button
            type="button"
            onClick={() => {
              setDocType("pptx_slides");
              setGeneratedSuccess(false);
            }}
            className={`flex-1 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              docType === "pptx_slides"
                ? "bg-white text-indigo-700 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Presentation className="w-4 h-4 text-amber-600" />
            Tạo Slide Bài Giảng (.PPTX Powerpoint)
          </button>
        </div>

        <div className="flex-1 overflow-y-auto pr-1 space-y-4 text-xs">
          <form onSubmit={handleGenerate} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Môn Học</label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-medium focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                >
                  <option value="Toán Học">Toán Học</option>
                  <option value="Ngữ Văn">Ngữ Văn</option>
                  <option value="Tiếng Anh">Tiếng Anh</option>
                  <option value="Vật Lý">Vật Lý</option>
                  <option value="Hóa Học">Hóa Học</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Khối Lớp</label>
                <select
                  value={gradeLevel}
                  onChange={(e) => setGradeLevel(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-medium focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                >
                  <option value={10}>Khối 10 (GDPT 2018)</option>
                  <option value={11}>Khối 11 (GDPT 2018)</option>
                  <option value={12}>Khối 12 (GDPT 2018)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Chủ Đề Bài Học / Bài Kiểm Tra</label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Nhập tên bài học hoặc chuyên đề ôn tập..."
                className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>

            {docType === "docx_exam" ? (
              <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Số Câu Trắc Nghiệm</label>
                  <input
                    type="number"
                    value={questionCount}
                    onChange={(e) => setQuestionCount(Number(e.target.value))}
                    min={5}
                    max={50}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white"
                  />
                </div>
                <div className="flex items-center pt-5">
                  <label className="flex items-center gap-2 cursor-pointer font-semibold text-slate-700">
                    <input
                      type="checkbox"
                      checked={includeAnswers}
                      onChange={(e) => setIncludeAnswers(e.target.checked)}
                      className="rounded text-indigo-600 w-4 h-4"
                    />
                    Kèm ĐÁP ÁN & LỜI GIẢI (.docx)
                  </label>
                </div>
              </div>
            ) : (
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-slate-600">
                ⚡ Tự động tạo 7 Slides PowerPoint mẫu: Tiêu đề ➔ Mục tiêu Bloom ➔ Khởi động ➔ Kiến thức trọng tâm ➔ Ví dụ ➔ Minigame ➔ Củng cố.
              </div>
            )}

            <button
              type="submit"
              disabled={isGenerating}
              className="w-full py-2.5 rounded-xl font-bold text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:opacity-95 shadow-md flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  AI Đang Khởi Tạo File {docType === "docx_exam" ? ".DOCX" : ".PPTX"}...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Tạo File Tự Động {docType === "docx_exam" ? ".DOCX (Word)" : ".PPTX (Powerpoint)"}
                </>
              )}
            </button>
          </form>

          {/* Generated Preview Box */}
          {generatedSuccess && (
            <div className="space-y-2 animate-in fade-in duration-200">
              <div className="flex items-center justify-between">
                <span className="font-bold text-emerald-700 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Đã tạo thành công file {docType === "docx_exam" ? "Word .docx" : "Powerpoint .pptx"}!
                </span>

                <button
                  type="button"
                  onClick={handleDownload}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Tải File Xuống Ngay
                </button>
              </div>

              <pre className="p-3 bg-slate-900 text-emerald-300 font-mono rounded-xl text-[11px] overflow-x-auto max-h-48 whitespace-pre-wrap leading-relaxed border border-slate-800">
                {previewContent}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
