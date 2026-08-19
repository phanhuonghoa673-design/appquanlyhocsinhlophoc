import React from "react";
import {
  Shield,
  Sparkles,
  UserCheck,
  Bell,
  Sliders,
  QrCode,
  FileSpreadsheet,
  GraduationCap,
  KeyRound,
  FileCheck,
} from "lucide-react";
import { UserProfile, UserRole } from "../types/ems";

interface HeaderProps {
  currentUser?: UserProfile;
  activeRole?: UserRole;
  onRoleChange?: (role: UserRole) => void;
  onSelectRole?: (role: UserRole) => void;
  onOpenArchitect: () => void;
  onOpenScanner: () => void;
  onOpenNormalizer: () => void;
  onOpenGoogleSheetsDb?: () => void;
  onOpenExamGenerator?: () => void;
  onOpenEduGame?: () => void;
  onOpenAiEvaluator?: () => void;
  onOpenLmsModal?: () => void;
  onOpenApiKeySettings?: () => void;
  onOpenMoetExport?: () => void;
  onOpenMoetReport?: () => void;
  onOpenMfaModal: () => void;
  unreadNotifications?: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentUser,
  activeRole,
  onRoleChange,
  onSelectRole,
  onOpenArchitect,
  onOpenScanner,
  onOpenNormalizer,
  onOpenGoogleSheetsDb,
  onOpenExamGenerator,
  onOpenEduGame,
  onOpenAiEvaluator,
  onOpenLmsModal,
  onOpenApiKeySettings,
  onOpenMoetExport,
  onOpenMoetReport,
  onOpenMfaModal,
  unreadNotifications = 0,
}) => {
  const currentRole: UserRole = currentUser?.role || activeRole || "bgh";
  const handleRoleSwitch = onRoleChange || onSelectRole || (() => {});
  const handleMoetExport = onOpenMoetExport || onOpenMoetReport || (() => {});

  const roleBadges: Record<UserRole, { label: string; color: string; desc: string }> = {
    bgh: { label: "Ban Giám Hiệu", color: "bg-amber-100 text-amber-800 border-amber-300", desc: "Analytics & Chiến lược" },
    gv_chunhiem: { label: "GV Chủ Nhiệm", color: "bg-emerald-100 text-emerald-800 border-emerald-300", desc: "Nề nếp & Sơ đồ lớp" },
    gv_bomon: { label: "GV Bộ Môn", color: "bg-blue-100 text-blue-800 border-blue-300", desc: "Sổ điểm & Học liệu" },
    admin: { label: "Quản Trị Viên", color: "bg-purple-100 text-purple-800 border-purple-300", desc: "Cơ cấu & Định danh" },
    phuhuynh: { label: "Phụ Huynh / HS", color: "bg-rose-100 text-rose-800 border-rose-300", desc: "Sổ liên lạc 2 chiều" },
  };

  const currentBadge = roleBadges[currentRole] || roleBadges.bgh;
  const userName = currentUser?.name || (currentRole === "bgh" ? "ThS. Nguyễn Văn Thành" : currentRole === "gv_chunhiem" ? "Cô Lê Thị Mai Hương" : currentRole === "gv_bomon" ? "Thầy Trần Quang Huy" : currentRole === "admin" ? "Kỹ sư Đỗ Minh Tuấn" : "Anh Hoàng Minh Đức");
  const userAvatar = currentUser?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80";
  const isMfa = currentUser?.mfaEnabled ?? true;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Brand & System Identity */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 via-teal-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-emerald-200">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-base sm:text-lg text-slate-900 tracking-tight">
                  Quản Lý Học Sinh của Giáo Viên
                </span>
                <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 tracking-wider">
                  Google Sheets DB
                </span>
              </div>
              <p className="text-xs text-slate-500 hidden sm:block">Hệ thống Quản lý Học sinh & CSDL Lớp học trực tuyến</p>
            </div>
          </div>

          {/* Quick Action Tools Bar */}
          <div className="hidden lg:flex items-center gap-1.5">
            {onOpenApiKeySettings && (
              <div className="flex flex-col items-start mr-1">
                <button
                  onClick={onOpenApiKeySettings}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold text-rose-800 bg-rose-50 hover:bg-rose-100 transition-colors border border-rose-300 shadow-2xs cursor-pointer"
                  title="Cấu hình Gemini API Key và chọn Model"
                >
                  <KeyRound className="w-3.5 h-3.5 text-rose-600" />
                  Settings (API Key)
                </button>
                <a
                  href="https://aistudio.google.com/api-keys"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] text-rose-600 font-extrabold hover:underline leading-tight mt-0.5 animate-pulse"
                >
                  Lấy API key để sử dụng app ➔
                </a>
              </div>
            )}
            {onOpenGoogleSheetsDb && (
              <button
                onClick={onOpenGoogleSheetsDb}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 transition-colors border border-emerald-200 cursor-pointer"
                title="Kết nối CSDL danh sách lớp học trực tuyến Google Sheets"
              >
                <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
                Google Sheets DB
              </button>
            )}

            {onOpenExamGenerator && (
              <button
                onClick={onOpenExamGenerator}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-indigo-800 bg-indigo-50 hover:bg-indigo-100 transition-colors border border-indigo-200 cursor-pointer"
                title="AI Auto-Generator: Đề thi Word (.docx) & Slide Powerpoint (.pptx)"
              >
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                Đề Thi & Slide AI
              </button>
            )}

            {onOpenAiEvaluator && (
              <button
                onClick={onOpenAiEvaluator}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-purple-800 bg-purple-50 hover:bg-purple-100 transition-colors border border-purple-200 cursor-pointer"
                title="Trợ lý AI viết nhận xét học bạ Thông tư 22"
              >
                <FileCheck className="w-3.5 h-3.5 text-purple-600" />
                AI Nhận Xét Học Bạ
              </button>
            )}

            {onOpenEduGame && (
              <button
                onClick={onOpenEduGame}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-amber-800 bg-amber-50 hover:bg-amber-100 transition-colors border border-amber-200 cursor-pointer"
                title="Minigame học tập Rồng Tri Thức"
              >
                <GraduationCap className="w-3.5 h-3.5 text-amber-600" />
                Minigame Học Tập
              </button>
            )}

            {onOpenLmsModal && (
              <button
                onClick={onOpenLmsModal}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-orange-800 bg-orange-50 hover:bg-orange-100 transition-colors border border-orange-200 cursor-pointer"
                title="Kết nối Moodle LMS / Google Classroom API"
              >
                <Sliders className="w-3.5 h-3.5 text-orange-600" />
                LMS Moodle
              </button>
            )}
          </div>

            <button
              onClick={onOpenScanner}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors border border-slate-200 cursor-pointer"
              title="Điểm danh FaceID / QR Code tương tác"
            >
              <QrCode className="w-3.5 h-3.5 text-blue-600" />
              Điểm danh FaceID/QR
            </button>

            <button
              onClick={onOpenNormalizer}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors border border-slate-200 cursor-pointer"
              title="Công cụ chuẩn hóa và import dữ liệu thông minh"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-indigo-600" />
              Chuẩn Hóa Excel (AI)
            </button>

            <button
              onClick={handleMoetExport}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors border border-slate-200 cursor-pointer"
              title="Báo cáo chuẩn Bộ Giáo dục & Đào tạo"
            >
              <FileCheck className="w-3.5 h-3.5 text-amber-600" />
              Báo cáo Bộ GD&ĐT
            </button>
          </div>

          {/* Right Section: Role Switcher & AI Architect Trigger */}
          <div className="flex items-center gap-3">
            {/* AI EdTech Architect Copilot Button */}
            <button
              onClick={onOpenArchitect}
              className="relative inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:opacity-95 shadow-md shadow-indigo-100 transition-all transform active:scale-95"
            >
              <Sparkles className="w-4 h-4 animate-pulse" />
              <span className="hidden sm:inline">Trợ Lý Kiến Trúc Sư AI</span>
              <span className="sm:hidden">Kiến Trúc Sư</span>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
              </span>
            </button>

            {/* Role Switcher Dropdown */}
            <div className="flex items-center gap-2 bg-slate-50 p-1 rounded-xl border border-slate-200">
              <div className="relative">
                <select
                  value={currentRole}
                  onChange={(e) => handleRoleSwitch(e.target.value as UserRole)}
                  className="text-xs font-medium text-slate-800 bg-transparent pr-7 pl-2 py-1 focus:outline-hidden cursor-pointer"
                  aria-label="Chọn vai trò người dùng"
                >
                  <option value="bgh">🏛️ Ban Giám Hiệu</option>
                  <option value="gv_chunhiem">👩‍🏫 GV Chủ Nhiệm (10A1)</option>
                  <option value="gv_bomon">📐 GV Bộ Môn (Toán)</option>
                  <option value="admin">⚙️ Quản Trị Viên</option>
                  <option value="phuhuynh">👨‍👩‍👧 Phụ Huynh / Học Sinh</option>
                </select>
              </div>

              {/* MFA Status indicator */}
              <button
                onClick={onOpenMfaModal}
                className={`p-1.5 rounded-lg text-xs flex items-center gap-1 transition-all ${
                  isMfa
                    ? "text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200"
                    : "text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200"
                }`}
                title={isMfa ? "Bảo mật MFA đang BẬT (TOTP/OTP)" : "Bảo mật MFA TẮT - Nhấn để cấu hình"}
              >
                <Shield className="w-3.5 h-3.5" />
                <span className="hidden xl:inline text-[11px] font-medium">
                  {isMfa ? "MFA Active" : "Bật MFA"}
                </span>
              </button>
            </div>

            {/* User Avatar & Info */}
            <div className="flex items-center gap-2.5 pl-2 border-l border-slate-200">
              <img
                src={userAvatar}
                alt={userName}
                className="w-8 h-8 rounded-full object-cover ring-2 ring-indigo-500/20"
              />
              <div className="hidden md:block text-left">
                <div className="text-xs font-semibold text-slate-800 leading-tight">{userName}</div>
                <div className="text-[10px] text-slate-500">{currentBadge.label}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
