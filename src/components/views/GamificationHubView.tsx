import React, { useState } from "react";
import {
  Trophy,
  Award,
  Crown,
  Flame,
  Sparkles,
  Sliders,
  Plus,
  Minus,
  Check,
  Zap,
} from "lucide-react";
import confetti from "canvas-confetti";
import { Student, ClassRoom, GamificationBadge, GamificationRule } from "../../types/ems";
import { INITIAL_BADGES, INITIAL_RULES } from "../../data/mockData";

interface GamificationHubViewProps {
  students: Student[];
  classes: ClassRoom[];
}

export const GamificationHubView: React.FC<GamificationHubViewProps> = ({
  students,
  classes,
}) => {
  const [rules, setRules] = useState<GamificationRule[]>(INITIAL_RULES);
  const [timeFilter, setTimeFilter] = useState<"week" | "month" | "year">("week");
  const [activeTab, setActiveTab] = useState<"leaderboard" | "badges" | "rules">("leaderboard");

  const sortedStudents = [...students].sort((a, b) => b.gamificationPoints - a.gamificationPoints);
  const sortedClasses = [...classes].sort((a, b) => b.totalGamificationPoints - a.totalGamificationPoints);

  const top1 = sortedStudents[0];
  const top2 = sortedStudents[1];
  const top3 = sortedStudents[2];

  const handleToggleRule = (ruleId: string) => {
    setRules((prev) =>
      prev.map((r) => (r.id === ruleId ? { ...r, enabled: !r.enabled } : r))
    );
  };

  const handleCelebration = () => {
    confetti({
      particleCount: 100,
      spread: 90,
      origin: { y: 0.6 },
    });
  };

  return (
    <div className="space-y-6">
      {/* Gamification Banner */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-white/20 text-white border border-white/30 flex items-center gap-1">
                <Crown className="w-3.5 h-3.5" /> Mô Hình Thi Đua Số Hóa Toàn Trường
              </span>
              <span className="text-xs text-amber-100">Cúp Tuần 24 • Tự Động Xếp Hạng</span>
            </div>
            <h1 className="text-2xl font-black text-white tracking-tight">
              Trung Tâm Thi Đua, Gamification & Vinh Danh Học Đường
            </h1>
            <p className="text-xs text-amber-100 max-w-2xl">
              Hệ thống tích điểm tự động theo tiêu chuẩn chuyên cần, đóng góp học tập và danh hiệu huy hiệu danh dự.
            </p>
          </div>

          <button
            onClick={handleCelebration}
            className="px-4 py-2 bg-white hover:bg-amber-50 text-amber-900 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md transition-all active:scale-95 shrink-0 self-start md:self-auto"
          >
            <Sparkles className="w-4 h-4 text-amber-600" />
            Vinh Danh Ngay (Pháo Hoa)
          </button>
        </div>
      </div>

      {/* Tabs Switcher */}
      <div className="flex items-center gap-2 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-xs">
        <button
          onClick={() => setActiveTab("leaderboard")}
          className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
            activeTab === "leaderboard"
              ? "bg-amber-50 text-amber-900 border border-amber-200 shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Trophy className="w-4 h-4 text-amber-500" />
          Bảng Xếp Hạng Cá Nhân & Lớp
        </button>

        <button
          onClick={() => setActiveTab("badges")}
          className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
            activeTab === "badges"
              ? "bg-amber-50 text-amber-900 border border-amber-200 shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Award className="w-4 h-4 text-amber-500" />
          Kho Huy Hiệu & Tiêu Chí Đạt
        </button>

        <button
          onClick={() => setActiveTab("rules")}
          className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
            activeTab === "rules"
              ? "bg-amber-50 text-amber-900 border border-amber-200 shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Sliders className="w-4 h-4 text-amber-500" />
          Cấu Hình Điểm Thi Đua ({rules.length} Quy Tắc)
        </button>
      </div>

      {/* TAB 1: LEADERBOARDS & PODIUM */}
      {activeTab === "leaderboard" && (
        <div className="space-y-6">
          {/* Top 3 Podium Visual */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <h2 className="font-bold text-sm text-slate-900 text-center mb-6">
              👑 TOP 3 GƯƠNG MẶT XUẤT SẮC TOÀN TRƯỜNG - TUẦN 24
            </h2>

            <div className="flex items-end justify-center gap-4 sm:gap-8 max-w-xl mx-auto pt-4">
              {/* Rank 2 (Silver) */}
              {top2 && (
                <div className="flex flex-col items-center flex-1">
                  <img
                    src={top2.avatar}
                    alt={top2.name}
                    className="w-14 h-14 rounded-full object-cover ring-4 ring-slate-300 shadow-md mb-2"
                  />
                  <span className="text-xs font-bold text-slate-900 text-center line-clamp-1">{top2.name}</span>
                  <span className="text-[10px] text-slate-500 font-semibold">{top2.className} • {top2.gamificationPoints} pts</span>
                  <div className="w-full h-24 bg-gradient-to-t from-slate-200 to-slate-100 rounded-t-2xl flex items-center justify-center font-black text-2xl text-slate-400 mt-2 border-t-2 border-slate-300">
                    🥈
                  </div>
                </div>
              )}

              {/* Rank 1 (Gold - Center & Tallest) */}
              {top1 && (
                <div className="flex flex-col items-center flex-1 -mt-6">
                  <div className="relative">
                    <Crown className="w-6 h-6 text-amber-500 absolute -top-5 left-1/2 -translate-x-1/2 animate-bounce" />
                    <img
                      src={top1.avatar}
                      alt={top1.name}
                      className="w-18 h-18 rounded-full object-cover ring-4 ring-amber-400 shadow-xl mb-2"
                    />
                  </div>
                  <span className="text-xs font-black text-amber-900 text-center line-clamp-1">{top1.name}</span>
                  <span className="text-[11px] font-bold text-amber-600">{top1.className} • {top1.gamificationPoints} pts</span>
                  <div className="w-full h-32 bg-gradient-to-t from-amber-300 to-amber-100 rounded-t-2xl flex items-center justify-center font-black text-3xl text-amber-600 mt-2 border-t-2 border-amber-400 shadow-md">
                    🥇
                  </div>
                </div>
              )}

              {/* Rank 3 (Bronze) */}
              {top3 && (
                <div className="flex flex-col items-center flex-1">
                  <img
                    src={top3.avatar}
                    alt={top3.name}
                    className="w-14 h-14 rounded-full object-cover ring-4 ring-amber-700/40 shadow-md mb-2"
                  />
                  <span className="text-xs font-bold text-slate-900 text-center line-clamp-1">{top3.name}</span>
                  <span className="text-[10px] text-slate-500 font-semibold">{top3.className} • {top3.gamificationPoints} pts</span>
                  <div className="w-full h-20 bg-gradient-to-t from-amber-100 to-orange-50 rounded-t-2xl flex items-center justify-center font-black text-2xl text-amber-800/60 mt-2 border-t-2 border-amber-300">
                    🥉
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Full ranking list */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
            <h3 className="font-bold text-xs text-slate-700 uppercase tracking-wider mb-3">
              Bảng Tổng Sắp Thi Đua Học Sinh
            </h3>
            <div className="divide-y divide-slate-100">
              {sortedStudents.map((stu, idx) => (
                <div key={stu.id} className="py-2.5 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold text-slate-400 w-5 text-center">{idx + 1}</span>
                    <img src={stu.avatar} alt={stu.name} className="w-7 h-7 rounded-full object-cover" />
                    <div>
                      <span className="font-bold text-slate-900">{stu.name}</span>
                      <span className="text-slate-400 text-[11px] block">{stu.className} • {stu.studentId}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-extrabold text-amber-700">{stu.gamificationPoints} pts</span>
                    <span className="block text-[10px] text-slate-400">ĐTB {stu.gpa}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: BADGES CATALOG */}
      {activeTab === "badges" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {INITIAL_BADGES.map((badge) => (
            <div
              key={badge.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 text-white flex items-center justify-center shadow-md">
                    <Crown className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                    +{badge.pointValue} điểm
                  </span>
                </div>
                <h3 className="font-bold text-sm text-slate-900">{badge.name}</h3>
                <p className="text-xs text-slate-600 mt-1">{badge.description}</p>
                <div className="mt-3 p-2 rounded-lg bg-slate-50 border border-slate-100 text-[10px] text-slate-500">
                  <strong>Điều kiện:</strong> {badge.criteria}
                </div>
              </div>
              <span className="text-[10px] font-bold uppercase text-amber-600 mt-4 block">
                Độ hiếm: {badge.rarity}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: RULES CONFIGURATION */}
      {activeTab === "rules" && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div>
            <h2 className="font-bold text-sm text-slate-900">
              Quy Tắc Tính Điểm Tự Động & Thang Đo Kỷ Luật
            </h2>
            <p className="text-xs text-slate-500">Quản trị viên và BGH có thể kích hoạt/tắt hoặc điều chỉnh trọng số điểm thi đua</p>
          </div>

          <div className="divide-y divide-slate-100">
            {rules.map((r) => (
              <div key={r.id} className="py-3 flex items-center justify-between text-xs">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900">{r.name}</span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
                      {r.category}
                    </span>
                  </div>
                  <p className="text-slate-500 text-[11px] mt-0.5">{r.description}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`font-black text-sm ${
                      r.pointsChange > 0 ? "text-emerald-700" : "text-rose-700"
                    }`}
                  >
                    {r.pointsChange > 0 ? `+${r.pointsChange}` : r.pointsChange} đ
                  </span>
                  <button
                    onClick={() => handleToggleRule(r.id)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                      r.enabled
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-slate-100 text-slate-400"
                    }`}
                  >
                    {r.enabled ? "Đang Bật ✓" : "Tạm Dừng"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
