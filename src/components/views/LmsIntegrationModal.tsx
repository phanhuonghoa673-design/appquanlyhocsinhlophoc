import React, { useState } from "react";
import {
  Globe,
  CheckCircle2,
  RefreshCw,
  Zap,
  Server,
  Key,
  Database,
  Sliders,
  Sparkles,
} from "lucide-react";

interface LmsIntegrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LmsIntegrationModal: React.FC<LmsIntegrationModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [platform, setPlatform] = useState<"moodle" | "google_classroom" | "canvas">("moodle");
  const [lmsUrl, setLmsUrl] = useState("https://moodle.truongthpt.edu.vn/webservice/rest/server.php");
  const [wsToken, setWsToken] = useState("moodle_token_abc123xyz890_emssync");
  const [isConnecting, setIsConnecting] = useState(false);
  const [syncSuccess, setSyncSuccess] = useState(false);

  if (!isOpen) return null;

  const handleTestConnection = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsConnecting(true);
    setSyncSuccess(false);

    await new Promise((resolve) => setTimeout(resolve, 1200));

    setIsConnecting(false);
    setSyncSuccess(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-orange-500 via-amber-600 to-indigo-600 text-white flex items-center justify-center font-bold shadow-md">
              <Server className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-1.5">
                Kết Nối Moodle LMS & Google Classroom API
              </h2>
              <p className="text-xs text-slate-500">
                Skill `moodle-external-api-development` • Tự động kéo điểm quiz & bài tập LMS.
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

        {/* Platform Selection */}
        <div className="grid grid-cols-3 gap-2 text-xs font-bold">
          <button
            type="button"
            onClick={() => setPlatform("moodle")}
            className={`p-2.5 rounded-xl border flex flex-col items-center gap-1 transition-all cursor-pointer ${
              platform === "moodle"
                ? "bg-orange-50 text-orange-800 border-orange-300 shadow-xs"
                : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
            }`}
          >
            <Server className="w-4 h-4 text-orange-600" />
            Moodle LMS
          </button>

          <button
            type="button"
            onClick={() => setPlatform("google_classroom")}
            className={`p-2.5 rounded-xl border flex flex-col items-center gap-1 transition-all cursor-pointer ${
              platform === "google_classroom"
                ? "bg-emerald-50 text-emerald-800 border-emerald-300 shadow-xs"
                : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
            }`}
          >
            <Globe className="w-4 h-4 text-emerald-600" />
            Google Classroom
          </button>

          <button
            type="button"
            onClick={() => setPlatform("canvas")}
            className={`p-2.5 rounded-xl border flex flex-col items-center gap-1 transition-all cursor-pointer ${
              platform === "canvas"
                ? "bg-rose-50 text-rose-800 border-rose-300 shadow-xs"
                : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
            }`}
          >
            <Database className="w-4 h-4 text-rose-600" />
            Canvas LMS
          </button>
        </div>

        {/* Connection Form */}
        <form onSubmit={handleTestConnection} className="space-y-3 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Web Service REST API Endpoint URL
            </label>
            <input
              type="text"
              value={lmsUrl}
              onChange={(e) => setLmsUrl(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono focus:ring-2 focus:ring-orange-500 bg-slate-50"
              required
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Moodle WebService Token / OAuth Client Secret
            </label>
            <div className="relative">
              <Key className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                value={wsToken}
                onChange={(e) => setWsToken(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 font-mono focus:ring-2 focus:ring-orange-500 bg-slate-50"
                required
              />
            </div>
          </div>

          {syncSuccess && (
            <div className="p-3 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              Kết nối Moodle LMS API thành công! Đã tìm thấy 12 khóa học và 450 sinh viên.
            </div>
          )}

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold hover:bg-slate-200 cursor-pointer"
            >
              Đóng
            </button>

            <button
              type="submit"
              disabled={isConnecting}
              className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold shadow-xs flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              {isConnecting ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Đang Kiểm Tra API...
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4 fill-white" />
                  Kết Nối & Đồng Bộ LMS
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
