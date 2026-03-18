import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Flag,
  Coffee,
  Frown,
  Ticket,
  Gift,
  Star,
  Zap,
  Award,
  Copy,
  Play,
  RotateCcw,
  CheckCircle2,
} from "lucide-react";

// --- Global Font Styles ---
const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;700;900&family=Poppins:wght@400;700;900&display=swap');
  
  body {
    font-family: 'Poppins', 'Noto Sans KR', sans-serif;
    background-color: #f8fafc;
    margin: 0;
    overflow-x: hidden;
  }

  .dice-face {
    position: absolute;
    width: 100%;
    height: 100%;
    background: white;
    border: 2px solid #e2e8f0;
    border-radius: 12px;
    box-shadow: inset 0 0 15px rgba(0,0,0,0.1);
    padding: 8px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(3, 1fr);
    gap: 2px;
  }

  /* Dot layouts for the 3D dice */
  .dot { display: block; width: 100%; height: 100%; background-color: #334155; border-radius: 50%; box-shadow: inset 0 2px 4px rgba(0,0,0,0.3); }
  .dot.red { background-color: #ef4444; }
  .dot-center { grid-column: 2; grid-row: 2; }
  .dot-tl { grid-column: 1; grid-row: 1; }
  .dot-tr { grid-column: 3; grid-row: 1; }
  .dot-ml { grid-column: 1; grid-row: 2; }
  .dot-mr { grid-column: 3; grid-row: 2; }
  .dot-bl { grid-column: 1; grid-row: 3; }
  .dot-br { grid-column: 3; grid-row: 3; }
`;

// --- Board Configuration ---
const BOARD_SPACES = [
  {
    id: 0,
    name: "출발",
    icon: Flag,
    color: "bg-purple-600",
    textColor: "text-white",
    type: "START",
    prize: null,
  },
  {
    id: 1,
    name: "비타민 음료",
    icon: Zap,
    color: "bg-teal-50",
    textColor: "text-teal-700",
    type: "PRIZE",
    prize: "비타민 에너지 드링크",
  },
  {
    id: 2,
    name: "꽝",
    icon: Frown,
    color: "bg-gray-100",
    textColor: "text-gray-600",
    type: "OOPS",
    prize: null,
  },
  {
    id: 3,
    name: "5% 할인",
    icon: Ticket,
    color: "bg-yellow-50",
    textColor: "text-yellow-700",
    type: "PRIZE",
    prize: "전 품목 5% 할인쿠폰",
  },
  {
    id: 4,
    name: "미니 굿즈",
    icon: Gift,
    color: "bg-pink-50",
    textColor: "text-pink-700",
    type: "PRIZE",
    prize: "브랜드 캐릭터 스티커",
  },
  {
    id: 5,
    name: "보너스",
    icon: Star,
    color: "bg-blue-500",
    textColor: "text-white",
    type: "BONUS",
    prize: "주사위 한번 더!",
  },
  {
    id: 6,
    name: "아메리카노",
    icon: Coffee,
    color: "bg-teal-50",
    textColor: "text-teal-700",
    type: "PRIZE",
    prize: "아이스 아메리카노",
  },
  {
    id: 7,
    name: "꽝",
    icon: Frown,
    color: "bg-gray-100",
    textColor: "text-gray-600",
    type: "OOPS",
    prize: null,
  },
  {
    id: 8,
    name: "10% 할인",
    icon: Ticket,
    color: "bg-yellow-50",
    textColor: "text-yellow-700",
    type: "PRIZE",
    prize: "전 품목 10% 할인쿠폰",
  },
  {
    id: 9,
    name: "키링",
    icon: Gift,
    color: "bg-pink-50",
    textColor: "text-pink-700",
    type: "PRIZE",
    prize: "한정판 아크릴 키링",
  },
  {
    id: 10,
    name: "보너스",
    icon: Star,
    color: "bg-blue-500",
    textColor: "text-white",
    type: "BONUS",
    prize: "주사위 한번 더!",
  },
  {
    id: 11,
    name: "에이드",
    icon: Coffee,
    color: "bg-teal-50",
    textColor: "text-teal-700",
    type: "PRIZE",
    prize: "청포도 에이드",
  },
  {
    id: 12,
    name: "꽝",
    icon: Frown,
    color: "bg-gray-100",
    textColor: "text-gray-600",
    type: "OOPS",
    prize: null,
  },
  {
    id: 13,
    name: "15% 할인",
    icon: Ticket,
    color: "bg-yellow-50",
    textColor: "text-yellow-700",
    type: "PRIZE",
    prize: "프리미엄 15% 할인쿠폰",
  },
  {
    id: 14,
    name: "에코백",
    icon: Award,
    color: "bg-pink-50",
    textColor: "text-pink-700",
    type: "PRIZE",
    prize: "시그니처 에코백",
  },
  {
    id: 15,
    name: "보너스",
    icon: Star,
    color: "bg-blue-500",
    textColor: "text-white",
    type: "BONUS",
    prize: "주사위 한번 더!",
  },
  {
    id: 16,
    name: "쿠키",
    icon: Coffee,
    color: "bg-teal-50",
    textColor: "text-teal-700",
    type: "PRIZE",
    prize: "수제 초코 쿠키",
  },
  {
    id: 17,
    name: "꽝",
    icon: Frown,
    color: "bg-gray-100",
    textColor: "text-gray-600",
    type: "OOPS",
    prize: null,
  },
  {
    id: 18,
    name: "20% 할인",
    icon: Ticket,
    color: "bg-yellow-50",
    textColor: "text-yellow-700",
    type: "PRIZE",
    prize: "VVIP 20% 특별 할인쿠폰",
  },
  {
    id: 19,
    name: "티셔츠",
    icon: Award,
    color: "bg-purple-100",
    textColor: "text-purple-800",
    type: "PRIZE",
    prize: "이벤트 한정 티셔츠",
  },
];

// Helper to map 0-19 index to 6x6 grid coordinates (percentages)
const getCellPos = (index) => {
  if (index >= 0 && index <= 5) return { col: index, row: 0 };
  if (index >= 6 && index <= 9) return { col: 5, row: index - 5 };
  if (index >= 10 && index <= 15) return { col: 15 - index, row: 5 };
  if (index >= 16 && index <= 19) return { col: 0, row: 20 - index };
  return { col: 0, row: 0 };
};

// --- Subcomponents ---

const FloatingConfetti = () => {
  const colors = ["#7C3AED", "#EC4899", "#14B8A6", "#F59E0B", "#3B82F6"];
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-4 h-4 rounded-sm opacity-60"
          style={{
            backgroundColor: colors[Math.floor(Math.random() * colors.length)],
          }}
          initial={{
            x: `${Math.random() * 100}vw`,
            y: `${Math.random() * 100}vh`,
            rotate: Math.random() * 360,
            scale: Math.random() * 0.5 + 0.5,
          }}
          animate={{
            y: [null, `${Math.random() * -100}vh`],
            rotate: [null, Math.random() * 720],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            ease: "linear",
            repeat: Infinity,
            repeatType: "loop",
          }}
        />
      ))}
    </div>
  );
};

const ConfettiRain = () => {
  const colors = ["#7C3AED", "#EC4899", "#14B8A6", "#F59E0B", "#3B82F6"];
  return (
    <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden">
      {[...Array(60)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-3 h-3 rounded-full"
          style={{
            backgroundColor: colors[Math.floor(Math.random() * colors.length)],
          }}
          initial={{
            x: `${Math.random() * 100}vw`,
            y: -20,
            rotate: 0,
          }}
          animate={{
            y: "100vh",
            x: `${(Math.random() - 0.5) * 50 + Math.random() * 100}vw`,
            rotate: Math.random() * 720,
          }}
          transition={{
            duration: Math.random() * 2 + 2,
            ease: "linear",
            repeat: Infinity,
          }}
        />
      ))}
    </div>
  );
};

const Dice3D = ({ value, isRolling }) => {
  const rotations = {
    1: { x: 0, y: 0 },
    2: { x: 0, y: -90 },
    3: { x: -90, y: 0 },
    4: { x: 90, y: 0 },
    5: { x: 0, y: 90 },
    6: { x: 180, y: 0 },
  };

  const finalRotation = value ? rotations[value] : rotations[1];

  return (
    <div
      style={{ perspective: "800px" }}
      className="mx-auto my-4 md:my-8 z-10 scale-100 md:scale-125"
    >
      <motion.div
        className="relative w-16 h-16"
        style={{ transformStyle: "preserve-3d" }}
        animate={
          isRolling
            ? {
                rotateX: [0, 360, 720, 1080, 1440],
                rotateY: [0, 360, 720, 1080, 1440],
              }
            : {
                rotateX: finalRotation.x,
                rotateY: finalRotation.y,
              }
        }
        transition={
          isRolling
            ? { duration: 1.5, ease: "linear", repeat: Infinity }
            : { duration: 0.6, type: "spring", stiffness: 200, damping: 20 }
        }
      >
        <div className="dice-face" style={{ transform: "translateZ(32px)" }}>
          <span className="dot dot-center red"></span>
        </div>
        <div
          className="dice-face"
          style={{ transform: "rotateY(90deg) translateZ(32px)" }}
        >
          <span className="dot dot-tl"></span>
          <span className="dot dot-br"></span>
        </div>
        <div
          className="dice-face"
          style={{ transform: "rotateX(90deg) translateZ(32px)" }}
        >
          <span className="dot dot-tl"></span>
          <span className="dot dot-center"></span>
          <span className="dot dot-br"></span>
        </div>
        <div
          className="dice-face"
          style={{ transform: "rotateX(-90deg) translateZ(32px)" }}
        >
          <span className="dot dot-tl"></span>
          <span className="dot dot-tr"></span>
          <span className="dot dot-bl"></span>
          <span className="dot dot-br"></span>
        </div>
        <div
          className="dice-face"
          style={{ transform: "rotateY(-90deg) translateZ(32px)" }}
        >
          <span className="dot dot-tl"></span>
          <span className="dot dot-tr"></span>
          <span className="dot dot-center"></span>
          <span className="dot dot-bl"></span>
          <span className="dot dot-br"></span>
        </div>
        <div
          className="dice-face"
          style={{ transform: "rotateY(180deg) translateZ(32px)" }}
        >
          <span className="dot dot-tl"></span>
          <span className="dot dot-tr"></span>
          <span className="dot dot-ml"></span>
          <span className="dot dot-mr"></span>
          <span className="dot dot-bl"></span>
          <span className="dot dot-br"></span>
        </div>
      </motion.div>
    </div>
  );
};

// --- Main Application ---
export default function App() {
  const [gameState, setGameState] = useState("START"); // START, PLAYING, RESULT
  const [currentPos, setCurrentPos] = useState(0);
  const [targetPos, setTargetPos] = useState(0);
  const [diceValue, setDiceValue] = useState(1);
  const [isRolling, setIsRolling] = useState(false);
  const [isMoving, setIsMoving] = useState(false);
  const [currentPrize, setCurrentPrize] = useState(null);
  const [couponCode, setCouponCode] = useState("");
  const [toastMsg, setToastMsg] = useState("");
  const [copySuccess, setCopySuccess] = useState(false);

  // Handle Piece Movement Loop
  useEffect(() => {
    if (isMoving && currentPos !== targetPos) {
      const timer = setTimeout(() => {
        setCurrentPos((prev) => (prev + 1) % 20);
      }, 250); // Speed of movement per space
      return () => clearTimeout(timer);
    } else if (isMoving && currentPos === targetPos) {
      setIsMoving(false);
      handleLandedSpace(BOARD_SPACES[currentPos]);
    }
  }, [isMoving, currentPos, targetPos]);

  const handleLandedSpace = (space) => {
    if (space.type === "BONUS") {
      showToast("✨ 보너스! 주사위를 한번 더 굴리세요!");
    } else if (space.type === "START") {
      showToast("🏁 출발점을 지나쳤습니다!");
    } else {
      setTimeout(() => {
        setCurrentPrize(space);
        setCouponCode(
          `EVENT-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
        );
        setGameState("RESULT");
      }, 500);
    }
  };

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 3000);
  };

  const handleRollDice = () => {
    if (isRolling || isMoving) return;
    setIsRolling(true);
    setToastMsg("");

    // Simulate dice roll
    const value = Math.floor(Math.random() * 6) + 1;
    setDiceValue(value);

    setTimeout(() => {
      setIsRolling(false);
      setTargetPos((currentPos + value) % 20);
      setIsMoving(true);
    }, 1500);
  };

  const copyToClipboard = () => {
    try {
      navigator.clipboard.writeText(couponCode);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      // Fallback
      const el = document.createElement("textarea");
      el.value = couponCode;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    }
  };

  const resetGame = () => {
    setCurrentPos(0);
    setTargetPos(0);
    setDiceValue(1);
    setCurrentPrize(null);
    setGameState("PLAYING");
  };

  // --- Screens ---

  if (gameState === "START") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-teal-100 flex items-center justify-center p-4 relative overflow-hidden">
        <style>{globalStyles}</style>
        <FloatingConfetti />
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", duration: 1 }}
          className="relative z-10 bg-white/80 backdrop-blur-xl p-8 md:p-16 rounded-[2rem] shadow-2xl text-center max-w-lg w-full border border-white"
        >
          <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl mx-auto flex items-center justify-center shadow-lg transform rotate-12 mb-8">
            <Gift className="w-12 h-12 text-white transform -rotate-12" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-gray-800 mb-4 tracking-tight">
            🎲 부루마블{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">
              이벤트
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 font-medium">
            주사위를 굴려 특별한 경품을 받아가세요!
          </p>
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setGameState("PLAYING")}
            className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white rounded-2xl text-xl font-bold shadow-xl flex items-center justify-center gap-3 transition-all"
          >
            <Play className="w-6 h-6 fill-current" />
            게임 시작
          </motion.button>
          <p className="mt-6 text-sm text-gray-400">
            로그인 없이 바로 참여 가능합니다
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-purple-50 p-2 md:p-8 flex flex-col items-center justify-center relative">
      <style>{globalStyles}</style>

      {/* Header */}
      <div className="mb-4 md:mb-8 text-center relative z-10">
        <h2 className="text-2xl md:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500 flex items-center justify-center gap-2">
          <Gift className="w-6 h-6 text-purple-600" />
          POPUP STORE EVENT
        </h2>
      </div>

      {/* Toast Message */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-8 left-1/2 transform -translate-x-1/2 z-50 bg-gray-900 text-white px-6 py-3 rounded-full shadow-2xl font-bold flex items-center gap-2"
          >
            <Star className="w-5 h-5 text-yellow-400 fill-current" />
            {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Game Board Container */}
      <div className="w-full max-w-4xl aspect-square bg-white rounded-3xl p-2 md:p-4 shadow-2xl border border-gray-200 relative">
        <div className="relative w-full h-full bg-slate-50 rounded-2xl border-4 border-slate-200 overflow-hidden">
          {/* Render Board Spaces */}
          {BOARD_SPACES.map((space, index) => {
            const { col, row } = getCellPos(index);
            const Icon = space.icon;
            // Highlight current target path if moving
            const isPath =
              isMoving &&
              ((targetPos > currentPos &&
                index > currentPos &&
                index <= targetPos) ||
                (targetPos < currentPos &&
                  (index > currentPos || index <= targetPos)));

            return (
              <div
                key={space.id}
                className={`absolute flex flex-col items-center justify-center border border-slate-200 p-1 md:p-2 transition-colors duration-300 ${space.color} ${isPath ? "opacity-80" : ""}`}
                style={{
                  left: `${col * 16.666}%`,
                  top: `${row * 16.666}%`,
                  width: "16.666%",
                  height: "16.666%",
                }}
              >
                <Icon
                  className={`w-4 h-4 md:w-8 md:h-8 mb-1 md:mb-2 ${space.textColor} opacity-80`}
                />
                <span
                  className={`text-[9px] md:text-xs lg:text-sm font-bold text-center leading-tight break-keep ${space.textColor}`}
                >
                  {space.name}
                </span>
              </div>
            );
          })}

          {/* Center Area (Logo, Dice, Button) */}
          <div
            className="absolute bg-white/90 backdrop-blur-sm border-4 border-white shadow-inner rounded-3xl flex flex-col items-center justify-center p-4 z-0"
            style={{
              left: "16.666%",
              top: "16.666%",
              width: "66.666%",
              height: "66.666%",
            }}
          >
            <div className="text-center mb-2 md:mb-6">
              <h3 className="text-xl md:text-4xl font-black text-gray-800 tracking-wider">
                MARBLE
              </h3>
              <p className="text-xs md:text-sm text-gray-500 font-medium">
                LUCKY DRAW
              </p>
            </div>

            <Dice3D value={diceValue} isRolling={isRolling} />

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleRollDice}
              disabled={isRolling || isMoving}
              className={`mt-2 md:mt-6 px-6 py-3 md:px-10 md:py-4 rounded-full font-bold text-sm md:text-lg shadow-xl transition-all ${
                isRolling || isMoving
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-gradient-to-r from-purple-600 to-pink-500 text-white hover:shadow-purple-500/30"
              }`}
            >
              {isRolling
                ? "굴러가는 중..."
                : isMoving
                  ? "이동 중..."
                  : "주사위 굴리기"}
            </motion.button>
          </div>

          {/* Player Piece */}
          <motion.div
            className="absolute z-20 flex items-center justify-center pointer-events-none"
            style={{
              width: "16.666%",
              height: "16.666%",
            }}
            initial={false}
            animate={{
              left: `${getCellPos(currentPos).col * 16.666}%`,
              top: `${getCellPos(currentPos).row * 16.666}%`,
            }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
          >
            <motion.div
              className="w-8 h-8 md:w-14 md:h-14 bg-white rounded-full shadow-[0_10px_20px_rgba(0,0,0,0.3)] border-4 border-indigo-600 flex items-center justify-center text-lg md:text-2xl"
              animate={isMoving ? { y: [-10, 0, -10] } : { y: 0 }}
              transition={{ repeat: isMoving ? Infinity : 0, duration: 0.3 }}
            >
              🚀
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Result Modal Overlay */}
      <AnimatePresence>
        {gameState === "RESULT" && currentPrize && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {currentPrize.type !== "OOPS" && <ConfettiRain />}

            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              className="relative bg-white rounded-[2rem] shadow-2xl p-8 md:p-12 w-full max-w-md text-center border-4 border-purple-100 z-10"
            >
              {currentPrize.type === "OOPS" ? (
                <>
                  <div className="w-24 h-24 bg-gray-100 rounded-full mx-auto flex items-center justify-center mb-6">
                    <Frown className="w-12 h-12 text-gray-400" />
                  </div>
                  <h3 className="text-3xl font-black text-gray-800 mb-2">
                    아쉽네요!
                  </h3>
                  <p className="text-gray-500 mb-8">
                    다음 기회에 다시 도전해보세요.
                  </p>
                </>
              ) : (
                <>
                  <div className="w-24 h-24 bg-purple-100 rounded-full mx-auto flex items-center justify-center mb-6 relative">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="absolute inset-0 border-4 border-dashed border-purple-300 rounded-full"
                    />
                    <Award className="w-12 h-12 text-purple-600 relative z-10" />
                  </div>
                  <h4 className="text-sm font-bold text-purple-600 mb-1">
                    당첨!
                  </h4>
                  <h3 className="text-2xl md:text-3xl font-black text-gray-800 mb-2">
                    {currentPrize.prize}
                  </h3>
                  <p className="text-gray-500 mb-8 text-sm md:text-base">
                    안내 데스크에 아래 쿠폰 코드를 보여주세요.
                  </p>

                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 mb-8 flex items-center justify-between group">
                    <span className="font-mono text-xl font-bold text-gray-800 tracking-wider">
                      {couponCode}
                    </span>
                    <button
                      onClick={copyToClipboard}
                      className="p-2 bg-white rounded-lg shadow-sm border border-gray-200 hover:bg-gray-50 transition-colors"
                      title="코드 복사"
                    >
                      {copySuccess ? (
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                      ) : (
                        <Copy className="w-5 h-5 text-gray-500 group-hover:text-purple-600" />
                      )}
                    </button>
                  </div>
                </>
              )}

              <div className="flex gap-4">
                <button
                  onClick={() => setGameState("START")}
                  className="flex-1 py-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-bold transition-colors"
                >
                  처음으로
                </button>
                <button
                  onClick={resetGame}
                  className="flex-1 py-4 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-5 h-5" />
                  다시 하기
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
