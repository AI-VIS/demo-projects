import React, { useState, useEffect, useMemo } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Cell,
  PieChart,
  Pie,
  Label,
} from "recharts";
import {
  ChevronLeft,
  ClipboardCheck,
  LayoutDashboard,
  Download,
  RefreshCw,
  Brain,
  User,
  Calendar,
  Activity,
  Info,
  CheckCircle2,
  AlertCircle,
  FileText,
} from "lucide-react";

// --- CONSTANTS & MOCK DATA ---

const COLORS = {
  primary: "#4A90D9",
  secondary: "#F5F7FA",
  green: "#4CAF50",
  amber: "#FF9800",
  red: "#EF5353",
  text: "#333333",
  lightGray: "#E5E7EB",
};

const QUESTIONS = [
  {
    id: 1,
    category: "스트레스 관리",
    text: "최근 일상적인 일들이 평소보다 더 힘들게 느껴지나요?",
  },
  {
    id: 2,
    category: "회복 탄력성",
    text: "갑작스러운 변화에 유연하게 대처하기가 어렵다고 느끼나요?",
  },
  {
    id: 3,
    category: "정서 안정성",
    text: "감정 기복이 심해 스스로 통제하기 힘들 때가 있나요?",
  },
  {
    id: 4,
    category: "사회적 적응",
    text: "타인과의 관계에서 쉽게 소외감을 느끼거나 위축되나요?",
  },
  {
    id: 5,
    category: "자기 인식",
    text: "나의 장점과 단점에 대해 객관적으로 이해하고 있다고 생각하나요?",
  },
  {
    id: 6,
    category: "스트레스 관리",
    text: "스트레스를 받을 때 해소할 수 있는 나만의 방법이 확실히 있나요?",
  },
  {
    id: 7,
    category: "회복 탄력성",
    text: "어려운 상황이 닥쳐도 결국 극복할 수 있다는 믿음이 있나요?",
  },
  {
    id: 8,
    category: "자기 인식",
    text: "평소 내 마음이 어떤 상태인지 자주 들여다보는 편인가요?",
  },
  {
    id: 9,
    category: "사회적 적응",
    text: "새로운 환경이나 사람들을 만나는 것이 즐겁고 기대되나요?",
  },
  {
    id: 10,
    category: "정서 안정성",
    text: "전반적으로 나의 삶에 대해 만족하고 평온함을 느끼나요?",
  },
];

const LIKERT_OPTIONS = [
  { text: "전혀 아니다", score: 1 },
  { text: "아니다", score: 2 },
  { text: "보통이다", score: 3 },
  { text: "그렇다", score: 4 },
  { text: "매우 그렇다", score: 5 },
];

// Reversing logic for negative questions (1, 2, 3, 4)
const NEGATIVE_QUESTIONS = [1, 2, 3, 4];

// --- COMPONENTS ---

const Header = ({ onAdminClick }) => (
  <header className="bg-white border-b border-gray-100 py-4 px-6 flex justify-between items-center sticky top-0 z-50 shadow-sm">
    <div
      className="flex items-center gap-2 cursor-pointer"
      onClick={() => window.location.reload()}
    >
      <div className="bg-blue-500 p-1.5 rounded-lg">
        <Brain className="text-white w-5 h-5" />
      </div>
      <h1 className="text-xl font-bold text-slate-800">
        MindCore <span className="text-blue-500 font-medium">심리검사</span>
      </h1>
    </div>
    <button
      onClick={onAdminClick}
      className="text-slate-400 hover:text-blue-500 transition-colors p-2"
      title="Admin Dashboard"
    >
      <LayoutDashboard size={20} />
    </button>
  </header>
);

