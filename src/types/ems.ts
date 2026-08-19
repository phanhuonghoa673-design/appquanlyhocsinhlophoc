export type UserRole = "bgh" | "gv_chunhiem" | "gv_bomon" | "admin" | "phuhuynh";

export interface UserProfile {
  id: string;
  name: string;
  role: UserRole;
  roleTitle: string;
  email: string;
  avatar: string;
  phone: string;
  mfaEnabled: boolean;
  assignedClass?: string;
  assignedSubject?: string;
  department?: string;
}

export interface Student {
  id: string;
  studentId: string;
  name: string;
  dob: string;
  gender: "Nam" | "Nữ";
  className: string;
  seatPosition?: { row: number; col: number };
  avatar: string;
  parentName: string;
  parentPhone: string;
  gpa: number;
  conduct: "Tốt" | "Khá" | "Đạt" | "Chưa đạt";
  attendanceRate: number; // Percentage (e.g. 98.5)
  gamificationPoints: number;
  badges: string[];
  recentAttendance: {
    date: string;
    status: "Present" | "Late" | "Absent_Excused" | "Absent_Unexcused";
    method: "FaceID" | "QRCode" | "Manual";
    timestamp: string;
  }[];
  grades: {
    math: number;
    literature: number;
    english: number;
    physics: number;
    chemistry: number;
    history: number;
  };
  behaviorNotes: {
    id: string;
    date: string;
    type: "positive" | "warning" | "neutral";
    content: string;
    recordedBy: string;
    pointsChange: number;
  }[];
}

export interface ClassRoom {
  id: string;
  name: string;
  gradeLevel: 10 | 11 | 12;
  homeroomTeacher: string;
  teacherId: string;
  studentCount: number;
  roomNumber: string;
  academicYear: string;
  totalGamificationPoints: number;
  weeklyRank: number;
  monthlyRank: number;
  gridRows: number;
  gridCols: number;
}

export interface SubjectGradeRecord {
  id: string;
  studentId: string;
  studentName: string;
  quiz1: number;
  quiz2: number;
  midterm: number;
  finalExam: number;
  average: number;
  rank: "Giỏi" | "Khá" | "Trung bình" | "Yếu";
  lastUpdated: string;
}

export interface DigitalLearningMaterial {
  id: string;
  title: string;
  subject: string;
  gradeLevel: number;
  fileType: "pdf" | "video" | "slide" | "quiz";
  fileSize: string;
  uploadDate: string;
  author: string;
  downloads: number;
  viewCount: number;
  tags: string[];
  url?: string;
}

export interface GamificationBadge {
  id: string;
  name: string;
  icon: string;
  description: string;
  criteria: string;
  pointValue: number;
  rarity: "Phổ thông" | "Hiếm" | "Huyền thoại";
  color: string;
}

export interface GamificationRule {
  id: string;
  name: string;
  category: "Học tập" | "Nề nếp" | "Phong trào" | "Kỷ luật";
  pointsChange: number;
  description: string;
  enabled: boolean;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: string;
  recipientId: string;
  content: string;
  timestamp: string;
  isRead: boolean;
  attachmentName?: string;
}

export interface ElectronicContactEntry {
  id: string;
  studentId: string;
  studentName: string;
  date: string;
  homeroomRemarks: string;
  attendanceStatus: "Đúng giờ" | "Đi muộn (15p)" | "Vắng có phép" | "Vắng không phép";
  dayPoints: number;
  dailyHighlights: string;
  parentAcknowledged: boolean;
  parentFeedback?: string;
  feedbackTimestamp?: string;
}

export interface MoetReportConfig {
  schoolName: string;
  schoolCode: string;
  province: string;
  district: string;
  academicYear: string;
  semester: "Học kỳ I" | "Học kỳ II" | "Cả năm";
  circularStandard: "Thông tư 22/2021/TT-BGDĐT" | "Thông tư 27/2020/TT-BGDĐT" | "Thông tư 58/2011/TT-BGDĐT";
  reportType: "TK_HOCLUC" | "TK_HANHKIEM" | "EMIS_SYNC" | "PHANDIEU_THIDUA";
}

export interface ArchitectConsultationScenario {
  id: string;
  title: string;
  category: "Kiến trúc dữ liệu" | "Bảo mật & Phân quyền" | "Gamification" | "Điểm danh FaceID" | "Chuẩn Bộ GD&ĐT";
  prompt: string;
  summaryHint: string;
}

export interface OnlineClassroom {
  id: string;
  classCode: string;
  className: string;
  gradeLevel: number;
  subject: string;
  teacherName: string;
  studentCount: number;
  scheduleTime: string;
  onlineLink: string;
  platform: "Google Meet" | "Zoom" | "MS Teams" | "Khác";
  status: "Đang diễn ra" | "Sắp tới" | "Đã kết thúc";
  googleSheetUrl?: string;
  lastSyncedAt?: string;
  notes?: string;
}

export interface GoogleSheetsConfig {
  sheetUrl: string;
  sheetId: string;
  sheetName: string;
  autoSync: boolean;
  lastSyncTime: string | null;
  status: "connected" | "syncing" | "error" | "disconnected";
  recordsCount: number;
}

