import React, { useState } from "react";
import {
  Network,
  Users,
  Shield,
  Key,
  Layers,
  CheckCircle,
  Move,
  Lock,
  Plus,
  Trash2,
  RefreshCw,
  History,
  Sparkles,
} from "lucide-react";
import { UserProfile } from "../../types/ems";
import { INITIAL_USERS } from "../../data/mockData";

export const AdminOrgStructureView: React.FC = () => {
  const [users, setUsers] = useState<UserProfile[]>(Object.values(INITIAL_USERS));
  const [activeTab, setActiveTab] = useState<"org" | "users" | "audit">("org");
  const [draggedItem, setDraggedItem] = useState<string | null>(null);

  // Departments structure
  const [departments, setDepartments] = useState([
    {
      id: "dept_bgh",
      name: "Ban Giám Hiệu",
      lead: "ThS. Nguyễn Văn Thành",
      membersCount: 4,
      color: "border-amber-400 bg-amber-50/50",
    },
    {
      id: "dept_toan_tin",
      name: "Tổ Toán - Tin Học",
      lead: "Thầy Trần Quang Huy",
      membersCount: 18,
      color: "border-blue-400 bg-blue-50/50",
    },
    {
      id: "dept_tunhien",
      name: "Tổ Khoa Học Tự Nhiên (Lý - Hóa - Sinh)",
      lead: "Cô Lê Thị Mai Hương",
      membersCount: 22,
      color: "border-emerald-400 bg-emerald-50/50",
    },
    {
      id: "dept_xahoii",
      name: "Tổ Khoa Học Xã Hội (Văn - Sử - Địa)",
      lead: "Cô Nguyễn Hồng Nhung",
      membersCount: 24,
      color: "border-purple-400 bg-purple-50/50",
    },
    {
      id: "dept_ngoaingu",
      name: "Tổ Ngoại Ngữ & Hợp Tác Quốc Tế",
      lead: "Thầy Đặng Thế Hùng",
      membersCount: 16,
      color: "border-pink-400 bg-pink-50/50",
    },
  ]);

  const handleDragSwap = (draggedId: string, targetId: string) => {
    const fromIndex = departments.findIndex((d) => d.id === draggedId);
    const toIndex = departments.findIndex((d) => d.id === targetId);
    if (fromIndex !== -1 && toIndex !== -1) {
      const updated = [...departments];
      const [removed] = updated.splice(fromIndex, 1);
      updated.splice(toIndex, 0, removed);
      setDepartments(updated);
    }
  };

  return (
    <div className="space-y-6">
      {/* Admin Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200">
              Quản Trị Hệ Thống Toàn Trường (Admin)
            </span>
            <span className="text-xs text-slate-500">• Kỹ sư Đỗ Minh Tuấn • Bảo Toàn Lịch Sử CSDL</span>
          </div>
          <h1 className="text-xl font-bold text-slate-900 mt-1">
            Cơ Cấu Tổ Chức Kéo-Thả, Định Danh Người Dùng & An Ninh CSDL
          </h1>
          <p className="text-xs text-slate-500">
            Thay đổi nhân sự, phòng ban linh hoạt không đứt gãy luồng dữ liệu lịch sử, giám sát xác thực MFA và Audit Log.
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl shrink-0 self-start md:self-auto">
          <button
            onClick={() => setActiveTab("org")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === "org"
                ? "bg-white text-purple-700 shadow-xs font-semibold"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Network className="w-3.5 h-3.5 inline mr-1" />
            Cơ Cấu Tổ Chức
          </button>
          <button
            onClick={() => setActiveTab("users")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === "users"
                ? "bg-white text-purple-700 shadow-xs font-semibold"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Users className="w-3.5 h-3.5 inline mr-1" />
            Định Danh & Phân Quyền
          </button>
          <button
            onClick={() => setActiveTab("audit")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === "audit"
                ? "bg-white text-purple-700 shadow-xs font-semibold"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <History className="w-3.5 h-3.5 inline mr-1" />
            Audit Log An Ninh
          </button>
        </div>
      </div>

      {/* TAB 1: ORG RESTRUCTURING DRAG & DROP */}
      {activeTab === "org" && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-sm text-slate-900">
                Sơ Đồ Phân Cấp Phòng Ban & Tổ Chuyên Môn (Kéo-Thả)
              </h2>
              <p className="text-xs text-slate-500">
                Kéo thả các khối để sắp xếp lại cây phân cấp mà không mất liên kết dữ liệu điểm và học sinh cũ
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
              <CheckCircle className="w-4 h-4" /> Zero Historical Data Loss (Active)
            </div>
          </div>

          {/* Draggable department cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {departments.map((dept, index) => (
              <div
                key={dept.id}
                draggable
                onDragStart={() => setDraggedItem(dept.id)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (draggedItem && draggedItem !== dept.id) {
                    handleDragSwap(draggedItem, dept.id);
                    setDraggedItem(null);
                  }
                }}
                className={`p-4 rounded-xl border-2 transition-all cursor-move ${dept.color} hover:shadow-sm`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-slate-400">0{index + 1}</span>
                    <h3 className="font-bold text-sm text-slate-900">{dept.name}</h3>
                  </div>
                  <Move className="w-4 h-4 text-slate-400" />
                </div>
                <div className="mt-2 text-xs text-slate-600 flex justify-between">
                  <span>Trưởng ban/Tổ trưởng: <strong>{dept.lead}</strong></span>
                  <span className="font-semibold text-indigo-700">{dept.membersCount} Cán bộ GV</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: USER MANAGEMENT & ROLE ASSIGNMENTS */}
      {activeTab === "users" && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-sm text-slate-900">Danh Sách Tài Khoản & Cấu Hình MFA</h2>
            <span className="text-xs text-slate-500">{users.length} tài khoản mẫu hệ thống</span>
          </div>

          <div className="divide-y divide-slate-100">
            {users.map((usr) => (
              <div key={usr.id} className="py-3 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <img src={usr.avatar} alt={usr.name} className="w-9 h-9 rounded-full object-cover" />
                  <div>
                    <span className="font-bold text-slate-900">{usr.name}</span>
                    <span className="text-slate-500 block text-[11px]">{usr.email} • {usr.roleTitle}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      usr.mfaEnabled
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-amber-50 text-amber-700 border border-amber-200"
                    }`}
                  >
                    {usr.mfaEnabled ? "MFA Đã Bật ✓" : "Chưa Bật MFA"}
                  </span>
                  <span className="text-slate-400 font-mono text-[11px]">{usr.id}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: AUDIT LOG */}
      {activeTab === "audit" && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
          <h2 className="font-bold text-sm text-slate-900">Nhật Ký An Ninh & Kiểm Soát Thay Đổi (Audit Trail)</h2>

          <div className="space-y-2 font-mono text-xs">
            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 flex justify-between">
              <span>[2026-08-19 08:14:02] ADMIN (usr_adm_01) đã phê duyệt cấu hình phân quyền RBAC Môn Toán 10</span>
              <span className="text-emerald-600 font-bold">SUCCESS (200)</span>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 flex justify-between">
              <span>[2026-08-19 07:45:10] GV_CHUNHIEM (usr_gvcn_01) hoán đổi vị trí chỗ ngồi H1-C1 và H1-C2 lớp 10A1</span>
              <span className="text-emerald-600 font-bold">COMMITTED</span>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 flex justify-between">
              <span>[2026-08-19 06:48:15] FACEID_GATEWAY ghi nhận điểm danh học sinh HS20260001 (Hoàng Yến Nhi)</span>
              <span className="text-blue-600 font-bold">MATCH_99.8%</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