const LandingPage = ({ onStart }) => (
  <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 animate-in fade-in duration-700">
    <div className="max-w-2xl text-center">
      <div className="mb-6 inline-flex p-4 bg-blue-50 rounded-full text-blue-600">
        <ClipboardCheck size={48} />
      </div>
      <h2 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
        당신의 마음은 안녕한가요?
      </h2>
      <p className="text-lg text-slate-600 mb-10 leading-relaxed">
        본 검사는 스트레스 수준, 정서적 안정성, 사회적 기술 등 5가지 핵심 지표를
        통해 현재 당신의 심리 상태를 전문적으로 분석해 드립니다. <br />
        <span className="text-sm text-slate-400 mt-2 block font-normal">
          소요 시간: 약 3분 | 로그인 불필요
        </span>
      </p>
      <button
        onClick={onStart}
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-12 rounded-xl transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 active:translate-y-0"
      >
        검사 시작하기
      </button>
      <div className="mt-16 grid grid-cols-3 gap-8 text-slate-400">
        <div className="flex flex-col items-center">
          <CheckCircle2 size={24} className="mb-2 text-green-500" />
          <span className="text-xs font-medium uppercase tracking-wider">
            임상 기반 문항
          </span>
        </div>
        <div className="flex flex-col items-center">
          <CheckCircle2 size={24} className="mb-2 text-green-500" />
          <span className="text-xs font-medium uppercase tracking-wider">
            개인정보 익명 보장
          </span>
        </div>
        <div className="flex flex-col items-center">
          <CheckCircle2 size={24} className="mb-2 text-green-500" />
          <span className="text-xs font-medium uppercase tracking-wider">
            즉시 결과 확인
          </span>
        </div>
      </div>
    </div>
  </div>
);

