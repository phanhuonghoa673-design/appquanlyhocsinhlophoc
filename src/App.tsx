import React, { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { ExecutiveDashboard } from "./components/views/ExecutiveDashboard";
import { HomeroomClassView } from "./components/views/HomeroomClassView";
import { SubjectTeacherView } from "./components/views/SubjectTeacherView";
import { AdminOrgStructureView } from "./components/views/AdminOrgStructureView";
import { ParentStudentPortalView } from "./components/views/ParentStudentPortalView";
import { GamificationHubView } from "./components/views/GamificationHubView";
import { SmartDataNormalizerView } from "./components/views/SmartDataNormalizerView";
import { GoogleSheetsDatabaseView } from "./components/views/GoogleSheetsDatabaseView";
import { ArchitectConsultantDrawer } from "./components/views/ArchitectConsultantDrawer";
import { AttendanceScannerModal } from "./components/views/AttendanceScannerModal";
import { MoetReportExporterModal } from "./components/views/MoetReportExporterModal";
import { MfaSecurityModal } from "./components/views/MfaSecurityModal";
import { ExamAndLessonGeneratorModal } from "./components/views/ExamAndLessonGeneratorModal";
import { EducationalGameModal } from "./components/views/EducationalGameModal";
import { AiStudentEvaluatorModal } from "./components/views/AiStudentEvaluatorModal";
import { LmsIntegrationModal } from "./components/views/LmsIntegrationModal";
import { ApiKeySettingsModal } from "./components/ApiKeySettingsModal";
import { UserRole, Student, ClassRoom, UserProfile, OnlineClassroom } from "./types/ems";
import { INITIAL_USERS, INITIAL_CLASSES, INITIAL_STUDENTS, INITIAL_ONLINE_CLASSES } from "./data/mockData";
import { Trophy, FileSpreadsheet, LayoutDashboard, Sparkles, Shield, Video, Bot, Gamepad2, KeyRound } from "lucide-react";

export function App() {
  const [activeRole, setActiveRole] = useState<UserRole>("bgh");
  const [activeTopView, setActiveTopView] = useState<"role_view" | "gamification_hub" | "smart_normalizer" | "google_sheets_db">("role_view");
  
  // Modals & Drawers State
  const [isArchitectOpen, setIsArchitectOpen] = useState(false);
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [isMoetReportOpen, setIsMoetReportOpen] = useState(false);
  const [isMfaModalOpen, setIsMfaModalOpen] = useState(false);
  const [isExamGeneratorOpen, setIsExamGeneratorOpen] = useState(false);
  const [isEduGameOpen, setIsEduGameOpen] = useState(false);
  const [isAiEvaluatorOpen, setIsAiEvaluatorOpen] = useState(false);
  const [isLmsModalOpen, setIsLmsModalOpen] = useState(false);
  const [isApiKeySettingsOpen, setIsApiKeySettingsOpen] = useState(false);

  // Check initial API Key presence
  useEffect(() => {
    const key = localStorage.getItem("gemini_api_key");
    if (!key) {
      // Auto open modal if key is absent per AI_INSTRUCTIONS.md Rule 2
      setIsApiKeySettingsOpen(true);
    }
  }, []);

  // Core domain states with LocalStorage persistence
  const [users, setUsers] = useState<Record<UserRole, UserProfile>>(INITIAL_USERS);

  const [classes, setClasses] = useState<ClassRoom[]>(() => {
    const saved = localStorage.getItem("app_classes");
    return saved ? JSON.parse(saved) : INITIAL_CLASSES;
  });

  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem("app_students");
    return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
  });

  const [onlineClasses, setOnlineClasses] = useState<OnlineClassroom[]>(() => {
    const saved = localStorage.getItem("app_online_classes");
    return saved ? JSON.parse(saved) : INITIAL_ONLINE_CLASSES;
  });

  // Auto save to LocalStorage
  useEffect(() => {
    localStorage.setItem("app_classes", JSON.stringify(classes));
  }, [classes]);

  useEffect(() => {
    localStorage.setItem("app_students", JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem("app_online_classes", JSON.stringify(onlineClasses));
  }, [onlineClasses]);

  const currentUser = users[activeRole] || users.bgh;
  const currentClass = classes[0]; // 10A1
  const primaryStudent = students[0]; // Hoàng Yến Nhi

  // Sync Google Sheets Online Classes into main App classrooms if requested
  const handleImportOnlineClassesToApp = (synced: OnlineClassroom[]) => {
    setOnlineClasses(synced);
    setClasses((prev) => {
      const existingIds = new Set(prev.map((c) => c.name));
      const newItems: ClassRoom[] = synced
        .filter((sc) => !existingIds.has(sc.className.split(" - ")[0]))
        .map((sc, index) => ({
          id: `class_gs_${Date.now()}_${index}`,
          name: sc.className.split(" - ")[0] || sc.className,
          gradeLevel: (sc.gradeLevel as any) || 10,
          homeroomTeacher: sc.teacherName,
          teacherId: `tch_${index}`,
          studentCount: sc.studentCount,
          roomNumber: `Online-${sc.platform}`,
          academicYear: "2025-2026",
          totalGamificationPoints: 1200,
          weeklyRank: index + 1,
          monthlyRank: index + 1,
          gridRows: 4,
          gridCols: 6,
        }));
      return [...prev, ...newItems];
    });
  };

  // Points handler
  const handleUpdateStudentPoints = (studentId: string, delta: number, reason: string) => {
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id === studentId) {
          const newPts = Math.max(0, s.gamificationPoints + delta);
          const newNote = {
            id: `bn_${Date.now()}`,
            date: new Date().toLocaleDateString("vi-VN"),
            content: reason,
            type: delta > 0 ? ("positive" as const) : ("negative" as const),
            pointsChange: delta,
            recordedBy: currentUser.name,
          };
          return {
            ...s,
            gamificationPoints: newPts,
            behaviorNotes: [newNote, ...s.behaviorNotes],
          };
        }
        return s;
      })
    );
  };

  // Seat Swap handler
  const handleSwapSeats = (s1Id: string, s2Id: string) => {
    setStudents((prev) => {
      const s1 = prev.find((x) => x.id === s1Id);
      const s2 = prev.find((x) => x.id === s2Id);
      if (!s1 || !s2) return prev;

      const pos1 = s1.seatPosition || { row: 0, col: 0 };
      const pos2 = s2.seatPosition || { row: 0, col: 1 };

      return prev.map((s) => {
        if (s.id === s1Id) return { ...s, seatPosition: pos2 };
        if (s.id === s2Id) return { ...s, seatPosition: pos1 };
        return s;
      });
    });
  };

  // Attendance FaceID / QR success handler
  const handleAttendanceSuccess = (studentId: string, method: "FaceID" | "QRCode") => {
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id === studentId) {
          const newLog = {
            date: new Date().toLocaleDateString("vi-VN"),
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            status: "Present" as const,
            method,
          };
          return {
            ...s,
            recentAttendance: [newLog, ...s.recentAttendance],
          };
        }
        return s;
      })
    );
  };

  // Toggle MFA for current user
  const handleToggleMfa = (enabled: boolean) => {
    setUsers((prev) => ({
      ...prev,
      [activeRole]: { ...prev[activeRole], mfaEnabled: enabled },
    }));
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col font-sans">
      {/* Top Application Navigation & Role Switcher */}
      <Header
        currentUser={currentUser}
        activeRole={activeRole}
        onRoleChange={(role) => {
          setActiveRole(role);
          setActiveTopView("role_view");
        }}
        onOpenArchitect={() => setIsArchitectOpen(true)}
        onOpenScanner={() => setIsScannerOpen(true)}
        onOpenNormalizer={() => setActiveTopView("smart_normalizer")}
        onOpenGoogleSheetsDb={() => setActiveTopView("google_sheets_db")}
        onOpenExamGenerator={() => setIsExamGeneratorOpen(true)}
        onOpenEduGame={() => setIsEduGameOpen(true)}
        onOpenAiEvaluator={() => setIsAiEvaluatorOpen(true)}
        onOpenLmsModal={() => setIsLmsModalOpen(true)}
        onOpenApiKeySettings={() => setIsApiKeySettingsOpen(true)}
        onOpenMoetExport={() => setIsMoetReportOpen(true)}
        onOpenMfaModal={() => setIsMfaModalOpen(true)}
      />

      {/* Sub-navigation bar for quick modules */}
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-2.5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTopView("role_view")}
              className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                activeTopView === "role_view"
                  ? "bg-slate-900 text-white shadow-xs"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              Giao Diện Vai Trò: {currentUser.roleTitle}
            </button>

            <button
              onClick={() => setActiveTopView("google_sheets_db")}
              className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                activeTopView === "google_sheets_db"
                  ? "bg-emerald-700 text-white shadow-xs"
                  : "bg-emerald-50 text-emerald-900 border border-emerald-200 hover:bg-emerald-100"
              }`}
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              Database Google Sheets (Lớp Học Trực Tuyến)
            </button>

            <button
              onClick={() => setActiveTopView("gamification_hub")}
              className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                activeTopView === "gamification_hub"
                  ? "bg-amber-500 text-white shadow-xs"
                  : "bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100"
              }`}
            >
              <Trophy className="w-3.5 h-3.5" />
              Trung Tâm Gamification
            </button>

            <button
              onClick={() => setActiveTopView("smart_normalizer")}
              className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                activeTopView === "smart_normalizer"
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "bg-indigo-50 text-indigo-900 border border-indigo-200 hover:bg-indigo-100"
              }`}
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              Chuẩn Hóa Excel (AI)
            </button>
          </div>

          <div className="flex items-center gap-3 text-slate-500 text-[11px]">
            <span className="flex items-center gap-1 font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Google Sheets DB: {onlineClasses.length} Lớp Học Trực Tuyến
            </span>
            <button
              onClick={() => setIsMfaModalOpen(true)}
              className="text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1 cursor-pointer"
            >
              <Shield className="w-3 h-3" />
              MFA: {currentUser.mfaEnabled ? "Bật ✓" : "Chưa bật"}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6">
        {/* Top View: Google Sheets Database */}
        {activeTopView === "google_sheets_db" && (
          <GoogleSheetsDatabaseView
            onlineClasses={onlineClasses}
            onUpdateOnlineClasses={setOnlineClasses}
            onImportToAppClasses={handleImportOnlineClassesToApp}
          />
        )}

        {/* Top View 1: Gamification Hub */}
        {activeTopView === "gamification_hub" && (
          <GamificationHubView students={students} classes={classes} />
        )}

        {/* Top View 2: Smart Data Normalizer */}
        {activeTopView === "smart_normalizer" && <SmartDataNormalizerView />}

        {/* Top View 3: Role-based Views */}
        {activeTopView === "role_view" && (
          <>
            {activeRole === "bgh" && (
              <ExecutiveDashboard
                onOpenArchitectConsultant={() => setIsArchitectOpen(true)}
                onOpenMoetReport={() => setIsMoetReportOpen(true)}
              />
            )}

            {activeRole === "gv_chunhiem" && (
              <HomeroomClassView
                currentClass={currentClass}
                students={students}
                onUpdateStudentPoints={handleUpdateStudentPoints}
                onSwapSeats={handleSwapSeats}
                onOpenParentChat={(student) => {
                  setActiveRole("phuhuynh");
                }}
              />
            )}

            {activeRole === "gv_bomon" && <SubjectTeacherView />}

            {activeRole === "admin" && <AdminOrgStructureView />}

            {activeRole === "phuhuynh" && (
              <ParentStudentPortalView student={primaryStudent} />
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-4 px-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            Quản Lý Học Sinh của Giáo Viên • Tích hợp CSDL Google Sheets Lớp Học Trực Tuyến • Tuân thủ Thông tư 22/2021/TT-BGDĐT
          </span>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsArchitectOpen(true)}
              className="text-indigo-600 hover:underline font-semibold flex items-center gap-1 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" /> Tư Vấn Kiến Trúc Sư AI (5 Mục Chuẩn)
            </button>
            <span>•</span>
            <span>Zero-Data-Loss Arch</span>
          </div>
        </div>
      </footer>

      {/* AI Architect Consultant Drawer */}
      <ArchitectConsultantDrawer
        isOpen={isArchitectOpen}
        onClose={() => setIsArchitectOpen(false)}
      />

      {/* Attendance Biometric Scanner Modal */}
      <AttendanceScannerModal
        isOpen={isScannerOpen}
        onClose={() => setIsScannerOpen(false)}
        students={students}
        onAttendanceSuccess={handleAttendanceSuccess}
      />

      {/* MoET Report Exporter Modal */}
      <MoetReportExporterModal
        isOpen={isMoetReportOpen}
        onClose={() => setIsMoetReportOpen(false)}
        classes={classes}
        students={students}
      />

      {/* MFA Security & Self-Service Modal */}
      <MfaSecurityModal
        isOpen={isMfaModalOpen}
        onClose={() => setIsMfaModalOpen(false)}
        currentUser={currentUser}
        onToggleMfa={handleToggleMfa}
      />

      {/* AI Auto-Generator Exam & Slides Modal */}
      <ExamAndLessonGeneratorModal
        isOpen={isExamGeneratorOpen}
        onClose={() => setIsExamGeneratorOpen(false)}
      />

      {/* Minigame Educational Game Modal */}
      <EducationalGameModal
        isOpen={isEduGameOpen}
        onClose={() => setIsEduGameOpen(false)}
        primaryStudent={primaryStudent}
        onAwardPoints={(sId, pts, reason) => handleUpdateStudentPoints(sId, pts, reason)}
      />

      {/* AI Term-End Student Evaluation Modal (Thông tư 22) */}
      <AiStudentEvaluatorModal
        isOpen={isAiEvaluatorOpen}
        onClose={() => setIsAiEvaluatorOpen(false)}
        students={students}
        onApplyCommentToStudent={(sId, comment) => {
          handleUpdateStudentPoints(sId, 10, "Đã cập nhật Nhận xét Học bạ tự động Thông tư 22");
        }}
      />

      {/* Moodle LMS & Google Classroom Integration Modal */}
      <LmsIntegrationModal
        isOpen={isLmsModalOpen}
        onClose={() => setIsLmsModalOpen(false)}
      />

      {/* Model Selection & API Key Settings Modal (AI_INSTRUCTIONS.md) */}
      <ApiKeySettingsModal
        isOpen={isApiKeySettingsOpen}
        onClose={() => setIsApiKeySettingsOpen(false)}
      />
    </div>
  );
}

export default App;
