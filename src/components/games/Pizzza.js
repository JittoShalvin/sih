import React, { useEffect, useMemo, useRef, useState } from "react";
import PizzaCanvas from "./PizzaCanvas";

const REALISTIC_SLICE_COUNTS = [4, 6, 8, 10, 12]; // common pizza cuts
const TOTAL_QUESTIONS = 10; // NEW: Fixed 10 questions
const TIME_PER_QUESTION = 30; // NEW: Fixed 30 seconds per question

function gcd(a, b) {
  return b === 0 ? Math.abs(a) : gcd(b, a % b);
}

function simplify(n, d) {
  const g = gcd(n, d);
  return [n / g, d / g];
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function makeRound() {
  const slices = REALISTIC_SLICE_COUNTS[Math.floor(Math.random() * REALISTIC_SLICE_COUNTS.length)];
  const left = randomInt(1, slices - 1);
  const [sn, sd] = simplify(left, slices);
  return {
    total: slices,
    left,
    answerNum: sn,
    answerDen: sd,
  };
}

// Time Bar Component
function TimeBar({ timeLeft, totalTime, isPaused }) {
  const progress = (timeLeft / totalTime) * 100;
  const getBarColor = () => {
    if (progress <= 16.67) return "#ff4757";
    if (progress <= 33.33) return "#ffa502";
    return "#2ed573";
  };

  return (
    <div style={styles.timeBarContainer}>
      <div style={styles.timeBarBackground}>
        <div 
          style={{
            ...styles.timeBarFill,
            width: `${progress}%`,
            backgroundColor: getBarColor(),
            transition: isPaused ? "none" : "width 1s linear, background-color 0.3s ease"
          }}
        />
        {isPaused && (
          <div style={styles.timeBarPausedOverlay}>
            <span style={styles.pausedText}>⏸️ PAUSED</span>
          </div>
        )}
      </div>
      <div style={styles.timeBarInfo}>
        <span style={styles.timeRemaining}>{timeLeft}s remaining</span>
        <span style={styles.timeTotal}>/ {totalTime}s</span>
      </div>
    </div>
  );
}

// NEW: Progress Display Component
function ProgressDisplay({ currentQuestion, totalQuestions }) {
  return (
    <div style={styles.progressContainer}>
      <div style={styles.progressInfo}>
        <span style={styles.questionCounter}>
          Question {currentQuestion} of {totalQuestions}
        </span>
        <div style={styles.progressBar}>
          <div 
            style={{
              ...styles.progressFill,
              width: `${(currentQuestion / totalQuestions) * 100}%`
            }}
          />
        </div>
      </div>
    </div>
  );
}

// Updated Incorrect Answers Report Component
function IncorrectAnswersReport({ incorrectAnswers, onClose }) {
  if (incorrectAnswers.length === 0) {
    return (
      <div style={styles.reportOverlay}>
        <div style={styles.reportCard}>
          <h3 style={styles.reportTitle}>🎉 Perfect Score!</h3>
          <p style={styles.nothingWrong}>You got all {TOTAL_QUESTIONS} questions correct! Amazing job!</p>
          <button onClick={onClose} style={styles.closeReportButton}>
            Close Report
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.reportOverlay}>
      <div style={styles.reportCard}>
        <h3 style={styles.reportTitle}>📊 Incorrect Answers Report</h3>
        <p style={styles.reportSubtitle}>
          You got {incorrectAnswers.length} out of {TOTAL_QUESTIONS} questions wrong. Here's what to review:
        </p>
        
        <div style={styles.incorrectList}>
          {incorrectAnswers.map((item, index) => (
            <div key={index} style={styles.incorrectItem}>
              <div style={styles.questionNumber}>Question #{item.questionNumber}</div>
              <div style={styles.pizzaDetails}>
                <strong>Pizza:</strong> {item.total} slices total, {item.left} slices remaining
              </div>
              <div style={styles.answerComparison}>
                <div style={styles.yourAnswer}>
                  <span style={styles.answerLabel}>Your Answer:</span>
                  <span style={styles.wrongAnswer}>{item.yourAnswer}</span>
                </div>
                <div style={styles.correctAnswer}>
                  <span style={styles.answerLabel}>Correct Answer:</span>
                  <span style={styles.rightAnswer}>{item.correctAnswer}</span>
                </div>
              </div>
              <div style={styles.scoreDetails}>
                <strong>Time taken:</strong> {item.timeTaken}s | <strong>Points earned:</strong> {item.pointsEarned}
              </div>
              <div style={styles.reasonWhy}>
                <strong>Why:</strong> {item.left} slices out of {item.total} total slices = {item.correctAnswer}
              </div>
            </div>
          ))}
        </div>
        
        <button onClick={onClose} style={styles.closeReportButton}>
          Close Report
        </button>
      </div>
    </div>
  );
}

// Updated Final Results Screen Component
function FinalResultsScreen({ totalScore, maxPossibleScore, correctAnswers, incorrectAnswers, onRestart, onViewReport }) {
  const percentage = Math.round((correctAnswers / TOTAL_QUESTIONS) * 100);
  
  const getGrade = () => {
    if (percentage >= 90) return { grade: "A+", color: "#2ed573", message: "Outstanding!" };
    if (percentage >= 80) return { grade: "A", color: "#26de81", message: "Excellent work!" };
    if (percentage >= 70) return { grade: "B", color: "#45aaf2", message: "Good job!" };
    if (percentage >= 60) return { grade: "C", color: "#ffa502", message: "Not bad, keep practicing!" };
    return { grade: "F", color: "#ff4757", message: "Need more practice!" };
  };

  const gradeInfo = getGrade();

  return (
    <div style={styles.gameOverOverlay}>
      <div style={styles.gameOverCard}>
        <h2 style={styles.gameOverTitle}>🎯 Quiz Complete!</h2>
        
        <div style={styles.gradeDisplay}>
          <div style={{ ...styles.gradeCircle, borderColor: gradeInfo.color }}>
            <span style={{ ...styles.gradeLetter, color: gradeInfo.color }}>{gradeInfo.grade}</span>
          </div>
          <div style={styles.gradeMessage}>{gradeInfo.message}</div>
        </div>

        <div style={styles.gameOverStats}>
          <div style={styles.statItem}>
            <span style={styles.statLabel}>Final Score:</span>
            <span style={styles.statValue}>{totalScore} / {maxPossibleScore}</span>
          </div>
          <div style={styles.statItem}>
            <span style={styles.statLabel}>Accuracy:</span>
            <span style={styles.statValue}>{percentage}%</span>
          </div>
          <div style={styles.statItem}>
            <span style={styles.statLabel}>Correct:</span>
            <span style={{ ...styles.statValue, color: "#2ed573" }}>{correctAnswers}</span>
          </div>
          <div style={styles.statItem}>
            <span style={styles.statLabel}>Wrong:</span>
            <span style={{ ...styles.statValue, color: "#ff4757" }}>{incorrectAnswers.length}</span>
          </div>
        </div>

        <div style={styles.gameOverButtons}>
          <button onClick={onRestart} style={styles.restartButton}>
            🔄 Try Again
          </button>
          <button onClick={onViewReport} style={styles.reportButton}>
            📊 View Report
          </button>
        </div>
      </div>
    </div>
  );
}

function App() {
  // Game state
  const [round, setRound] = useState(makeRound);
  const [numerator, setNumerator] = useState("");
  const [denominator, setDenominator] = useState("");
  const [isPaused, setIsPaused] = useState(false);
  
  // NEW: Quiz progress tracking
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const [quizComplete, setQuizComplete] = useState(false);
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());

  // NEW: Scoring system
  const [totalScore, setTotalScore] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  
  // Report system
  const [incorrectAnswers, setIncorrectAnswers] = useState([]);
  const [showReport, setShowReport] = useState(false);

  // Timer state
  const [timeLeft, setTimeLeft] = useState(TIME_PER_QUESTION);
  const [status, setStatus] = useState("");

  const timerRef = useRef(null);
  const numeratorRef = useRef(null);
  const denominatorRef = useRef(null);

  // NEW: Calculate max possible score (1000 points per question)
  const maxPossibleScore = TOTAL_QUESTIONS * 1000;

  useEffect(() => {
    if (quizComplete) return;
    
    setTimeLeft(TIME_PER_QUESTION);
    setQuestionStartTime(Date.now()); // NEW: Track start time
    
    if (timerRef.current) clearInterval(timerRef.current);
    
    if (!isPaused) {
      timerRef.current = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) {
            clearInterval(timerRef.current);
            handleTimeout();
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }
    
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [round, isPaused, quizComplete]);

  const togglePause = () => {
    if (quizComplete) return;
    setIsPaused(prev => !prev);
  };

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'Escape' && !quizComplete && !showReport) {
        togglePause();
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [quizComplete, showReport]);

  // NEW: Calculate score based on time taken
  function calculateScore(timeTaken) {
    // 1000 points max, reduced by time taken
    // Faster answers get more points
    const basePoints = 1000;
    const timePenalty = Math.floor((TIME_PER_QUESTION - timeTaken) * (basePoints / TIME_PER_QUESTION));
    return Math.max(100, timePenalty); // Minimum 100 points for correct answer
  }

  function nextQuestion() {
    if (currentQuestion >= TOTAL_QUESTIONS) {
      // Quiz complete
      setQuizComplete(true);
      setStatus("Quiz Complete! 🎉");
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }
    
    setCurrentQuestion(prev => prev + 1);
    setRound(makeRound());
    setNumerator("");
    setDenominator("");
    setStatus("");
    
    setTimeout(() => {
      if (numeratorRef.current && !isPaused && !quizComplete) {
        numeratorRef.current.focus();
      }
    }, 100);
  }

  function handleTimeout() {
    const timeTaken = TIME_PER_QUESTION;
    
    // Record timeout as incorrect answer
    const timeoutAnswer = {
      questionNumber: currentQuestion,
      total: round.total,
      left: round.left,
      correctAnswer: `${round.answerNum}/${round.answerDen}`,
      yourAnswer: "Time ran out",
      timeTaken: timeTaken,
      pointsEarned: 0,
      reason: "timeout"
    };
    
    setIncorrectAnswers(prev => [...prev, timeoutAnswer]);
    setStatus("Time's up! ⏰");
    
    setTimeout(() => nextQuestion(), 650);
  }

  function restartQuiz() {
    setQuizComplete(false);
    setCurrentQuestion(1);
    setTotalScore(0);
    setCorrectAnswers(0);
    setIsPaused(false);
    setRound(makeRound());
    setNumerator("");
    setDenominator("");
    setStatus("");
    setIncorrectAnswers([]);
    setShowReport(false);
    setQuestionStartTime(Date.now());
    
    setTimeout(() => {
      if (numeratorRef.current) numeratorRef.current.focus();
    }, 100);
  }

  function showIncorrectReport() {
    setShowReport(true);
  }

  function closeReport() {
    setShowReport(false);
  }

  function parseSeparateFraction(numStr, denStr) {
    const n = parseInt(numStr?.trim() || "", 10);
    const d = parseInt(denStr?.trim() || "", 10);
    if (!Number.isFinite(n) || !Number.isFinite(d) || d === 0) return null;
    const [sn, sd] = simplify(n, d);
    return { n: sn, d: sd };
  }

  function onSubmit(e) {
    e.preventDefault();
    if (isPaused || quizComplete) return;
    
    const f = parseSeparateFraction(numerator, denominator);
    if (!f) {
      setStatus("Enter valid numbers for both numerator and denominator");
      return;
    }
    
    const timeTaken = TIME_PER_QUESTION - timeLeft;
    
    if (f.n === round.answerNum && f.d === round.answerDen) {
      // Correct answer - calculate score based on speed
      const points = calculateScore(timeTaken);
      setTotalScore(prev => prev + points);
      setCorrectAnswers(prev => prev + 1);
      setStatus(`Correct! +${points} points 🎉`);
      
      setTimeout(() => nextQuestion(), 500);
    } else {
      // Incorrect answer
      const incorrectAnswer = {
        questionNumber: currentQuestion,
        total: round.total,
        left: round.left,
        correctAnswer: `${round.answerNum}/${round.answerDen}`,
        yourAnswer: `${f.n}/${f.d}`,
        timeTaken: timeTaken,
        pointsEarned: 0,
        reason: "incorrect"
      };
      
      setIncorrectAnswers(prev => [...prev, incorrectAnswer]);
      setStatus(`Wrong! Answer was ${round.answerNum}/${round.answerDen}`);
      
      setTimeout(() => nextQuestion(), 800);
    }
  }

  const handleNumeratorChange = (e) => {
    setNumerator(e.target.value);
  };

  const handleNumeratorKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (denominatorRef.current) {
        denominatorRef.current.focus();
      }
    }
  };

  const handleDenominatorChange = (e) => {
    setDenominator(e.target.value);
  };

  const handleDenominatorKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      onSubmit(e);
    }
  };

  const prompt = useMemo(() => {
    return `Enter the fraction of pizza left as separate numerator and denominator.`;
  }, []);

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>🍕 Pizza Fractions Quiz</h1>
        
        {/* NEW: Progress Display */}
        {!quizComplete && <ProgressDisplay currentQuestion={currentQuestion} totalQuestions={TOTAL_QUESTIONS} />}
        
        {!quizComplete && <TimeBar timeLeft={timeLeft} totalTime={TIME_PER_QUESTION} isPaused={isPaused} />}
        
        {!quizComplete && (
          <div style={styles.topRow}>
            <div>Current Score: {totalScore}</div>
            <div>Correct: {correctAnswers}/{TOTAL_QUESTIONS}</div>
            <div>Time Left: {timeLeft}s</div>
            <div>Max Score: {maxPossibleScore}</div>
          </div>
        )}

        {/* Incorrect Answers Report */}
        {showReport && (
          <IncorrectAnswersReport 
            incorrectAnswers={incorrectAnswers}
            onClose={closeReport}
          />
        )}

        {/* Final Results Screen */}
        {quizComplete && !showReport && (
          <FinalResultsScreen 
            totalScore={totalScore}
            maxPossibleScore={maxPossibleScore}
            correctAnswers={correctAnswers}
            incorrectAnswers={incorrectAnswers}
            onRestart={restartQuiz}
            onViewReport={showIncorrectReport}
          />
        )}

        {isPaused && !quizComplete && !showReport && (
          <div style={styles.pauseOverlay}>
            <div style={styles.pauseMessage}>
              <h2>⏸️ Quiz Paused</h2>
              <p>Press ESC or click Resume to continue</p>
            </div>
          </div>
        )}

        <div style={styles.gameArea}>
          <div style={styles.pizzaContainer}>
            <PizzaCanvas
              size={280}
              totalSlices={round.total}
              leftSlices={round.left}
            />
            <button 
              onClick={togglePause}
              style={{
                ...styles.pauseButton,
                opacity: quizComplete || showReport ? 0.3 : 1,
                cursor: quizComplete || showReport ? 'not-allowed' : 'pointer'
              }}
              title={quizComplete ? "Quiz Complete" : showReport ? "Viewing Report" : isPaused ? "Resume (ESC)" : "Pause (ESC)"}
              disabled={quizComplete || showReport}
            >
              {isPaused ? "▶️" : "⏸️"}
            </button>
          </div>
          
          <div style={styles.infoPanel}>
            <div style={styles.prompt} aria-live="polite">
              {quizComplete ? "Quiz Complete!" : showReport ? "Viewing Report" : "How much pizza is left?"}
            </div>
            
            <form onSubmit={onSubmit} style={styles.form} aria-label={prompt}>
              <div style={styles.fractionInputContainer}>
                <div style={styles.fractionDisplay}>
                  <input
                    ref={numeratorRef}
                    type="number"
                    inputMode="numeric"
                    placeholder="?"
                    value={numerator}
                    onChange={handleNumeratorChange}
                    onKeyDown={handleNumeratorKeyDown}
                    style={styles.fractionInput}
                    aria-label="Numerator (top number)"
                    disabled={isPaused || quizComplete || showReport}
                    autoFocus
                    min="0"
                    step="1"
                  />
                  <div style={styles.fractionLine}></div>
                  <input
                    ref={denominatorRef}
                    type="number"
                    inputMode="numeric"
                    placeholder="?"
                    value={denominator}
                    onChange={handleDenominatorChange}
                    onKeyDown={handleDenominatorKeyDown}
                    style={styles.fractionInput}
                    aria-label="Denominator (bottom number)"
                    disabled={isPaused || quizComplete || showReport}
                    min="1"
                    step="1"
                  />
                </div>
                <button 
                  type="submit" 
                  style={{
                    ...styles.button,
                    opacity: isPaused || quizComplete || showReport ? 0.5 : 1,
                    cursor: isPaused || quizComplete || showReport ? 'not-allowed' : 'pointer'
                  }}
                  disabled={isPaused || quizComplete || showReport}
                >
                  Submit
                </button>
              </div>
            </form>

            <div role="status" aria-live="polite" style={styles.status}>
              {isPaused ? "Quiz is paused" : showReport ? "Viewing incorrect answers report" : status}
            </div>

            {!quizComplete && !showReport && (
              <div style={styles.keyboardHints}>
                💡 <strong>Scoring:</strong> Faster answers earn more points! Maximum 1000 points per question.
              </div>
            )}

            {!quizComplete && !showReport && (
              <div style={styles.pauseControls}>
                <button onClick={togglePause} style={styles.pauseControlButton}>
                  {isPaused ? "▶️ Resume" : "⏸️ Pause"}
                </button>
                <span style={styles.pauseHint}>or press ESC</span>
              </div>
            )}
          </div>
        </div>

        <div style={styles.footer}>
          💡 Tip: Answer quickly for maximum points! Reduce fractions to simplest form.
        </div>
      </div>
    </div>
  );
}