const AssessmentPage = ({ onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [direction, setDirection] = useState("next");

  const progress = Math.round(((currentIndex + 1) / QUESTIONS.length) * 100);

  const handleSelect = (score) => {
    const newAnswers = [...answers];
    newAnswers[currentIndex] = {
      questionId: QUESTIONS[currentIndex].id,
      score,
    };
    setAnswers(newAnswers);

    if (currentIndex < QUESTIONS.length - 1) {
      setDirection("next");
      setTimeout(() => setCurrentIndex((prev) => prev + 1), 100);
    } else {
      onComplete(newAnswers);
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setDirection("prev");
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const currentQuestion = QUESTIONS[currentIndex];

  return (
    <div className="max-w-2xl mx-auto py-12 px-4">
      <div className="mb-12">
        <div className="flex justify-between items-end mb-2">
          <span className="text-sm font-bold text-blue-600">
            Step {currentIndex + 1} / {QUESTIONS.length}
          </span>
          <span className="text-sm text-slate-400 font-medium">
            {progress}% 완료
          </span>
        </div>
        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
          <div
            className="bg-blue-500 h-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <div className="min-h-[400px] flex flex-col justify-center animate-in slide-in-from-right-4 duration-300">
        <h3 className="text-2xl md:text-3xl font-bold text-slate-800 text-center mb-16 leading-tight">
          {currentQuestion.text}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {LIKERT_OPTIONS.map((option) => (
            <button
              key={option.score}
              onClick={() => handleSelect(option.score)}
              className="group flex flex-col items-center p-4 border-2 border-slate-100 hover:border-blue-500 hover:bg-blue-50 rounded-2xl transition-all"
            >
              <div
                className={`w-10 h-10 rounded-full mb-3 flex items-center justify-center border-2 border-slate-200 group-hover:bg-blue-500 group-hover:border-blue-500 transition-colors`}
              >
                <div className="w-2 h-2 rounded-full bg-slate-200 group-hover:bg-white"></div>
              </div>
              <span className="text-sm font-medium text-slate-600 group-hover:text-blue-700 text-center">
                {option.text}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 flex justify-start">
        <button
          onClick={handleBack}
          disabled={currentIndex === 0}
          className={`flex items-center gap-1 px-4 py-2 text-slate-500 hover:text-slate-800 transition-colors ${currentIndex === 0 ? "opacity-0" : "opacity-100"}`}
        >
          <ChevronLeft size={20} />
          <span>이전 질문</span>
        </button>
      </div>
    </div>
  );
};

const AnalyzingPage = ({ onDone }) => {
  useEffect(() => {
    const timer = setTimeout(onDone, 3000);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4">
      <div className="relative mb-8">
        <div className="w-24 h-24 border-4 border-blue-100 border-t-blue-500 rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <Brain className="text-blue-500 w-8 h-8 animate-pulse" />
        </div>
      </div>
      <h3 className="text-2xl font-bold text-slate-800 mb-2">
        결과를 분석하고 있습니다
      </h3>
      <p className="text-slate-500 animate-pulse">잠시만 기다려 주세요...</p>

      <div className="mt-12 w-64 space-y-3">
        {[
          "답변 패턴 대조 중...",
          "지표별 가중치 계산 중...",
          "임상 데이터베이스 비교 중...",
        ].map((text, i) => (
          <div
            key={i}
            className="flex items-center gap-3 text-sm text-slate-400"
          >
            <div
              className={`w-2 h-2 rounded-full bg-blue-500 animate-bounce`}
              style={{ animationDelay: `${i * 0.2}s` }}
            ></div>
            {text}
          </div>
        ))}
      </div>
    </div>
  );
};

const ResultsPage = ({ answers, onRestart }) => {
  const reportId = useMemo(
    () => Math.random().toString(36).substr(2, 9).toUpperCase(),
    [],
  );
  const date = new Date().toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const stats = useMemo(() => {
    const processed = answers.map((a) => {
      let score = a.score;
      // Reverse score for negative questions
      if (NEGATIVE_QUESTIONS.includes(a.questionId)) {
        score = 6 - score;
      }
      const q = QUESTIONS.find((item) => item.id === a.questionId);
      return { category: q.category, score };
    });

    const categories = [
      "스트레스 관리",
      "정서 안정성",
      "사회적 적응",
      "자기 인식",
      "회복 탄력성",
    ];
    const results = categories.map((cat) => {
      const catScores = processed
        .filter((p) => p.category === cat)
        .map((p) => p.score);
      const avg = catScores.reduce((a, b) => a + b, 0) / catScores.length;
      const normalized = (avg / 5) * 100;
      return { subject: cat, score: Math.round(normalized), fullMark: 100 };
    });

    const totalAvg = results.reduce((a, b) => a + b.score, 0) / results.length;

    return { results, totalAvg };
  }, [answers]);

  const getInterpretation = (category, score) => {
    if (score >= 80)
      return `${category} 능력이 매우 우수하며 정서적으로 매우 건강한 상태입니다.`;
    if (score >= 60)
      return `${category} 수준이 평균 이상으로 양호하며 일상 적응력이 좋습니다.`;
    if (score >= 40)
      return `${category} 수준이 평균적입니다. 스트레스 관리에 주의를 기울여 보세요.`;
    return `${category} 지표가 낮게 측정되었습니다. 전문가와의 상담을 권장합니다.`;
  };

  const getBarColor = (score) => {
    if (score >= 70) return COLORS.green;
    if (score >= 40) return COLORS.amber;
    return COLORS.red;
  };

  const handlePrint = () => {
    window.print();
  };

  const GaugeChart = ({ value }) => {
    const data = [
      { name: "score", value: value },
      { name: "rest", value: 100 - value },
    ];
    return (
      <div className="w-full h-64 relative flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={90}
              startAngle={180}
              endAngle={0}
              paddingAngle={0}
              dataKey="value"
            >
              <Cell fill={getBarColor(value)} />
              <Cell fill={COLORS.lightGray} />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center pt-10">
          <span className="text-4xl font-black text-slate-800">
            {Math.round(value)}
          </span>
          <span className="text-sm font-bold text-slate-400">종합 지수</span>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 print:p-0">
      {/* Report Header */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden mb-8 print:shadow-none print:border-none">
        <div className="bg-slate-800 p-8 text-white flex justify-between items-start">
          <div>
            <div className="flex items-center gap-2 mb-2 text-blue-400 font-bold uppercase tracking-wider text-xs">
              <FileText size={16} /> clinical assessment report
            </div>
            <h2 className="text-3xl font-bold">심리검사 결과 리포트</h2>
          </div>
          <div className="text-right">
            <div className="text-slate-400 text-sm font-mono">
              ID: {reportId}
            </div>
            <div className="text-slate-200 text-sm">{date}</div>
          </div>
        </div>

        <div className="p-8 space-y-12">
          {/* Section 1: Summary */}
          <section>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <Activity className="text-blue-500" size={20} /> 01. 종합 진단
                  결과
                </h3>
                <p className="text-slate-600 leading-relaxed mb-4">
                  종합적인 분석 결과, 당신의 심리 건강 지수는{" "}
                  <span className="font-bold text-blue-600">
                    {Math.round(stats.totalAvg)}점
                  </span>
                  입니다. 이는 전체 평균 대비{" "}
                  {stats.totalAvg > 60 ? "안정적인" : "관심이 필요한"} 수준으로
                  측정되었습니다.
                </p>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <div className="flex items-center gap-2 text-sm text-slate-500 mb-1">
                    <Info size={14} /> 종합 소견
                  </div>
                  <p className="text-sm font-medium text-slate-800">
                    {stats.totalAvg >= 70
                      ? "현재 전반적으로 균형 잡힌 심리 상태를 유지하고 계십니다."
                      : stats.totalAvg >= 50
                        ? "일부 영역에서 에너지가 다소 저하되어 있으나, 관리를 통해 회복이 가능한 단계입니다."
                        : "심리적 피로도가 높은 상태입니다. 충분한 휴식과 전문가의 조언이 필요할 수 있습니다."}
                  </p>
                </div>
              </div>
              <GaugeChart value={stats.totalAvg} />
            </div>
          </section>

          {/* Section 2: Detailed Breakdown */}
          <section>
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
              <ClipboardCheck className="text-blue-500" size={20} /> 02. 영역별
              세부 지표
            </h3>
            <div className="space-y-6">
              {stats.results.map((item, idx) => (
                <div key={idx} className="group">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-slate-700">
                      {item.subject}
                    </span>
                    <span
                      className="text-sm font-bold"
                      style={{ color: getBarColor(item.score) }}
                    >
                      {item.score} / 100
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden mb-2">
                    <div
                      className="h-full transition-all duration-1000"
                      style={{
                        width: `${item.score}%`,
                        backgroundColor: getBarColor(item.score),
                      }}
                    ></div>
                  </div>
                  <p className="text-sm text-slate-500">
                    {getInterpretation(item.subject, item.score)}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 3: Radar Chart */}
          <section className="bg-blue-50/50 rounded-2xl p-8 border border-blue-100">
            <h3 className="text-lg font-bold text-slate-800 mb-2 flex items-center gap-2">
              <Brain className="text-blue-500" size={20} /> 03. 심리 밸런스 맵
            </h3>
            <p className="text-sm text-slate-500 mb-8">
              영역별 점수를 시각화하여 당신의 심리적 강점과 보완점을 한눈에
              확인하세요.
            </p>
            <div className="h-80 w-full flex justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart
                  cx="50%"
                  cy="50%"
                  outerRadius="80%"
                  data={stats.results}
                >
                  <PolarGrid stroke="#cbd5e1" />
                  <PolarAngleAxis
                    dataKey="subject"
                    tick={{ fill: "#64748b", fontSize: 12, fontWeight: 600 }}
                  />
                  <PolarRadiusAxis
                    angle={30}
                    domain={[0, 100]}
                    tick={false}
                    axisLine={false}
                  />
                  <Radar
                    name="My Profile"
                    dataKey="score"
                    stroke={COLORS.primary}
                    fill={COLORS.primary}
                    fillOpacity={0.4}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </section>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 justify-center print:hidden pb-12">
        <button
          onClick={handlePrint}
          className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-900 text-white font-bold py-3 px-8 rounded-xl transition-all"
        >
          <Download size={18} /> PDF 결과 다운로드
        </button>
        <button
          onClick={onRestart}
          className="flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-bold py-3 px-8 rounded-xl transition-all"
        >
          <RefreshCw size={18} /> 다시 검사하기
        </button>
      </div>
    </div>
  );
};

const AdminDashboard = ({ onBack }) => {
  const [logs, setLogs] = useState([
    { id: "SESS-7291", time: "10분 전", status: "완료", score: 72 },
    { id: "SESS-8102", time: "45분 전", status: "완료", score: 58 },
    { id: "SESS-1049", time: "2시간 전", status: "중단", score: null },
    { id: "SESS-3382", time: "5시간 전", status: "완료", score: 81 },
    { id: "SESS-9192", time: "어제", status: "완료", score: 65 },
  ]);

  const stats = {
    total: 124,
    completed: 98,
    avgScore: 68.4,
  };

  return (
    <div className="max-w-6xl mx-auto py-12 px-4">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <LayoutDashboard className="text-blue-500" /> 관리자 대시보드
        </h2>
        <button
          onClick={onBack}
          className="text-slate-500 hover:text-slate-800 font-medium"
        >
          나가기
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {[
          {
            label: "누적 방문자",
            value: stats.total,
            unit: "명",
            icon: User,
            color: "text-blue-500",
          },
          {
            label: "검사 완료",
            value: stats.completed,
            unit: "건",
            icon: ClipboardCheck,
            color: "text-green-500",
          },
          {
            label: "평균 검사 지수",
            value: stats.avgScore,
            unit: "점",
            icon: Activity,
            color: "text-amber-500",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100"
          >
            <div className="flex justify-between items-start mb-4">
              <span className="text-sm font-bold text-slate-400 uppercase tracking-wider">
                {item.label}
              </span>
              <item.icon className={item.color} size={24} />
            </div>
            <div className="text-3xl font-black text-slate-800">
              {item.value}
              <span className="text-lg font-medium ml-1">{item.unit}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex justify-between items-center">
          <h3 className="font-bold text-slate-800 text-lg">최근 활동 로그</h3>
          <div className="text-sm text-slate-400">실시간 데이터</div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-400 text-xs font-bold uppercase tracking-wider">
                <th className="px-6 py-4">세션 ID</th>
                <th className="px-6 py-4">시간</th>
                <th className="px-6 py-4">상태</th>
                <th className="px-6 py-4">결과 지수</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {logs.map((log) => (
                <tr
                  key={log.id}
                  className="text-sm text-slate-600 hover:bg-slate-50/50 transition-colors"
                >
                  <td className="px-6 py-4 font-mono font-bold text-slate-800">
                    {log.id}
                  </td>
                  <td className="px-6 py-4">{log.time}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-bold ${log.status === "완료" ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"}`}
                    >
                      {log.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-bold">
                    {log.score ? `${log.score}점` : "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// --- MAIN APP ---

export default function App() {
  const [currentPage, setCurrentPage] = useState("landing"); // landing, assessment, analyzing, results, admin
  const [userAnswers, setUserAnswers] = useState([]);

  const handleStart = () => setCurrentPage("assessment");

  const handleComplete = (answers) => {
    setUserAnswers(answers);
    setCurrentPage("analyzing");
  };

  const handleAnalysisDone = () => setCurrentPage("results");
  const handleRestart = () => {
    setUserAnswers([]);
    setCurrentPage("landing");
  };

  const handleAdminToggle = () => {
    setCurrentPage((prev) => (prev === "admin" ? "landing" : "admin"));
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] font-sans text-slate-800 antialiased selection:bg-blue-100 selection:text-blue-700">
      <Header onAdminClick={handleAdminToggle} />

      <main className="container mx-auto">
        {currentPage === "landing" && <LandingPage onStart={handleStart} />}

        {currentPage === "assessment" && (
          <AssessmentPage onComplete={handleComplete} />
        )}

        {currentPage === "analyzing" && (
          <AnalyzingPage onDone={handleAnalysisDone} />
        )}

        {currentPage === "results" && (
          <ResultsPage answers={userAnswers} onRestart={handleRestart} />
        )}

        {currentPage === "admin" && (
          <AdminDashboard onBack={() => setCurrentPage("landing")} />
        )}
      </main>

      <footer className="py-8 text-center text-slate-400 text-sm border-t border-slate-100 bg-white/50 print:hidden">
        <p>© 2025 MindCore 심리건강 연구소. All rights reserved.</p>
        <p className="mt-1">본 검사는 의학적 진단을 대체할 수 없습니다.</p>
      </footer>
    </div>
  );
}
