import React, { useState } from "react";
import {
  BookOpen,
  FileText,
  Upload,
  Download,
  Search,
  CheckCircle,
  Plus,
  Save,
  BarChart2,
  Calendar,
  Layers,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { SubjectGradeRecord, DigitalLearningMaterial } from "../../types/ems";
import { INITIAL_GRADES_MATH, INITIAL_MATERIALS } from "../../data/mockData";

export const SubjectTeacherView: React.FC = () => {
  const [grades, setGrades] = useState<SubjectGradeRecord[]>(INITIAL_GRADES_MATH);
  const [materials, setMaterials] = useState<DigitalLearningMaterial[]>(INITIAL_MATERIALS);
  const [activeTab, setActiveTab] = useState<"grades" | "materials" | "syllabus">("grades");
  const [searchMaterial, setSearchMaterial] = useState("");
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Curriculum Syllabus progress
  const currentWeek = 24;
  const totalWeeks = 35;
  const progressPercent = Math.round((currentWeek / totalWeeks) * 100);

  const handleGradeChange = (
    id: string,
    field: "quiz1" | "quiz2" | "midterm" | "finalExam",
    value: string
  ) => {
    const num = Math.min(10, Math.max(0, parseFloat(value) || 0));
    setGrades((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const updated = { ...item, [field]: Number(num.toFixed(1)) };
          // Calculate weighted average: (Quiz1 + Quiz2 + Midterm*2 + Final*3) / 7
          const avg = (updated.quiz1 + updated.quiz2 + updated.midterm * 2 + updated.finalExam * 3) / 7;
          updated.average = Number(avg.toFixed(1));
          updated.rank = avg >= 8.0 ? "Giỏi" : avg >= 6.5 ? "Khá" : avg >= 5.0 ? "Trung bình" : "Yếu";
          updated.lastUpdated = "Vừa xong";
          return updated;
        }
        return item;
      })
    );
  };

  const handleSaveGrades = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleAddNewMaterial = () => {
    const newMat: DigitalLearningMaterial = {
      id: `mat_${Date.now()}`,
      title: "Chuyên Đề Ôn Tập Hệ Thức Lượng Trong Tam Giác & Ứng Dụng Thực Tế",
      subject: "Toán Học",
      gradeLevel: 10,
      fileType: "pdf",
      fileSize: "3.5 MB",
      uploadDate: "Hôm nay",
      author: "Thầy Trần Quang Huy",
      downloads: 0,
      viewCount: 1,
      tags: ["Toán 10", "Hình học", "Hệ thức lượng"],
    };
    setMaterials([newMat, ...materials]);
  };

  return (
    <div className="space-y-6">
      {/* Subject Teacher Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
              Giáo Viên Bộ Môn: Toán Học THPT
            </span>
            <span className="text-xs text-slate-500">• Thầy Trần Quang Huy • Tổ Toán - Tin</span>
          </div>
          <h1 className="text-xl font-bold text-slate-900 mt-1">
            Sổ Điểm Điện Tử, Tiến Độ Giáo Án & Kho Học Liệu Số
          </h1>
          <p className="text-xs text-slate-500">
            Cập nhật điểm định kỳ theo Thông tư 22, theo dõi 35 tuần phân phối chương trình GDPT 2018 và chia sẻ bài giảng.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl shrink-0 self-start md:self-auto">
          <button
            onClick={() => setActiveTab("grades")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === "grades"
                ? "bg-white text-blue-700 shadow-xs font-semibold"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <BarChart2 className="w-3.5 h-3.5 inline mr-1" />
            Bảng Điểm Môn Toán (10A1)
          </button>
          <button
            onClick={() => setActiveTab("materials")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === "materials"
                ? "bg-white text-blue-700 shadow-xs font-semibold"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 inline mr-1" />
            Học Liệu Số ({materials.length})
          </button>
          <button
            onClick={() => setActiveTab("syllabus")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === "syllabus"
                ? "bg-white text-blue-700 shadow-xs font-semibold"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Calendar className="w-3.5 h-3.5 inline mr-1" />
            Tiến Độ GDPT 2018
          </button>
        </div>
      </div>

      {/* TAB 1: GRADEBOOK MATRIX */}
      {activeTab === "grades" && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-bold text-sm text-slate-900">
                Sổ Điểm Điện Tử Lớp 10A1 - Học Kỳ I (Toán Học)
              </h2>
              <p className="text-xs text-slate-500">Hệ số tính điểm: KTTX (x1), KT Giữa Kỳ (x2), KT Cuối Kỳ (x3)</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleSaveGrades}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-all active:scale-95"
              >
                <Save className="w-3.5 h-3.5" />
                {savedSuccess ? "Đã Khóa & Lưu Sổ Điểm ✓" : "Lưu Sổ Điểm"}
              </button>
            </div>
          </div>

          {/* Gradebook Table */}
          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                <tr>
                  <th className="p-3">Mã HS</th>
                  <th className="p-3">Họ và Tên</th>
                  <th className="p-3 text-center">KTTX 1 (15p)</th>
                  <th className="p-3 text-center">KTTX 2 (15p)</th>
                  <th className="p-3 text-center">Giữa Kỳ (x2)</th>
                  <th className="p-3 text-center">Cuối Kỳ (x3)</th>
                  <th className="p-3 text-center font-bold text-blue-900">ĐTB Môn</th>
                  <th className="p-3 text-center">Xếp Loại</th>
                  <th className="p-3 text-right">Cập Nhật</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {grades.map((row) => (
                  <tr key={row.id} className="hover:bg-blue-50/30 transition-colors">
                    <td className="p-3 font-mono text-slate-500">{row.studentId}</td>
                    <td className="p-3 font-bold text-slate-900">{row.studentName}</td>
                    <td className="p-3 text-center">
                      <input
                        type="number"
                        step="0.1"
                        min="0"
                        max="10"
                        value={row.quiz1}
                        onChange={(e) => handleGradeChange(row.id, "quiz1", e.target.value)}
                        className="w-14 text-center font-semibold bg-slate-50 border border-slate-200 rounded-lg p-1 text-slate-800 focus:outline-blue-500"
                      />
                    </td>
                    <td className="p-3 text-center">
                      <input
                        type="number"
                        step="0.1"
                        min="0"
                        max="10"
                        value={row.quiz2}
                        onChange={(e) => handleGradeChange(row.id, "quiz2", e.target.value)}
                        className="w-14 text-center font-semibold bg-slate-50 border border-slate-200 rounded-lg p-1 text-slate-800 focus:outline-blue-500"
                      />
                    </td>
                    <td className="p-3 text-center">
                      <input
                        type="number"
                        step="0.1"
                        min="0"
                        max="10"
                        value={row.midterm}
                        onChange={(e) => handleGradeChange(row.id, "midterm", e.target.value)}
                        className="w-14 text-center font-semibold bg-slate-50 border border-slate-200 rounded-lg p-1 text-slate-800 focus:outline-blue-500"
                      />
                    </td>
                    <td className="p-3 text-center">
                      <input
                        type="number"
                        step="0.1"
                        min="0"
                        max="10"
                        value={row.finalExam}
                        onChange={(e) => handleGradeChange(row.id, "finalExam", e.target.value)}
                        className="w-14 text-center font-semibold bg-slate-50 border border-slate-200 rounded-lg p-1 text-slate-800 focus:outline-blue-500"
                      />
                    </td>
                    <td className="p-3 text-center font-extrabold text-blue-700 text-sm">
                      {row.average}
                    </td>
                    <td className="p-3 text-center">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          row.rank === "Giỏi"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : row.rank === "Khá"
                            ? "bg-blue-50 text-blue-700 border border-blue-200"
                            : "bg-amber-50 text-amber-700 border border-amber-200"
                        }`}
                      >
                        {row.rank}
                      </span>
                    </td>
                    <td className="p-3 text-right text-slate-400 text-[11px]">{row.lastUpdated}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: DIGITAL LEARNING MATERIALS */}
      {activeTab === "materials" && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-bold text-sm text-slate-900">
                Kho Học Liệu Số & Bài Giảng Trực Tuyến
              </h2>
              <p className="text-xs text-slate-500">Chia sẻ tài liệu PDF, Slide thí nghiệm ảo và ngân hàng câu hỏi ôn tập</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleAddNewMaterial}
                className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-all"
              >
                <Upload className="w-3.5 h-3.5" />
                Tải Lên Học Liệu Mới
              </button>
            </div>
          </div>

          {/* Materials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {materials.map((mat) => (
              <div
                key={mat.id}
                className="p-4 rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-xs transition-all bg-white flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200 uppercase">
                      {mat.fileType} • {mat.fileSize}
                    </span>
                    <span className="text-[11px] text-slate-400">{mat.uploadDate}</span>
                  </div>
                  <h3 className="font-bold text-xs text-slate-900 line-clamp-2">{mat.title}</h3>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {mat.tags.map((tag, i) => (
                      <span key={i} className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 mt-3 border-t border-slate-100 text-xs text-slate-500">
                  <span>{mat.downloads} lượt tải • {mat.viewCount} lượt xem</span>
                  <button className="text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-1 text-[11px]">
                    <Download className="w-3.5 h-3.5" /> Tải về
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: CURRICULUM SYLLABUS TRACKER */}
      {activeTab === "syllabus" && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div>
            <h2 className="font-bold text-sm text-slate-900">
              Tiến Độ Phân Phối Chương Trình Môn Toán GDPT 2018 (35 Tuần)
            </h2>
            <p className="text-xs text-slate-500">Theo dõi hoàn thành kế hoạch dạy học và chuyên đề tự chọn</p>
          </div>

          <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200 space-y-2">
            <div className="flex justify-between text-xs font-bold text-blue-900">
              <span>Đang học: Tuần 24 / 35 tuần</span>
              <span>Đạt {progressPercent}% kế hoạch năm học</span>
            </div>
            <div className="w-full h-3 bg-blue-200/50 rounded-full overflow-hidden">
              <div className="h-full bg-blue-600 rounded-full transition-all" style={{ width: `${progressPercent}%` }} />
            </div>
            <div className="text-[11px] text-blue-800 pt-1">
              Chủ đề hiện tại: <strong>Hàm số bậc hai và đồ thị (Đại số) & Bất phương trình bậc hai một ẩn</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
