import React, { useState } from "react";
import {
  Shield,
  ShieldCheck,
  KeyRound,
  X,
  Smartphone,
  Mail,
  CheckCircle2,
  Lock,
  RefreshCw,
} from "lucide-react";
import confetti from "canvas-confetti";
import { UserProfile } from "../../types/ems";

interface MfaSecurityModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile;
  onToggleMfa: (enabled: boolean) => void;
}

export const MfaSecurityModal: React.FC<MfaSecurityModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onToggleMfa,
}) => {
  const [activeView, setActiveView] = useState<"mfa" | "self_service">("mfa");
  const [otpCode, setOtpCode] = useState("");
  const [resetEmailOrPhone, setResetEmailOrPhone] = useState(currentUser.phone || "0912345678");
  const [resetStep, setResetStep] = useState<"request" | "verify" | "success">("request");
  const [verificationSuccess, setVerificationSuccess] = useState(false);

  if (!isOpen) return null;

  const handleVerifyOtp = () => {
    if (otpCode.length >= 6) {
      setVerificationSuccess(true);
      onToggleMfa(true);
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
      });
      setTimeout(() => {
        setVerificationSuccess(false);
        onClose();
      }, 1800);
    }
  };

  const handleSelfServiceReset = () => {
    setResetStep("verify");
  };

  const handleFinishReset = () => {
    setResetStep("success");
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
    });
    setTimeout(() => {
      setResetStep("request");
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-base text-white">Bảo Mật Xác Thực Đa Yếu Tố (MFA)</h2>
              <p className="text-xs text-slate-300">Chuẩn An Toàn Dữ Liệu Giáo Dục ISO 27001</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* View Switcher */}
        <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1.5 m-4 rounded-xl text-xs font-semibold">
          <button
            onClick={() => setActiveView("mfa")}
            className={`py-2 rounded-lg transition-all ${
              activeView === "mfa" ? "bg-white text-indigo-900 shadow-xs" : "text-slate-600"
            }`}
          >
            <Shield className="w-3.5 h-3.5 inline mr-1" /> Cấu Hình MFA
          </button>
          <button
            onClick={() => setActiveView("self_service")}
            className={`py-2 rounded-lg transition-all ${
              activeView === "self_service" ? "bg-white text-indigo-900 shadow-xs" : "text-slate-600"
            }`}
          >
            <KeyRound className="w-3.5 h-3.5 inline mr-1" /> Tự Cấp Lại MK (OTP)
          </button>
        </div>

        <div className="p-5 pt-0 space-y-4">
          {activeView === "mfa" && (
            <div className="space-y-4 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between font-bold text-slate-900">
                  <span>Trạng Thái MFA Tài Khoản:</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] ${
                      currentUser.mfaEnabled
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {currentUser.mfaEnabled ? "ĐÃ BẬT" : "CHƯA BẬT"}
                  </span>
                </div>
                <p className="text-slate-500">
                  Tài khoản <strong>{currentUser.name}</strong> ({currentUser.roleTitle})
                </p>
              </div>

              {/* QR Code TOTP setup */}
              <div className="text-center space-y-2">
                <div className="w-32 h-32 mx-auto bg-slate-100 border-2 border-slate-200 rounded-2xl flex items-center justify-center p-2">
                  <div className="w-full h-full bg-slate-900 rounded-lg flex items-center justify-center text-white text-[10px] font-mono p-2 text-center">
                    [Mã QR TOTP Authenticator]
                  </div>
                </div>
                <p className="text-[11px] text-slate-500">
                  Quét mã qua Google Authenticator / Microsoft Authenticator
                </p>
              </div>

              {/* OTP Entry */}
              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 block">Nhập mã OTP 6 số:</label>
                <input
                  type="text"
                  maxLength={6}
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ""))}
                  placeholder="Ví dụ: 849201"
                  className="w-full text-center tracking-widest text-lg font-mono p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-indigo-500 font-bold"
                />
              </div>

              {verificationSuccess && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Xác thực MFA thành công!
                </div>
              )}

              <div className="flex gap-2">
                <button
                  onClick={handleVerifyOtp}
                  disabled={otpCode.length < 6}
                  className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-xl font-bold shadow-xs transition-all"
                >
                  Xác Nhận Kích Hoạt MFA
                </button>
                {currentUser.mfaEnabled && (
                  <button
                    onClick={() => {
                      onToggleMfa(false);
                      onClose();
                    }}
                    className="px-3 py-2.5 border border-slate-200 hover:bg-slate-100 text-slate-700 rounded-xl font-semibold transition-all"
                  >
                    Tắt MFA
                  </button>
                )}
              </div>
            </div>
          )}

          {activeView === "self_service" && (
            <div className="space-y-4 text-xs">
              {resetStep === "request" && (
                <div className="space-y-3">
                  <p className="text-slate-600">
                    Quy trình tự cấp lại mật khẩu (Self-service Password Reset) qua OTP SMS hoặc Email cá nhân đã đăng ký.
                  </p>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">
                      Số điện thoại / Email nhận mã OTP:
                    </label>
                    <input
                      type="text"
                      value={resetEmailOrPhone}
                      onChange={(e) => setResetEmailOrPhone(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-indigo-500 font-semibold"
                    />
                  </div>
                  <button
                    onClick={handleSelfServiceReset}
                    className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-xs transition-all"
                  >
                    Gửi Mã OTP Xác Thực
                  </button>
                </div>
              )}

              {resetStep === "verify" && (
                <div className="space-y-3">
                  <div className="p-3 bg-indigo-50 text-indigo-900 rounded-xl border border-indigo-100">
                    Mã OTP 6 số đã được gửi tới: <strong>{resetEmailOrPhone}</strong> (Hết hạn sau 3 phút)
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Nhập mã OTP vừa nhận:</label>
                    <input
                      type="text"
                      maxLength={6}
                      defaultValue="654321"
                      className="w-full text-center tracking-widest text-lg font-mono p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Nhập Mật Khẩu Mới:</label>
                    <input
                      type="password"
                      defaultValue="EduCloud@2026Secure"
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                    />
                  </div>
                  <button
                    onClick={handleFinishReset}
                    className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold shadow-xs transition-all"
                  >
                    Xác Nhận Đổi Mật Khẩu Mới
                  </button>
                </div>
              )}

              {resetStep === "success" && (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-center space-y-1">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                  <div className="font-bold text-sm">Đã Đổi Mật Khẩu Thành Công!</div>
                  <p className="text-[11px] text-slate-600">Bạn có thể đăng nhập ngay với mật khẩu mới.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
