import React, { useState, useEffect } from "react";
import {
  Gamepad2,
  Trophy,
  Award,
  Sparkles,
  Timer,
  CheckCircle2,
  XCircle,
  Flame,
  Zap,
  RotateCcw,
} from "lucide-react";
import confetti from "canvas-confetti";
import { Student } from "../../types/ems";

interface EducationalGameModalProps {
  isOpen: boolean;
  onClose: () => void;
  primaryStudent?: Student;
  onAwardPoints?: (studentId: string, points: number, reason: string) => void;
}

interface Question {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const QUIZ_QUESTIONS: Question[] = [
  {
    id: 1,
    question: "Tam giác ABC có a = 6, b = 8, c = 10. Tam giác ABC là tam giác gì?",
    options: ["Tam giác nhọn", "Tam giác vuông", "Tam giác tù", "Tam giác đều"],
    correctIndex: 1,
    explanation: "Định lý Pytago đảo: 6² + 8² = 36 + 64 = 100 = 10². Do đó tam giác vuông tại C.",
  },
  {
    id: 2,
    question: "Trong tiếng Anh, thì Hiện tại Hoàn thành (Present Perfect) sử dụng trợ động từ nào?",
    options: ["Do / Does", "Am / Is / Are", "Have / Has", "Will / Shall"],
    correctIndex: 2,
    explanation: "Cấu trúc Hiện tại hoàn thành: S + have/has + V3/ed.",
  },
  {
    id: 3,
    question: "Gia tốc trọng trường g gần mặt đất có giá trị xấp xỉ bao nhiêu?",
    options: ["9.8 m/s²", "3.0 x 10⁸ m/s", "100 N", "0.5 m/s²"],
    correctIndex: 0,
    explanation: "Gia tốc rơi tự do chuẩn xấp xỉ 9.8 m/s² (hoặc 10 m/s²).",
  },
  {
    id: 4,
    question: "Công thức hóa học của Axit Sunfuric là gì?",
    options: ["HCl", "HNO3", "H2SO4", "NaOH"],
    correctIndex: 2,
    explanation: "H2SO4 là công thức hóa học của Axit Sunfuric.",
  },
  {
    id: 5,
    question: "Tác phẩm 'Truyện Kiều' của Nguyễn Du được viết bằng chữ gì?",
    options: ["Chữ Hán", "Chữ Nôm", "Chữ Quốc ngữ", "Chữ Phạn"],
    correctIndex: 1,
    explanation: "Truyện Kiều được sáng tác bằng chữ Nôm theo thể thơ lục bát.",
  },
];

export const EducationalGameModal: React.FC<EducationalGameModalProps> = ({
  isOpen,
  onClose,
  primaryStudent,
  onAwardPoints,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [isGameOver, setIsGameOver] = useState(false);
  const [pointsAwarded, setPointsAwarded] = useState(false);

  useEffect(() => {
    if (!isOpen || isGameOver || selectedOpt !== null) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleNextQuestion(false);
          return 15;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isOpen, currentIdx, selectedOpt, isGameOver]);

  if (!isOpen) return null;

  const currentQ = QUIZ_QUESTIONS[currentIdx];

  const handleSelectOption = (idx: number) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(idx);
    const isCorrect = idx === currentQ.correctIndex;
    if (isCorrect) {
      setScore((s) => s + 20 + streak * 5);
      setStreak((st) => st + 1);
      confetti({ particleCount: 35, spread: 50, origin: { y: 0.7 } });
    } else {
      setStreak(0);
    }
  };

  const handleNextQuestion = (fromClick = true) => {
    if (currentIdx + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIdx((c) => c + 1);
      setSelectedOpt(null);
      setTimeLeft(15);
    } else {
      setIsGameOver(true);
      if (onAwardPoints && primaryStudent && !pointsAwarded) {
        const totalBonus = Math.max(10, score);
        onAwardPoints(
          primaryStudent.id,
          totalBonus,
          `Thắng cuộc Minigame "Rồng Tri Thức" (+${totalBonus} điểm thi đua)`
        );
        setPointsAwarded(true);
      }
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setScore(0);
    setStreak(0);
    setTimeLeft(15);
    setIsGameOver(false);
    setPointsAwarded(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-150 border-4 border-amber-400">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-amber-200 pb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center font-extrabold shadow-md shadow-amber-200">
              <Gamepad2 className="w-6 h-6 animate-bounce" />
            </div>
            <div>
              <h2 className="text-lg font-black text-amber-900 tracking-tight flex items-center gap-2">
                Minigame Học Tập: Rồng Tri Thức
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-amber-100 text-amber-800 border border-amber-300">
                  Gamification Edu-Game
                </span>
              </h2>
              <p className="text-xs text-slate-500">
                Thách đấu câu hỏi trắc nghiệm kiến thức • Học sinh: <strong>{primaryStudent?.name || "Hoàng Yến Nhi"}</strong>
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

        {!isGameOver ? (
          <div className="space-y-4">
            {/* Stats Bar */}
            <div className="flex items-center justify-between bg-amber-50 p-3 rounded-2xl border border-amber-200 text-xs">
              <div className="flex items-center gap-1.5 font-bold text-amber-800">
                <Trophy className="w-4 h-4 text-amber-500 fill-amber-500" />
                Điểm số: <span className="text-base text-amber-900">{score}</span>
              </div>

              <div className="flex items-center gap-1 font-bold text-rose-600">
                <Flame className="w-4 h-4 text-rose-500 fill-rose-500 animate-pulse" />
                Streak: {streak}x
              </div>

              <div className="flex items-center gap-1 font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-xl border border-indigo-200">
                <Timer className="w-4 h-4 text-indigo-600" />
                Thời gian: <span className="text-base font-black">{timeLeft}s</span>
              </div>
            </div>

            {/* Question Card */}
            <div className="bg-slate-900 text-white p-5 rounded-2xl space-y-2 border border-slate-800 shadow-md">
              <div className="text-[11px] font-semibold text-amber-400 uppercase tracking-wider">
                Câu {currentIdx + 1} / {QUIZ_QUESTIONS.length}
              </div>
              <h3 className="text-base font-bold leading-snug">{currentQ.question}</h3>
            </div>

            {/* Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentQ.options.map((opt, idx) => {
                let btnStyle = "bg-slate-50 border-slate-200 text-slate-800 hover:bg-amber-50 hover:border-amber-300";
                if (selectedOpt !== null) {
                  if (idx === currentQ.correctIndex) {
                    btnStyle = "bg-emerald-500 text-white border-emerald-600 font-bold shadow-md";
                  } else if (idx === selectedOpt) {
                    btnStyle = "bg-rose-500 text-white border-rose-600 font-bold";
                  } else {
                    btnStyle = "bg-slate-100 text-slate-400 border-slate-200 opacity-50";
                  }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(idx)}
                    disabled={selectedOpt !== null}
                    className={`p-3.5 rounded-xl border text-xs font-semibold text-left transition-all flex items-center justify-between cursor-pointer ${btnStyle}`}
                  >
                    <span>{opt}</span>
                    {selectedOpt !== null && idx === currentQ.correctIndex && (
                      <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
                    )}
                    {selectedOpt !== null && idx === selectedOpt && idx !== currentQ.correctIndex && (
                      <XCircle className="w-4 h-4 text-white shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Next Button */}
            {selectedOpt !== null && (
              <div className="pt-2 flex justify-between items-center bg-slate-50 p-3 rounded-2xl border border-slate-200 animate-in fade-in">
                <p className="text-xs text-slate-600 italic">{currentQ.explanation}</p>
                <button
                  onClick={() => handleNextQuestion(true)}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-500 text-white hover:bg-amber-600 shadow-md shrink-0 cursor-pointer"
                >
                  Câu Tiếp ➔
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Game Over Screen */
          <div className="text-center space-y-4 py-4 animate-in zoom-in-95">
            <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto shadow-inner">
              <Trophy className="w-10 h-10 fill-amber-500" />
            </div>

            <div>
              <h3 className="text-xl font-black text-slate-900">Hoàn Thành Thử Thách!</h3>
              <p className="text-xs text-slate-500">
                Chúc mừng <strong>{primaryStudent?.name}</strong> đã hoàn thành 5 câu hỏi Minigame.
              </p>
            </div>

            <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl max-w-xs mx-auto space-y-1">
              <div className="text-xs text-amber-800 font-bold">Tổng Điểm Thi Đua Đạt Được</div>
              <div className="text-3xl font-black text-amber-600">+{score} Pts</div>
              <div className="text-[11px] text-emerald-700 font-semibold">✓ Đã tự động cộng vào hồ sơ học sinh!</div>
            </div>

            <div className="pt-2 flex justify-center gap-3">
              <button
                onClick={handleRestart}
                className="px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Chơi Lại
              </button>

              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-600 text-white shadow-md cursor-pointer"
              >
                Nhận Điểm & Thoát
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