// Updated styles with new components
const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(180deg, #fff8e7, #ffe9c7)",
    padding: "16px",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif",
  },
  card: {
    width: "min(980px, 100%)",
    background: "white",
    borderRadius: "16px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    padding: "20px",
    position: "relative",
  },
  title: {
    margin: "0 0 20px 0",
    textAlign: "center",
    color: "#8B4513",
    fontSize: "2rem",
  },

  // NEW: Progress styles
  progressContainer: {
    marginBottom: "15px",
  },
  progressInfo: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  questionCounter: {
    fontSize: "16px",
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
  },
  progressBar: {
    width: "100%",
    height: "8px",
    backgroundColor: "#e9ecef",
    borderRadius: "4px",
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#2ed573",
    borderRadius: "4px",
    transition: "width 0.3s ease",
  },

  // NEW: Grade display styles
  gradeDisplay: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginBottom: "25px",
  },
  gradeCircle: {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    border: "4px solid",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "10px",
  },
  gradeLetter: {
    fontSize: "2rem",
    fontWeight: "bold",
  },
  gradeMessage: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#666",
  },

  // Time Bar styles (same as before)
  timeBarContainer: {
    marginBottom: "20px",
  },
  timeBarBackground: {
    width: "100%",
    height: "12px",
    backgroundColor: "#e9ecef",
    borderRadius: "6px",
    overflow: "hidden",
    position: "relative",
    boxShadow: "inset 0 2px 4px rgba(0,0,0,0.1)",
  },
  timeBarFill: {
    height: "100%",
    borderRadius: "6px",
    position: "relative",
    boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
  },
  timeBarPausedOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "6px",
  },
  pausedText: {
    color: "white",
    fontSize: "10px",
    fontWeight: "bold",
    letterSpacing: "0.5px",
  },
  timeBarInfo: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "5px",
    fontSize: "14px",
  },
  timeRemaining: {
    fontWeight: "bold",
    color: "#333",
  },
  timeTotal: {
    color: "#666",
  },

  topRow: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "8px",
    fontWeight: 600,
    marginBottom: "15px",
    fontSize: "14px",
  },

  // Report styles (enhanced)
  reportOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0, 0, 0, 0.95)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 30,
    borderRadius: "16px",
  },
  reportCard: {
    background: "white",
    padding: "30px",
    borderRadius: "16px",
    maxWidth: "700px",
    width: "90%",
    maxHeight: "80vh",
    overflowY: "auto",
    boxShadow: "0 15px 40px rgba(0,0,0,0.5)",
  },
  reportTitle: {
    margin: "0 0 15px 0",
    color: "#ff4757",
    fontSize: "1.5rem",
    textAlign: "center",
  },
  reportSubtitle: {
    margin: "0 0 20px 0",
    color: "#666",
    fontSize: "16px",
    textAlign: "center",
  },
  nothingWrong: {
    margin: "20px 0",
    color: "#2ed573",
    fontSize: "18px",
    textAlign: "center",
    fontWeight: "600",
  },
  incorrectList: {
    marginBottom: "25px",
  },
  incorrectItem: {
    padding: "15px",
    marginBottom: "15px",
    border: "2px solid #ffebee",
    borderRadius: "12px",
    backgroundColor: "#fafafa",
  },
  questionNumber: {
    fontSize: "14px",
    fontWeight: "bold",
    color: "#ff4757",
    marginBottom: "8px",
  },
  pizzaDetails: {
    fontSize: "14px",
    color: "#666",
    marginBottom: "10px",
  },
  answerComparison: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "10px",
    marginBottom: "10px",
  },
  yourAnswer: {
    padding: "8px",
    backgroundColor: "#ffebee",
    borderRadius: "6px",
  },
  correctAnswer: {
    padding: "8px",
    backgroundColor: "#e8f5e8",
    borderRadius: "6px",
  },
  answerLabel: {
    fontSize: "12px",
    fontWeight: "600",
    display: "block",
    marginBottom: "4px",
  },
  wrongAnswer: {
    color: "#ff4757",
    fontWeight: "bold",
    fontSize: "16px",
  },
  rightAnswer: {
    color: "#2ed573",
    fontWeight: "bold",
    fontSize: "16px",
  },
  scoreDetails: {
    fontSize: "13px",
    color: "#666",
    marginBottom: "8px",
  },
  reasonWhy: {
    fontSize: "13px",
    color: "#555",
    fontStyle: "italic",
  },
  closeReportButton: {
    width: "100%",
    padding: "12px 24px",
    fontSize: "16px",
    background: "#6c757d",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
  },

  // Updated Game Over styles
  gameOverOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0, 0, 0, 0.9)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 20,
    borderRadius: "16px",
  },
  gameOverCard: {
    background: "white",
    padding: "40px",
    borderRadius: "16px",
    textAlign: "center",
    boxShadow: "0 12px 32px rgba(0,0,0,0.4)",
    maxWidth: "450px",
    width: "90%",
  },
  gameOverTitle: {
    margin: "0 0 25px 0",
    color: "#2ed573",
    fontSize: "2rem",
  },
  gameOverStats: {
    marginBottom: "25px",
  },
  statItem: {
    display: "flex",
    justifyContent: "space-between",
    margin: "8px 0",
    padding: "8px 12px",
    backgroundColor: "#f8f9fa",
    borderRadius: "6px",
  },
  statLabel: {
    fontWeight: "600",
    color: "#333",
  },
  statValue: {
    fontWeight: "bold",
    color: "#2ed573",
    fontSize: "18px",
  },
  gameOverButtons: {
    display: "flex",
    gap: "10px",
    justifyContent: "center",
  },
  restartButton: {
    padding: "12px 24px",
    fontSize: "18px",
    background: "#2ed573",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
  },
  reportButton: {
    padding: "12px 24px",
    fontSize: "18px",
    background: "#ff7f50",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
  },

  // Rest of the styles remain the same...
  gameArea: {
    display: "grid",
    gridTemplateColumns: "320px 1fr",
    gap: "20px",
    alignItems: "center",
  },
  pizzaContainer: {
    position: "relative",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  pauseButton: {
    position: "absolute",
    top: "10px",
    right: "10px",
    background: "rgba(255, 255, 255, 0.9)",
    border: "2px solid #ff7f50",
    borderRadius: "50%",
    width: "50px",
    height: "50px",
    fontSize: "20px",
    cursor: "pointer",
    boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
    transition: "all 0.2s ease",
  },
  pauseOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0, 0, 0, 0.8)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
    borderRadius: "16px",
  },
  pauseMessage: {
    background: "white",
    padding: "30px",
    borderRadius: "12px",
    textAlign: "center",
    boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
  },
  infoPanel: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  prompt: { 
    fontSize: "20px", 
    fontWeight: 700,
    color: "#333",
  },
  form: { 
    display: "flex", 
    flexDirection: "column",
    gap: "10px",
  },
  fractionInputContainer: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
  },
  fractionDisplay: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    position: "relative",
  },
  fractionInput: {
    width: "80px",
    padding: "10px 8px",
    fontSize: "24px",
    border: "2px solid #f4a460",
    borderRadius: "6px",
    outline: "none",
    textAlign: "center",
    fontFamily: "monospace",
    fontWeight: "bold",
  },
  fractionLine: {
    width: "100px",
    height: "3px",
    backgroundColor: "#333",
    margin: "4px 0",
    borderRadius: "2px",
  },
  button: {
    padding: "12px 18px",
    fontSize: "16px",
    background: "#ff7f50",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: 600,
    alignSelf: "flex-start",
  },
  status: { 
    minHeight: "24px", 
    fontWeight: 600,
    fontSize: "16px",
    color: "#333",
  },
  keyboardHints: {
    fontSize: "13px",
    color: "#666",
    fontStyle: "italic",
    marginTop: "5px",
  },
  pauseControls: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginTop: "8px",
  },
  pauseControlButton: {
    padding: "8px 16px",
    fontSize: "14px",
    background: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: 600,
  },
  pauseHint: {
    fontSize: "12px",
    color: "#666",
    fontStyle: "italic",
  },
  footer: {
    marginTop: "14px",
    fontSize: "14px",
    color: "#555",
    textAlign: "center",
    fontStyle: "italic",
  },
};

export default App;
