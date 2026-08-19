import React, { useState, useEffect } from "react";
import {
  KeyRound,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  ShieldCheck,
  Zap,
  Layers,
} from "lucide-react";

interface ApiKeySettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave?: (apiKey: string, selectedModel: string) => void;
}

export type GeminiModel = "gemini-3-flash-preview" | "gemini-3-pro-preview" | "gemini-2.5-flash";

export const MODEL_OPTIONS: { id: GeminiModel; name: string; desc: string; isDefault?: boolean }[] = [
  {
    id: "gemini-3-flash-preview",
    name: "Gemini 3 Flash Preview",
    desc: "Model mặc định - Phản hồi siêu nhanh, tối ưu chi phí & Quota",
    isDefault: true,
  },
  {
    id: "gemini-3-pro-preview",
    name: "Gemini 3 Pro Preview",
    desc: "Model cao cấp - Khả năng suy luận & lập kế hoạch chuyên sâu",
  },
  {
    id: "gemini-2.5-flash",
    name: "Gemini 2.5 Flash",
    desc: "Model dự phòng ổn định - Tốc độ cao & quota lớn",
  },
];

export const ApiKeySettingsModal: React.FC<ApiKeySettingsModalProps> = ({
  isOpen,
  onClose,
  onSave,
}) => {
  const [apiKey, setApiKey] = useState("");
  const [selectedModel, setSelectedModel] = useState<GeminiModel>("gemini-3-flash-preview");
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const savedKey = localStorage.getItem("gemini_api_key") || "";
    const savedModel = (localStorage.getItem("gemini_selected_model") as GeminiModel) || "gemini-3-flash-preview";
    setApiKey(savedKey);
    setSelectedModel(savedModel);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("gemini_api_key", apiKey.trim());
    localStorage.setItem("gemini_selected_model", selectedModel);

    setIsSaved(true);
    if (onSave) {
      onSave(apiKey.trim(), selectedModel);
    }
    setTimeout(() => {
      setIsSaved(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-150 border border-slate-200">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white flex items-center justify-center font-bold shadow-md shadow-indigo-200">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-slate-900 tracking-tight">
                Thiết Lập Model AI & Cấu Hình API Key
              </h2>
              <p className="text-xs text-slate-500">
                Nhập Gemini API Key từ Google AI Studio để sử dụng các tính năng Trợ Lý AI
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

        {/* API Key Guide Banner (Red as mandated by AI_INSTRUCTIONS.md) */}
        <div className="bg-rose-50 border border-rose-200 p-3.5 rounded-2xl flex items-start gap-3 text-xs">
          <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div className="font-bold text-rose-800">
              Lấy API Key hoàn toàn miễn phí từ Google AI Studio:
            </div>
            <p className="text-rose-700">
              Bạn chưa có API Key? Nhấn vào liên kết dưới đây để khởi tạo key cá nhân của bạn:
            </p>
            <a
              href="https://aistudio.google.com/api-keys"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-bold text-rose-700 underline hover:text-rose-900 pt-0.5"
            >
              https://aistudio.google.com/api-keys
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-4 text-xs">
          {/* Model Selection Cards */}
          <div>
            <label className="block font-bold text-slate-800 mb-2">
              1. Chọn Model AI (Theo thứ tự ưu tiên & Fallback):
            </label>
            <div className="space-y-2">
              {MODEL_OPTIONS.map((model) => (
                <div
                  key={model.id}
                  onClick={() => setSelectedModel(model.id)}
                  className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                    selectedModel === model.id
                      ? "bg-indigo-50/80 border-indigo-500 ring-2 ring-indigo-500/20"
                      : "bg-slate-50 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 text-xs">{model.name}</span>
                      {model.isDefault && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-indigo-600 text-white">
                          Mặc định
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500">{model.desc}</p>
                  </div>

                  <input
                    type="radio"
                    name="selected_model"
                    checked={selectedModel === model.id}
                    onChange={() => setSelectedModel(model.id)}
                    className="mt-1 text-indigo-600 focus:ring-indigo-500 w-4 h-4 cursor-pointer"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* API Key Input */}
          <div>
            <label className="block font-bold text-slate-800 mb-1">
              2. Nhập Gemini API Key của bạn:
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="AIzaSy..."
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-300 font-mono text-xs focus:ring-2 focus:ring-indigo-500 bg-slate-50"
                required
              />
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              API key sẽ được bảo mật và lưu trực tiếp trong <code className="bg-slate-100 px-1 rounded text-slate-600">localStorage</code> trên trình duyệt của bạn.
            </p>
          </div>

          {isSaved && (
            <div className="p-3 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              Đã lưu thành công API Key & Cấu hình Model AI!
            </div>
          )}

          <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold hover:bg-slate-200 cursor-pointer"
            >
              Hủy
            </button>

            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-md shadow-indigo-100 flex items-center gap-1.5 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              Lưu Cấu Hình API Key
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
