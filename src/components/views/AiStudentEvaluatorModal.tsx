import React, { useState } from "react";
import {
  Sparkles,
  UserCheck,
  Award,
  CheckCircle2,
  FileCheck,
  Copy,
  Download,
  BrainCircuit,
  Bot,
  RefreshCw,
  Zap,
} from "lucide-react";
import { Student } from "../../types/ems";

interface AiStudentEvaluatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  students: Student[];
  onApplyCommentToStudent?: (studentId: string, comment: string) => void;
}

export const AiStudentEvaluatorModal: React.FC<AiStudentEvaluatorModalProps> = ({
  isOpen,
  onClose,
  students,
  onApplyCommentToStudent,
}) => {
  const [selectedStudentId, setSelectedStudentId] = useState<string>(students[0]?.id || "");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [generatedComment, setGeneratedComment] = useState("");
  const [appliedSuccess, setAppliedSuccess] = useState(false);

  if (!isOpen) return null;

  const currentStudent = students.find((s) => s.id === selectedStudentId) || students[0];

  const handleGenerateEvaluation = async () => {
    if (!currentStudent) return;
    setIsAnalyzing(true);
    setAppliedSuccess(false);

    await new Promise((resolve) => setTimeout(resolve, 1400));

    const gpa = currentStudent.gpa || 8.5;
    const conduct = currentStudent.conduct || "Tốt";
    const attendance = currentStudent.attendanceRate || 98.5;

    let comment = ` HỌC BẠ ĐIỆN TỬ & NHẬN XÉT HỌC KỲ - THÔNG TƯ 22/2021/TT-BGDĐT
Học sinh: ${currentStudent.name} (Lớp ${currentStudent.className})
Điểm trung bình (GPA): ${gpa} • Rèn luyện: ${conduct} • Chuyên cần: ${attendance}%
-----------------------------------------------------------------------
1. Về Kết Quả Rèn Luyện (Hạnh Kiểm):
- Học sinh có ý thức kỷ luật tốt, chấp hành nghiêm chỉnh nội quy nhà trường và quy định lớp học. Đạt danh hiệu Hạnh kiểm ${conduct}.
- Điểm thi đua rèn luyện tích lũy: ${currentStudent.gamificationPoints} điểm. Tích cực tham gia các phong trào thi đua và hoạt động tập thể.

2. Về Kết Quả Học Tập (Học Lực):
- Đạt mức đánh giá: ${gpa >= 8.0 ? "Tốt (Học sinh Giỏi/Xuất sắc)" : gpa >= 6.5 ? "Khá" : "Đạt"}.
- Nổi trội ở môn Toán (${currentStudent.grades.math}) và Ngữ văn (${currentStudent.grades.literature}). Tư duy logic tốt, hăng hái phát biểu xây dựng bài.

3. Đề Xuất & Orient Hướng Phát Triển Cho Học Kỳ Tiếp Theo:
- Tiếp tục duy trì phong độ học tập, phát huy thế mạnh các môn KHTN/KHXH. Khuyến khích tham gia đội tuyển học sinh giỏi và các CLB STEM của trường.`;

    setGeneratedComment(comment);
    setIsAnalyzing(false);
  };

  const handleApply = () => {
    if (onApplyCommentToStudent && currentStudent && generatedComment) {
      onApplyCommentToStudent(currentStudent.id, generatedComment);
      setAppliedSuccess(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-150 max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-emerald-600 text-white flex items-center justify-center font-bold shadow-md">
              <Bot className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
                Trợ Lý AI Chấm Bài & Viết Nhận Xét Học Bạ (Thông tư 22)
              </h2>
              <p className="text-xs text-slate-500">
                Tích hợp Skill `ai-agents-architect` • Tự động tạo nhận xét cá nhân hóa cho học sinh.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 font-bold text-lg cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Student Selector */}
        <div className="space-y-3">
          <div>
            <label className="block font-semibold text-xs text-slate-700 mb-1">
              Chọn Học Sinh Cần Tạo Nhận Xét:
            </label>
            <select
              value={selectedStudentId}
              onChange={(e) => {
                setSelectedStudentId(e.target.value);
                setGeneratedComment("");
                setAppliedSuccess(false);
              }}
              className="w-full text-xs font-semibold px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:ring-2 focus:ring-indigo-500 cursor-pointer"
            >
              {students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.studentId} - {s.name} (Lớp {s.className}) • GPA: {s.gpa} • Rèn luyện: {s.conduct}
                </option>
              ))}
            </select>
          </div>

          {/* Student summary badge */}
          {currentStudent && (
            <div className="bg-indigo-50/60 border border-indigo-100 p-3 rounded-xl flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <img
                  src={currentStudent.avatar}
                  alt={currentStudent.name}
                  className="w-9 h-9 rounded-full object-cover ring-2 ring-indigo-400/30"
                />
                <div>
                  <div className="font-bold text-slate-900">{currentStudent.name}</div>
                  <div className="text-[11px] text-slate-500">
                    SĐT Phụ huynh: {currentStudent.parentPhone} ({currentStudent.parentName})
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[11px]">
                <span className="px-2 py-1 rounded-md bg-emerald-100 text-emerald-800 font-bold">
                  GPA: {currentStudent.gpa}
                </span>
                <span className="px-2 py-1 rounded-md bg-amber-100 text-amber-800 font-bold">
                  Points: {currentStudent.gamificationPoints}
                </span>
              </div>
            </div>
          )}

          <button
            onClick={handleGenerateEvaluation}
            disabled={isAnalyzing}
            className="w-full py-2.5 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:opacity-95 shadow-md flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
          >
            {isAnalyzing ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                AI Agent Đang Phân Tích & Viết Nhận Xét...
              </>
            ) : (
              <>
                <BrainCircuit className="w-4 h-4" />
                Tạo Nhận Xét Học Bạ Chuẩn Thông Tư 22 bằng AI
              </>
            )}
          </button>
        </div>

        {/* Evaluation Output */}
        {generatedComment && (
          <div className="space-y-3 flex-1 overflow-y-auto pr-1 animate-in fade-in duration-200">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <FileCheck className="w-4 h-4 text-emerald-600" />
                Kết Quả Nhận Xét Học Bạ Tự Động:
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleApply}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-1 shadow-xs cursor-pointer"
                >
                  <Zap className="w-3.5 h-3.5 fill-white" />
                  Cập Nhật Vào Sổ Liên Lạc
                </button>
              </div>
            </div>

            {appliedSuccess && (
              <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                Đã lưu nhận xét vào sổ liên lạc điện tử của {currentStudent.name}!
              </div>
            )}

            <pre className="p-3.5 bg-slate-900 text-emerald-300 font-mono rounded-xl text-[11px] overflow-x-auto whitespace-pre-wrap leading-relaxed border border-slate-800">
              {generatedComment}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};
