import React, { useState } from "react";
import {
  Users,
  Grid,
  Sparkles,
  AlertTriangle,
  Award,
  Clock,
  Phone,
  MessageSquare,
  Plus,
  Minus,
  CheckCircle,
  XCircle,
  HelpCircle,
  Eye,
  Send,
  Move,
  Flame,
} from "lucide-react";
import confetti from "canvas-confetti";
import { Student, ClassRoom } from "../../types/ems";

interface HomeroomClassViewProps {
  currentClass: ClassRoom;
  students: Student[];
  onUpdateStudentPoints: (studentId: string, delta: number, reason: string) => void;
  onSwapSeats: (student1Id: string, student2Id: string) => void;
  onOpenParentChat: (student: Student) => void;
}

export const HomeroomClassView: React.FC<HomeroomClassViewProps> = ({
  currentClass,
  students,
  onUpdateStudentPoints,
  onSwapSeats,
  onOpenParentChat,
}) => {
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(students[0] || null);
  const [activeTab, setActiveTab] = useState<"seating" | "conduct" | "attendance">("seating");
  const [draggedStudentId, setDraggedStudentId] = useState<string | null>(null);
  const [quickReason, setQuickReason] = useState("Phát biểu xây dựng bài xuất sắc");
  const [customRemark, setCustomRemark] = useState("");

  const triggerConfetti = () => {
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 },
    });
  };

  const handleQuickAddPoints = (student: Student, pts: number, reason: string) => {
    onUpdateStudentPoints(student.id, pts, reason);
    if (pts > 0) triggerConfetti();
  };

  // Build Seating Grid (4 rows x 6 cols)
  const rows = currentClass.gridRows || 4;
  const cols = currentClass.gridCols || 6;
  const seatingGrid: (Student | null)[][] = Array.from({ length: rows }, () =>
    Array(cols).fill(null)
  );

  students.forEach((stu, index) => {
    if (stu.seatPosition) {
      const r = stu.seatPosition.row;
      const c = stu.seatPosition.col;
      if (r >= 0 && r < rows && c >= 0 && c < cols) {
        seatingGrid[r][c] = stu;
      }
    } else {
      // Auto-assign based on index if not set
      const r = Math.floor(index / cols);
      const c = index % cols;
      if (r < rows && c < cols && !seatingGrid[r][c]) {
        seatingGrid[r][c] = stu;
      }
    }
  });

  return (
    <div className="space-y-6">
      {/* Homeroom Header Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              Chủ Nhiệm: {currentClass.name}
            </span>
            <span className="text-xs text-slate-500">• {currentClass.homeroomTeacher} • Phòng {currentClass.roomNumber}</span>
          </div>
          <h1 className="text-xl font-bold text-slate-900 mt-1">
            Quản Lý Nề Nếp, Sơ Đồ Lớp & Chỉ Số Thi Đua Lớp {currentClass.name}
          </h1>
          <p className="text-xs text-slate-500">
            Sơ đồ lớp tương tác kéo-thả, chấm điểm thi đua tức thì, tích hợp điểm danh FaceID và sổ liên lạc điện tử.
          </p>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl shrink-0 self-start md:self-auto">
          <button
            onClick={() => setActiveTab("seating")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === "seating"
                ? "bg-white text-emerald-700 shadow-xs font-semibold"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Grid className="w-3.5 h-3.5 inline mr-1" />
            Sơ Đồ Lớp Học
          </button>
          <button
            onClick={() => setActiveTab("conduct")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === "conduct"
                ? "bg-white text-emerald-700 shadow-xs font-semibold"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 inline mr-1" />
            Ghi Nhận Thi Đua
          </button>
          <button
            onClick={() => setActiveTab("attendance")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === "attendance"
                ? "bg-white text-emerald-700 shadow-xs font-semibold"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Clock className="w-3.5 h-3.5 inline mr-1" />
            Điểm Danh FaceID
          </button>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Interactive Seating Chart OR Conduct Log */}
        <div className="lg:col-span-2 space-y-4">
          {activeTab === "seating" && (
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
              {/* Blackboard & Teacher's Podium Simulation */}
              <div className="w-full py-2.5 bg-gradient-to-r from-slate-800 via-slate-900 to-slate-800 text-white rounded-xl text-center shadow-inner border border-slate-700">
                <div className="text-xs font-semibold tracking-wider text-slate-200 uppercase">
                  [ BỤC GIẢNG & BẢNG ĐEN ]
                </div>
                <div className="text-[10px] text-slate-400">Kéo thả thẻ học sinh để hoán đổi chỗ ngồi trong lớp</div>
              </div>

              {/* Seating Grid (4 rows x 6 cols) */}
              <div className="grid grid-cols-6 gap-2.5 pt-2">
                {seatingGrid.map((rowArr, rIdx) =>
                  rowArr.map((student, cIdx) => {
                    const isSelected = selectedStudent?.id === student?.id;
                    const isPresent = student?.recentAttendance?.[0]?.status === "Present";
                    const isLate = student?.recentAttendance?.[0]?.status === "Late";

                    return (
                      <div
                        key={`${rIdx}-${cIdx}`}
                        draggable={!!student}
                        onDragStart={() => student && setDraggedStudentId(student.id)}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={() => {
                          if (draggedStudentId && student && draggedStudentId !== student.id) {
                            onSwapSeats(draggedStudentId, student.id);
                            setDraggedStudentId(null);
                          }
                        }}
                        onClick={() => student && setSelectedStudent(student)}
                        className={`min-h-[90px] rounded-xl p-2 border text-left transition-all cursor-pointer relative flex flex-col justify-between select-none ${
                          !student
                            ? "bg-slate-50 border-dashed border-slate-200 hover:border-slate-300"
                            : isSelected
                            ? "bg-emerald-50/80 border-emerald-400 ring-2 ring-emerald-300/40 shadow-xs"
                            : "bg-white border-slate-200 hover:border-indigo-300 hover:shadow-xs"
                        }`}
                      >
                        {student ? (
                          <>
                            <div className="flex items-center justify-between gap-1">
                              <div className="relative">
                                <img
                                  src={student.avatar}
                                  alt={student.name}
                                  className="w-7 h-7 rounded-full object-cover ring-1 ring-slate-200"
                                />
                                {student.gamificationPoints > 300 && (
                                  <span className="absolute -top-1 -right-1 text-[10px]" title="Top điểm thi đua">
                                    ⭐
                                  </span>
                                )}
                              </div>
                              <span
                                className={`w-2 h-2 rounded-full ${
                                  isPresent ? "bg-emerald-500" : isLate ? "bg-amber-500" : "bg-rose-500"
                                }`}
                                title={isPresent ? "Có mặt đúng giờ" : isLate ? "Đi muộn" : "Vắng"}
                              />
                            </div>

                            <div className="mt-1">
                              <div className="text-[11px] font-bold text-slate-900 truncate">{student.name}</div>
                              <div className="flex items-center justify-between text-[10px] text-slate-500">
                                <span>{student.gpa} đ</span>
                                <span className="font-semibold text-emerald-700">{student.gamificationPoints} pts</span>
                              </div>
                            </div>

                            <div className="text-[9px] text-slate-400 font-mono">
                              H{rIdx + 1}-C{cIdx + 1}
                            </div>
                          </>
                        ) : (
                          <div className="h-full flex items-center justify-center text-[10px] text-slate-400">
                            Trống
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-[11px] text-slate-500 border-t border-slate-100">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" /> Đúng giờ
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-amber-500" /> Đi muộn
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-rose-500" /> Vắng mặt
                  </span>
                </div>
                <span>Kéo thả giữa 2 vị trí để đổi chỗ ngồi học sinh</span>
              </div>
            </div>
          )}

          {activeTab === "conduct" && (
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
              <h2 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                <Award className="w-4 h-4 text-emerald-600" />
                Nhật Ký Thi Đua & Đánh Giá Nề Nếp Lớp 10A1
              </h2>

              <div className="space-y-3">
                {students.flatMap((s) => s.behaviorNotes.map((n) => ({ ...n, student: s }))).slice(0, 8).map((note) => (
                  <div
                    key={note.id}
                    className={`p-3 rounded-xl border flex items-center justify-between text-xs ${
                      note.type === "positive"
                        ? "bg-emerald-50/50 border-emerald-200 text-slate-800"
                        : "bg-rose-50/50 border-rose-200 text-slate-800"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <img src={note.student.avatar} alt={note.student.name} className="w-8 h-8 rounded-full object-cover" />
                      <div>
                        <div className="font-bold text-slate-900">
                          {note.student.name} <span className="font-normal text-slate-500">({note.student.studentId})</span>
                        </div>
                        <div className="text-slate-600">{note.content}</div>
                        <div className="text-[10px] text-slate-400 mt-0.5">{note.recordedBy} • {note.date}</div>
                      </div>
                    </div>
                    <div className="font-bold text-sm">
                      <span className={note.pointsChange > 0 ? "text-emerald-700" : "text-rose-700"}>
                        {note.pointsChange > 0 ? `+${note.pointsChange}` : note.pointsChange} đ
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "attendance" && (
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
              <h2 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-600" />
                Lịch Sử Điểm Danh FaceID / QR Code (Hôm nay - 19/08/2026)
              </h2>

              <div className="divide-y divide-slate-100">
                {students.map((stu) => {
                  const log = stu.recentAttendance[0];
                  return (
                    <div key={stu.id} className="py-2.5 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-3">
                        <img src={stu.avatar} alt={stu.name} className="w-7 h-7 rounded-full object-cover" />
                        <div>
                          <span className="font-semibold text-slate-900">{stu.name}</span>
                          <span className="text-slate-400 text-[11px] block">{stu.studentId}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-slate-600 font-mono text-[11px]">
                          {log ? log.timestamp : "06:50:00"}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                            log?.status === "Present"
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : "bg-amber-50 text-amber-700 border border-amber-200"
                          }`}
                        >
                          {log?.method === "FaceID" ? "FaceID ✓" : "QR Code ✓"}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right 1 Col: Selected Student Detail Panel & Conduct Scoring */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4 flex flex-col justify-between">
          {selectedStudent ? (
            <div className="space-y-4">
              {/* Profile Card */}
              <div className="flex items-center gap-3.5 pb-4 border-b border-slate-100">
                <img
                  src={selectedStudent.avatar}
                  alt={selectedStudent.name}
                  className="w-14 h-14 rounded-2xl object-cover ring-2 ring-emerald-500/30"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-base text-slate-900">{selectedStudent.name}</h3>
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                      Lớp {selectedStudent.className}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500">{selectedStudent.studentId} • Hạnh kiểm: {selectedStudent.conduct}</div>
                  <div className="text-xs font-semibold text-emerald-700 mt-0.5">
                    Điểm thi đua: {selectedStudent.gamificationPoints} pts
                  </div>
                </div>
              </div>

              {/* Quick Info Grid */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-[10px] text-slate-400 block">ĐTB Học Tập</span>
                  <span className="font-bold text-slate-800 text-sm">{selectedStudent.gpa} / 10</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-[10px] text-slate-400 block">Tỉ Lệ Chuyên Cần</span>
                  <span className="font-bold text-emerald-700 text-sm">{selectedStudent.attendanceRate}%</span>
                </div>
              </div>

              {/* Quick Gamification Points Scoring Actions */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <span className="text-xs font-bold text-slate-700 block">Cộng / Trừ Điểm Thi Đua Tức Thì:</span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleQuickAddPoints(selectedStudent, 10, "Phát biểu xây dựng bài xuất sắc")}
                    className="p-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
                  >
                    <Plus className="w-3.5 h-3.5" /> +10đ Phát biểu
                  </button>

                  <button
                    onClick={() => handleQuickAddPoints(selectedStudent, 15, "Đạt điểm 10 bài kiểm tra")}
                    className="p-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
                  >
                    <Award className="w-3.5 h-3.5" /> +15đ Điểm 10
                  </button>

                  <button
                    onClick={() => handleQuickAddPoints(selectedStudent, -5, "Đi học muộn")}
                    className="p-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
                  >
                    <Minus className="w-3.5 h-3.5" /> -5đ Đi muộn
                  </button>

                  <button
                    onClick={() => handleQuickAddPoints(selectedStudent, -10, "Quên bài tập về nhà")}
                    className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
                  >
                    <AlertTriangle className="w-3.5 h-3.5" /> -10đ Quên bài
                  </button>
                </div>
              </div>

              {/* Parent Contact & Direct Chat */}
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <div>
                    <span className="text-[10px] text-slate-500 block">Phụ Huynh: {selectedStudent.parentName}</span>
                    <span className="font-semibold text-slate-800">{selectedStudent.parentPhone}</span>
                  </div>
                  <button
                    onClick={() => onOpenParentChat(selectedStudent)}
                    className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-all"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    Nhắn Phụ Huynh
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-48 flex items-center justify-center text-xs text-slate-400">
              Chọn học sinh trên sơ đồ lớp để xem chi tiết & chấm thi đua
            </div>
          )}

          <div className="text-[10px] text-slate-400 text-center pt-2 border-t border-slate-100">
            Dữ liệu đồng bộ tự động vào Sổ Liên Lạc Điện Tử 2 Chiều
          </div>
        </div>
      </div>
    </div>
  );
};
