import React, { useState } from "react";
import {
  QrCode,
  Scan,
  CheckCircle2,
  AlertCircle,
  X,
  Camera,
  Sparkles,
  UserCheck,
  Send,
} from "lucide-react";
import confetti from "canvas-confetti";
import { Student } from "../../types/ems";

interface AttendanceScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  students: Student[];
  onAttendanceSuccess: (studentId: string, method: "FaceID" | "QRCode") => void;
}

export const AttendanceScannerModal: React.FC<AttendanceScannerModalProps> = ({
  isOpen,
  onClose,
  students,
  onAttendanceSuccess,
}) => {
  const [scanMode, setScanMode] = useState<"FaceID" | "QRCode">("FaceID");
  const [selectedStudent, setSelectedStudent] = useState<Student>(students[0]);
  const [scanning, setScanning] = useState(false);
  const [scannedResult, setScannedResult] = useState<{
    student: Student;
    timestamp: string;
    score: number;
  } | null>(null);

  if (!isOpen) return null;

  const handleTriggerScan = () => {
    setScanning(true);
    setScannedResult(null);

    setTimeout(() => {
      setScanning(false);
      const res = {
        student: selectedStudent,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
        score: scanMode === "FaceID" ? 99.8 : 100,
      };
      setScannedResult(res);
      onAttendanceSuccess(selectedStudent.id, scanMode);
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
      });
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white">
              {scanMode === "FaceID" ? <Camera className="w-5 h-5" /> : <QrCode className="w-5 h-5" />}
            </div>
            <div>
              <h2 className="font-bold text-base text-white">Cổng Điểm Danh Thông Minh AI</h2>
              <p className="text-xs text-slate-300">Nhận diện FaceID Biometric & Mã QR Học Sinh</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* Mode Switcher */}
          <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setScanMode("FaceID")}
              className={`py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                scanMode === "FaceID" ? "bg-white text-indigo-900 shadow-xs" : "text-slate-600"
              }`}
            >
              <Camera className="w-3.5 h-3.5" /> Nhận Diện FaceID (3D)
            </button>
            <button
              onClick={() => setScanMode("QRCode")}
              className={`py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                scanMode === "QRCode" ? "bg-white text-indigo-900 shadow-xs" : "text-slate-600"
              }`}
            >
              <QrCode className="w-3.5 h-3.5" /> Quét Mã Thẻ QR
            </button>
          </div>

          {/* Student Selector Simulation */}
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              Chọn Học Sinh Đang Đi Qua Cổng:
            </label>
            <select
              value={selectedStudent.id}
              onChange={(e) => {
                const s = students.find((x) => x.id === e.target.value);
                if (s) setSelectedStudent(s);
              }}
              className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-indigo-500 font-medium text-slate-800"
            >
              {students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} - {s.studentId} (Lớp {s.className})
                </option>
              ))}
            </select>
          </div>

          {/* Viewfinder simulation */}
          <div className="relative aspect-video bg-slate-950 rounded-2xl overflow-hidden flex items-center justify-center border border-slate-800">
            {/* Student Preview Photo */}
            <img
              src={selectedStudent.avatar}
              alt={selectedStudent.name}
              className="w-28 h-28 rounded-2xl object-cover ring-2 ring-indigo-400 opacity-90"
            />

            {/* Scanning Laser HUD */}
            <div className="absolute inset-0 border-2 border-indigo-500/50 rounded-2xl pointer-events-none flex flex-col justify-between p-3">
              <div className="flex justify-between">
                <div className="w-4 h-4 border-t-2 border-l-2 border-indigo-400" />
                <div className="w-4 h-4 border-t-2 border-r-2 border-indigo-400" />
              </div>
              {scanning && (
                <div className="w-full h-0.5 bg-cyan-400 shadow-lg shadow-cyan-400 animate-pulse my-auto" />
              )}
              <div className="flex justify-between">
                <div className="w-4 h-4 border-b-2 border-l-2 border-indigo-400" />
                <div className="w-4 h-4 border-b-2 border-r-2 border-indigo-400" />
              </div>
            </div>

            <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[10px] text-cyan-300 font-mono">
              <span>CAMERA_01_GATEWAY</span>
              <span>FPS: 60 | LATENCY: 12ms</span>
            </div>
          </div>

          {/* Scanned Result Banner */}
          {scannedResult && (
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 space-y-1 animate-fadeIn">
              <div className="flex items-center justify-between font-bold">
                <span className="flex items-center gap-1.5 text-emerald-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Điểm Danh Thành Công!
                </span>
                <span className="font-mono text-[11px]">{scannedResult.timestamp}</span>
              </div>
              <p className="text-slate-700">
                Học sinh: <strong>{scannedResult.student.name}</strong> • Độ khớp sinh trắc: <strong>{scannedResult.score}%</strong>
              </p>
              <div className="text-[10px] text-emerald-700 font-semibold pt-1 flex items-center gap-1">
                <Send className="w-3 h-3" /> Đã gửi tin nhắn xác nhận tới Phụ huynh ({scannedResult.student.parentPhone})
              </div>
            </div>
          )}

          {/* Trigger Button */}
          <button
            onClick={handleTriggerScan}
            disabled={scanning}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-md transition-all active:scale-95"
          >
            {scanning ? (
              <span>Đang nhận diện sinh trắc học...</span>
            ) : (
              <>
                <Scan className="w-4 h-4" />
                Kích Hoạt Quét {scanMode} Cổng Trường
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
