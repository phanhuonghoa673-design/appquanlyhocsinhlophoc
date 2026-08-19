import React, { useState } from "react";
import {
  MessageSquare,
  BookOpen,
  Award,
  Clock,
  Send,
  CheckCircle,
  Sparkles,
  Phone,
  Paperclip,
  Check,
  Flame,
  Crown,
  FileText,
} from "lucide-react";
import confetti from "canvas-confetti";
import { Student, ElectronicContactEntry, ChatMessage } from "../../types/ems";
import { INITIAL_CONTACT_ENTRIES, INITIAL_CHAT_MESSAGES, INITIAL_BADGES } from "../../data/mockData";

interface ParentStudentPortalViewProps {
  student: Student;
}

export const ParentStudentPortalView: React.FC<ParentStudentPortalViewProps> = ({ student }) => {
  const [activeTab, setActiveTab] = useState<"contact" | "chat" | "gamification" | "attendance">("contact");
  const [contactEntries, setContactEntries] = useState<ElectronicContactEntry[]>(INITIAL_CONTACT_ENTRIES);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(INITIAL_CHAT_MESSAGES);
  const [parentReplyText, setParentReplyText] = useState("");
  const [chatInput, setChatInput] = useState("");

  const handleSendParentFeedback = (entryId: string) => {
    if (!parentReplyText.trim()) return;
    setContactEntries((prev) =>
      prev.map((entry) =>
        entry.id === entryId
          ? {
              ...entry,
              parentAcknowledged: true,
              parentFeedback: parentReplyText,
              feedbackTimestamp: new Date().toLocaleString("vi-VN"),
            }
          : entry
      )
    );
    setParentReplyText("");
  };

  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    const newMsg: ChatMessage = {
      id: `msg_${Date.now()}`,
      senderId: "usr_ph_01",
      senderName: "Anh Hoàng Minh Đức",
      senderRole: "Phụ huynh",
      recipientId: "usr_gvcn_01",
      content: chatInput,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) + " - Hôm nay",
      isRead: true,
    };
    setChatMessages([...chatMessages, newMsg]);
    setChatInput("");
  };

  return (
    <div className="space-y-6">
      {/* Student & Parent Header Banner */}
      <div className="bg-gradient-to-r from-rose-900 via-purple-950 to-indigo-950 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={student.avatar}
              alt={student.name}
              className="w-16 h-16 rounded-2xl object-cover ring-4 ring-rose-400/30"
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-white">{student.name}</h1>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-rose-500/30 text-rose-200 border border-rose-400/30 font-semibold">
                  Lớp {student.className} • {student.studentId}
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-1">
                Phụ Huynh: <strong>{student.parentName}</strong> ({student.parentPhone}) • GVCN: Cô Lê Thị Mai Hương
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white/10 p-3 rounded-2xl border border-white/10 backdrop-blur-xs">
            <div className="text-center px-2">
              <span className="text-[10px] text-slate-300 uppercase block">ĐTB Chung</span>
              <span className="text-xl font-extrabold text-amber-300">{student.gpa}</span>
            </div>
            <div className="w-px h-8 bg-white/20" />
            <div className="text-center px-2">
              <span className="text-[10px] text-slate-300 uppercase block">Chuyên Cần</span>
              <span className="text-xl font-extrabold text-emerald-300">{student.attendanceRate}%</span>
            </div>
            <div className="w-px h-8 bg-white/20" />
            <div className="text-center px-2">
              <span className="text-[10px] text-slate-300 uppercase block">Điểm Thi Đua</span>
              <span className="text-xl font-extrabold text-purple-300">{student.gamificationPoints}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-xs overflow-x-auto">
        <button
          onClick={() => setActiveTab("contact")}
          className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shrink-0 ${
            activeTab === "contact"
              ? "bg-rose-50 text-rose-700 border border-rose-200 shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <BookOpen className="w-4 h-4" />
          Sổ Liên Lạc Điện Tử 2 Chiều
        </button>

        <button
          onClick={() => setActiveTab("chat")}
          className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shrink-0 ${
            activeTab === "chat"
              ? "bg-rose-50 text-rose-700 border border-rose-200 shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          Trao Đổi Với Giáo Viên
        </button>

        <button
          onClick={() => setActiveTab("gamification")}
          className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shrink-0 ${
            activeTab === "gamification"
              ? "bg-rose-50 text-rose-700 border border-rose-200 shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Award className="w-4 h-4" />
          Huy Hiệu & Vinh Danh Học Tập
        </button>

        <button
          onClick={() => setActiveTab("attendance")}
          className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shrink-0 ${
            activeTab === "attendance"
              ? "bg-rose-50 text-rose-700 border border-rose-200 shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Clock className="w-4 h-4" />
          Nhật Ký FaceID / Cổng Trường
        </button>
      </div>

      {/* TAB 1: 2-WAY ELECTRONIC CONTACT BOOK */}
      {activeTab === "contact" && (
        <div className="space-y-4">
          {contactEntries.map((entry) => (
            <div key={entry.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-slate-900">
                    Báo Cáo Ngày {entry.date} (Lớp {student.className})
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
                    {entry.attendanceStatus}
                  </span>
                </div>
                <span className="text-xs font-bold text-purple-700">+{entry.dayPoints} điểm thi đua</span>
              </div>

              {/* Highlights & Teacher Remarks */}
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs text-slate-700">
                <div className="font-semibold text-slate-900 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  Nhận xét của Giáo viên Chủ nhiệm (Cô Hương):
                </div>
                <p className="leading-relaxed">{entry.homeroomRemarks}</p>
                <div className="text-[11px] text-slate-500 pt-1 font-mono">{entry.dailyHighlights}</div>
              </div>

              {/* 2-Way Parent Feedback Box */}
              <div className="p-3.5 rounded-xl bg-rose-50/60 border border-rose-200 space-y-2 text-xs">
                <div className="flex items-center justify-between text-rose-900 font-bold">
                  <span>Phản hồi hai chiều của Phụ huynh:</span>
                  {entry.parentAcknowledged && (
                    <span className="text-[11px] font-semibold text-emerald-700 flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Đã xác nhận lúc {entry.feedbackTimestamp}
                    </span>
                  )}
                </div>

                {entry.parentFeedback ? (
                  <p className="text-slate-800 italic bg-white p-2.5 rounded-lg border border-rose-100">
                    "{entry.parentFeedback}"
                  </p>
                ) : (
                  <div className="space-y-2">
                    <textarea
                      rows={2}
                      value={parentReplyText}
                      onChange={(e) => setParentReplyText(e.target.value)}
                      placeholder="Nhập lời nhắn hoặc xác nhận của gia đình gửi cô giáo chủ nhiệm..."
                      className="w-full text-xs p-2.5 rounded-lg border border-rose-200 bg-white focus:outline-rose-500"
                    />
                    <button
                      onClick={() => handleSendParentFeedback(entry.id)}
                      className="px-4 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1 shadow-xs"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Gửi Phản Hồi Cho Cô Giáo
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: LIVE 2-WAY CHAT */}
      {activeTab === "chat" && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col h-[500px]">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80"
                alt="Cô Hương"
                className="w-9 h-9 rounded-full object-cover"
              />
              <div>
                <h3 className="font-bold text-xs text-slate-900">Cô Lê Thị Mai Hương</h3>
                <span className="text-[10px] text-emerald-600 font-medium">● Đang trực tuyến (GVCN 10A1)</span>
              </div>
            </div>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 overflow-y-auto py-4 space-y-3">
            {chatMessages.map((msg) => {
              const isMe = msg.senderId === "usr_ph_01";
              return (
                <div key={msg.id} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-md rounded-2xl px-4 py-2.5 text-xs ${
                      isMe
                        ? "bg-rose-600 text-white rounded-tr-xs"
                        : "bg-slate-100 text-slate-800 rounded-tl-xs border border-slate-200"
                    }`}
                  >
                    <div className="text-[10px] opacity-75 font-semibold mb-0.5">{msg.senderName}</div>
                    <p className="leading-relaxed">{msg.content}</p>
                    {msg.attachmentName && (
                      <div className="mt-2 p-2 bg-white/20 rounded-lg flex items-center gap-2 text-[11px] font-semibold">
                        <FileText className="w-4 h-4" />
                        <span className="truncate">{msg.attachmentName}</span>
                      </div>
                    )}
                    <span className="text-[9px] opacity-70 block text-right mt-1">{msg.timestamp}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Chat Input */}
          <div className="pt-3 border-t border-slate-200 flex items-center gap-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendChat()}
              placeholder="Nhập tin nhắn gửi giáo viên chủ nhiệm..."
              className="flex-1 text-xs p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:outline-rose-500"
            />
            <button
              onClick={handleSendChat}
              className="p-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl shadow-xs transition-all"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* TAB 3: GAMIFICATION TROPHIES & BADGES */}
      {activeTab === "gamification" && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-5">
          <div>
            <h2 className="font-bold text-sm text-slate-900 flex items-center gap-2">
              <Crown className="w-4 h-4 text-amber-500" />
              Tủ Huy Hiệu & Danh Hiệu Thi Đua Của Em Hoàng Yến Nhi
            </h2>
            <p className="text-xs text-slate-500">Tích lũy từ nỗ lực học tập, phát biểu và chuyên cần gương mẫu</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5">
            {INITIAL_BADGES.map((badge) => {
              const isUnlocked = student.badges.includes(badge.id);
              return (
                <div
                  key={badge.id}
                  className={`p-4 rounded-xl border flex flex-col justify-between transition-all ${
                    isUnlocked
                      ? "bg-gradient-to-br from-amber-50/50 to-orange-50/50 border-amber-300 shadow-xs"
                      : "bg-slate-50 border-slate-200 opacity-60"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-xs">
                        <Crown className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white border border-amber-200 text-amber-800">
                        +{badge.pointValue} pts
                      </span>
                    </div>
                    <h3 className="font-bold text-xs text-slate-900">{badge.name}</h3>
                    <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">{badge.description}</p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-amber-200/50 text-[10px] font-semibold text-emerald-700">
                    {isUnlocked ? "✓ Đã Đạt Được" : "Chưa mở khóa"}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: ATTENDANCE TIMELINE */}
      {activeTab === "attendance" && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
          <h2 className="font-bold text-sm text-slate-900 flex items-center gap-2">
            <Clock className="w-4 h-4 text-emerald-600" />
            Nhật Ký Quẹt Thẻ / FaceID Cổng Trường (30 Ngày Gần Nhất)
          </h2>

          <div className="divide-y divide-slate-100">
            {student.recentAttendance.map((att, idx) => (
              <div key={idx} className="py-3 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
                    ✓
                  </div>
                  <div>
                    <span className="font-bold text-slate-900">Ngày {att.date}</span>
                    <span className="text-slate-500 block text-[11px]">
                      Hình thức: <strong>{att.method} Biometric Gateway</strong>
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-mono text-slate-700 font-bold">{att.timestamp}</span>
                  <span className="block text-[10px] text-emerald-600 font-semibold">Đúng Giờ</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
