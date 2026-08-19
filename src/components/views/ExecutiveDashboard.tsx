import React, { useState } from "react";
import {
  TrendingUp,
  Users,
  Award,
  Calendar,
  AlertCircle,
  FileCheck2,
  DollarSign,
  UserCheck,
  CheckCircle2,
  ShieldCheck,
  Building2,
  ArrowUpRight,
  Sparkles,
  Download,
} from "lucide-react";
import { ClassRoom, Student } from "../../types/ems";

interface ExecutiveDashboardProps {
  classes: ClassRoom[];
  students: Student[];
  onOpenMoetModal: () => void;
  onOpenArchitectModal: () => void;
}

export const ExecutiveDashboard: React.FC<ExecutiveDashboardProps> = ({
  classes,
  students,
  onOpenMoetModal,
  onOpenArchitectModal,
}) => {
  const [selectedSemester, setSelectedSemester] = useState("Học kỳ I - 2025/2026");
  const [selectedGrade, setSelectedGrade] = useState<number | "ALL">("ALL");

  const totalStudents = 2450;
  const totalTeachers = 118;
  const avgAttendance = 98.6;
  const budgetExecution = 84.5; // percentage
  const moetEmisSyncRate = 100;

  // Grade performance distribution according to Circular 22
  const distribution = {
    xuatSac: 38.5, // %
    gioi: 44.2,
    dat: 15.8,
    chuaDat: 1.5,
  };

  const filteredClasses = selectedGrade === "ALL" 
    ? classes 
    : classes.filter((c) => c.gradeLevel === selectedGrade);

  return (
    <div className="space-y-6">
      {/* Top Banner with Decision Support AI CTA */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-400/20 text-amber-300 border border-amber-400/30 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> BGH Analytics Center (Real-Time)
              </span>
              <span className="text-xs text-slate-400">Chuẩn hóa dữ liệu EMIS & CSDL Quốc Gia</span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-white">
              Bảng Điều Khiển Quản Trị Chiến Lược & Chất Lượng Đào Tạo
            </h1>
            <p className="text-xs text-slate-300 max-w-2xl">
              Hệ thống giám sát toàn diện nhân sự, tài chính, phân hóa chất lượng học sinh theo Thông tư 22/2021/TT-BGDĐT và phong trào thi đua số hóa học đường.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={onOpenArchitectModal}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white flex items-center gap-2 shadow-md transition-all active:scale-95"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              Tư Vấn Kiến Trúc Sư AI
            </button>
            <button
              onClick={onOpenMoetModal}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/20 text-white border border-white/20 flex items-center gap-2 backdrop-blur-xs transition-colors"
            >
              <Download className="w-4 h-4 text-emerald-400" />
              Xuất Báo Cáo Bộ GD&ĐT
            </button>
          </div>
        </div>

        {/* Decorative ambient ring */}
        <div className="absolute -right-12 -bottom-12 w-64 h-64 rounded-full bg-indigo-500/10 blur-2xl pointer-events-none" />
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Students */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:border-indigo-200 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Quy Mô Học Sinh</span>
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-bold text-slate-900">{totalStudents.toLocaleString("vi-VN")}</div>
            <div className="flex items-center gap-1 mt-1 text-xs text-emerald-600 font-medium">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+4.2% so với năm học trước</span>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-100 flex justify-between text-[11px] text-slate-500">
            <span>62 Lớp học</span>
            <span>Khối 10, 11, 12</span>
          </div>
        </div>

        {/* Attendance Rate */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:border-emerald-200 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Chuyên Cần Thời Gian Thực</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <UserCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-bold text-slate-900">{avgAttendance}%</div>
            <div className="flex items-center gap-1 mt-1 text-xs text-emerald-600 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Điểm danh FaceID / QR khớp 99.4%</span>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-100 flex justify-between text-[11px] text-slate-500">
            <span>Đã quét: 2,416 em</span>
            <span className="text-amber-600 font-medium">34 vắng có phép</span>
          </div>
        </div>

        {/* MoET Compliance & EMIS */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:border-purple-200 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Đồng Bộ CSDL Bộ GD&ĐT</span>
            <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <FileCheck2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-bold text-slate-900">{moetEmisSyncRate}%</div>
            <div className="flex items-center gap-1 mt-1 text-xs text-purple-600 font-medium">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Chuẩn hóa Thông tư 22 & EMIS</span>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-100 flex justify-between text-[11px] text-slate-500">
            <span>Trạng thái: Hoàn tất</span>
            <span>Mã trường: 010042</span>
          </div>
        </div>

        {/* Budget Execution */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:border-amber-200 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Giải Ngân Hoạt Động & CSVC</span>
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-bold text-slate-900">{budgetExecution}%</div>
            <div className="flex items-center gap-1 mt-1 text-xs text-slate-600 font-medium">
              <span>8.45 tỷ / 10.0 tỷ VNĐ</span>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-100 flex justify-between text-[11px] text-slate-500">
            <span>Thiết bị số: 94%</span>
            <span>Học liệu STEM: 88%</span>
          </div>
        </div>
      </div>

      {/* Main Analytics Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Academic Quality Distribution according to MoET */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="font-bold text-base text-slate-900 flex items-center gap-2">
                <Award className="w-4 h-4 text-indigo-600" />
                Phân Bố Chất Lượng Đào Tạo (Theo Thông tư 22/2021/TT-BGDĐT)
              </h2>
              <p className="text-xs text-slate-500">Đánh giá kết quả học tập & rèn luyện toàn trường theo thời gian thực</p>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={selectedGrade}
                onChange={(e) => setSelectedGrade(e.target.value === "ALL" ? "ALL" : Number(e.target.value))}
                className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-slate-700 font-medium focus:outline-hidden"
              >
                <option value="ALL">Toàn Trường (Khối 10, 11, 12)</option>
                <option value={10}>Chỉ Khối 10</option>
                <option value={11}>Chỉ Khối 11</option>
                <option value={12}>Chỉ Khối 12</option>
              </select>
            </div>
          </div>

          {/* Visual Progress Bars */}
          <div className="space-y-3.5">
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  Mức Tốt / Xuất Sắc (ĐTB &gt;= 9.0 & Rèn luyện Tốt)
                </span>
                <span className="text-emerald-700">{distribution.xuatSac}% (943 em)</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full transition-all duration-500" style={{ width: `${distribution.xuatSac}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                  Mức Giỏi (ĐTB 8.0 - 8.9 & Rèn luyện Tốt/Khá)
                </span>
                <span className="text-blue-700">{distribution.gioi}% (1,082 em)</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full transition-all duration-500" style={{ width: `${distribution.gioi}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  Mức Đạt (ĐTB 6.5 - 7.9 & Rèn luyện Đạt)
                </span>
                <span className="text-amber-700">{distribution.dat}% (387 em)</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-amber-400 to-yellow-500 rounded-full transition-all duration-500" style={{ width: `${distribution.dat}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  Mức Cần Cải Thiện / Chưa Đạt (Cần phụ đạo thêm)
                </span>
                <span className="text-rose-700">{distribution.chuaDat}% (38 em)</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-rose-400 to-red-500 rounded-full transition-all duration-500" style={{ width: `${distribution.chuaDat}%` }} />
              </div>
            </div>
          </div>

          {/* Strategic Insight Box */}
          <div className="p-4 rounded-xl bg-indigo-50/80 border border-indigo-100 flex items-start gap-3">
            <AlertCircle className="w-4 h-4 text-indigo-700 shrink-0 mt-0.5" />
            <div className="text-xs text-indigo-900 space-y-1">
              <span className="font-semibold block">Khuyến nghị của Trợ lý Kiến trúc sư EdTech:</span>
              <p>
                Tỷ lệ học sinh Xuất sắc khối 10 đạt 38.5% phản ánh hiệu quả việc ứng dụng học liệu số tương tác và bài tập STEM. Đề xuất mở rộng phụ đạo trực tuyến 1-1 cho 38 em diện Chưa Đạt thông qua học liệu số trên cổng LMS.
              </p>
            </div>
          </div>
        </div>

        {/* Right 1 Col: Class Emulation Leaderboard (Thi đua toàn trường) */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-bold text-base text-slate-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                Bảng Xếp Hạng Thi Đua Khối
              </h2>
              <span className="text-[11px] font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">
                Tuần 24
              </span>
            </div>
            <p className="text-xs text-slate-500 mb-4">Tự động tổng hợp điểm chuyên cần, nề nếp và học tập</p>

            <div className="space-y-2.5">
              {filteredClasses.map((cls, index) => {
                const rankMedals = ["🥇", "🥈", "🥉", "4️⃣"];
                const isTop1 = cls.weeklyRank === 1;
                return (
                  <div
                    key={cls.id}
                    className={`p-3 rounded-xl border transition-all flex items-center justify-between ${
                      isTop1
                        ? "bg-amber-50/60 border-amber-200 text-slate-900"
                        : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100/80"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg">{rankMedals[cls.weeklyRank - 1] || `${cls.weeklyRank}`}</span>
                      <div>
                        <div className="text-xs font-bold text-slate-900">
                          Lớp {cls.name} <span className="font-normal text-slate-500">({cls.homeroomTeacher})</span>
                        </div>
                        <div className="text-[10px] text-slate-500">{cls.studentCount} học sinh • {cls.roomNumber}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-bold text-amber-700">{cls.totalGamificationPoints} đ</span>
                      <span className="block text-[10px] text-emerald-600 font-medium">Hạng {cls.weeklyRank}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Cập nhật lúc: 08:00 hôm nay</span>
            <span className="font-semibold text-indigo-600 hover:underline cursor-pointer">Xem thể lệ điểm thi đua &rarr;</span>
          </div>
        </div>
      </div>
    </div>
  );
};
