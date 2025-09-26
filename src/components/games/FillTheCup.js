// src/components/FillTheCup.js
import React, { useState, useEffect, useRef } from 'react';
import './FillTheCup.css';

// Game levels with challenging and diverse fractions
const gameLevels = [
  {
    level: 1,
    fractions: [
      [1, 3], [2, 3], [1, 5], [2, 5], [3, 5], [4, 5]
    ],
    name: "Easy - Thirds & Fifths",
    concept: "Learn basic fractions"
  },
  {
    level: 2,
    fractions: [
      [1, 6], [5, 6], [1, 8], [3, 8], [5, 8], [7, 8]
    ],
    name: "Medium - Sixths & Eighths",
    concept: "Smaller denominators"
  },
  {
    level: 3,
    fractions: [
      [2, 7], [3, 7], [4, 7], [5, 7], [6, 7], [1, 9], [2, 9], [4, 9], [5, 9], [7, 9], [8, 9]
    ],
    name: "Hard - Sevenths & Ninths",
    concept: "Uncommon fractions"
  },
  {
    level: 4,
    fractions: [
      [3, 11], [5, 11], [7, 11], [8, 11], [9, 11], [1, 12], [5, 12], [7, 12], [11, 12]
    ],
    name: "Expert - Elevenths & Twelfths",
    concept: "Complex fractions"
  },
  {
    level: 5,
    fractions: [
      [7, 16], [9, 16], [11, 16], [13, 16], [3, 14], [5, 14], [9, 14], [11, 14], [13, 14]
    ],
    name: "Master - Advanced Fractions",
    concept: "Very challenging fractions"
  }
];

export default function FillTheCup({ onGameComplete, gameIndex }) {
  const [currentLevel, setCurrentLevel] = useState(0);
  const [currentFraction, setCurrentFraction] = useState([1, 3]);
  const [waterLevel, setWaterLevel] = useState(0);
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [gameComplete, setGameComplete] = useState(false);
  const [isPouring, setIsPouring] = useState(false);
  const [showHelper, setShowHelper] = useState(false);
  const [completedChallenges, setCompletedChallenges] = useState(0);
  
  const cupRef = useRef(null);
  const pourIntervalRef = useRef(null);

  const level = gameLevels[currentLevel];
  const targetFraction = currentFraction[0] / currentFraction[1];
  const currentFill = waterLevel / 100;
  const tolerance = 0.03; // 3% tolerance

  // Start new challenge
  const startNewChallenge = () => {
    if (!level) {
      setGameComplete(true);
      return;
    }
    
    const randomFraction = level.fractions[Math.floor(Math.random() * level.fractions.length)];
    setCurrentFraction(randomFraction);
    setWaterLevel(0);
    setFeedback('');
    setShowSuccess(false);
  };

  // Initialize game
  useEffect(() => {
    startNewChallenge();
  }, [currentLevel]);

  // Calculate percentage
  const getPercentage = (numerator, denominator) => {
    return Math.round((numerator / denominator) * 100);
  };

  // Check if water level is correct
  const checkWaterLevel = () => {
    const difference = Math.abs(currentFill - targetFraction);
    setAttempts(prev => prev + 1);

    if (difference <= tolerance) {
      // Correct!
      const points = difference <= 0.01 ? 15 : difference <= 0.02 ? 10 : 5; // More nuanced scoring
      setScore(prev => prev + points);
      setFeedback(`🎉 Perfect! You filled exactly ${currentFraction[0]}/${currentFraction[1]}!`);
      setShowSuccess(true);
      setCompletedChallenges(prev => prev + 1);

      setTimeout(() => {
        if (completedChallenges >= 5) { // 6 challenges per level now
          if (currentLevel < gameLevels.length - 1) {
            setCurrentLevel(prev => prev + 1);
            setCompletedChallenges(0);
          } else {
            setGameComplete(true);
            if (onGameComplete) {
              onGameComplete(gameIndex, true, {
                score,
                attempts,
                accuracy: Math.round((score / attempts) * 10)
              });
            }
          }
        } else {
          startNewChallenge();
        }
      }, 2000);

    } else if (currentFill > targetFraction) {
      // Too much - with better feedback for complex fractions
      setScore(prev => Math.max(0, prev - 1)); // Less penalty
      const actualPercent = Math.round(currentFill * 100);
      const targetPercent = Math.round(targetFraction * 100);
      setFeedback(`💧 Too much! You filled ${actualPercent}% but need ${targetPercent}% (${currentFraction[0]}/${currentFraction[1]}).`);
    } else {
      // Too little - with better feedback
      const actualPercent = Math.round(currentFill * 100);
      const targetPercent = Math.round(targetFraction * 100);
      setFeedback(`📈 Too little! You filled ${actualPercent}% but need ${targetPercent}% (${currentFraction[0]}/${currentFraction[1]}).`);
    }
  };

  // Simplify fraction
  const simplifyFraction = (num, den) => {
    const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
    const divisor = gcd(num, den);
    return [num / divisor, den / divisor];
  };

  // Pouring controls
  const startPouring = () => {
    setIsPouring(true);
    pourIntervalRef.current = setInterval(() => {
      setWaterLevel(prev => Math.min(100, prev + 1));
    }, 50);
  };

  const stopPouring = () => {
    setIsPouring(false);
    if (pourIntervalRef.current) {
      clearInterval(pourIntervalRef.current);
    }
  };

  const fillIncrement = () => {
    const increment = 100 / currentFraction[1]; // One unit of the denominator
    setWaterLevel(prev => Math.min(100, prev + increment));
  };

  const emptyGlass = () => {
    setWaterLevel(0);
    setFeedback('');
  };

  // Cleanup
  useEffect(() => {
    return () => {
      if (pourIntervalRef.current) {
        clearInterval(pourIntervalRef.current);
      }
    };
  }, []);

  if (gameComplete) {
    return (
      <div className="fill-cup-container">
        <div className="completion-screen">
          <div className="completion-content">
            <h1 className="completion-title">🏆 Fraction Master! 🏆</h1>
            <p className="completion-subtitle">
              You've mastered filling complex fractions perfectly!
            </p>
            <div className="completion-stats">
              <div className="stat-card">
                <span className="stat-number">{score}</span>
                <span className="stat-label">Final Score</span>
              </div>
              <div className="stat-card">
                <span className="stat-number">{gameLevels.length}</span>
                <span className="stat-label">Levels Completed</span>
              </div>
              <div className="stat-card">
                <span className="stat-number">{Math.round((score / Math.max(attempts, 1)) * 10)}%</span>
                <span className="stat-label">Efficiency</span>
              </div>
            </div>
            <button 
              onClick={() => {
                setCurrentLevel(0);
                setScore(0);
                setAttempts(0);
                setCompletedChallenges(0);
                setGameComplete(false);
                startNewChallenge();
              }}
              className="play-again-btn"
            >
              🎮 Play Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fill-cup-container">
      {/* Header */}
      <div className="game-header">
        <h1 className="game-title">💧 Fill the Cup</h1>
        <p className="game-subtitle">Fill the glass to match the fraction!</p>
        
        <div className="stats-bar">
          <div className="stat">
            <span className="stat-label">Level</span>
            <span className="stat-value">{currentLevel + 1}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Score</span>
            <span className="stat-value">{score}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Progress</span>
            <span className="stat-value">{completedChallenges + 1}/6</span>
          </div>
        </div>
        
        <div className="level-info">
          <h2 className="level-title">{level?.name}</h2>
          <p className="level-concept">{level?.concept}</p>
        </div>
      </div>

      {/* Challenge */}
      <div className="challenge-section">
        <div className="challenge-card">
          <h2 className="challenge-title">Fill the glass with</h2>
          <div className="fraction-display">
            <div className="fraction-large">
              <span className="numerator">{currentFraction[0]}</span>
              <hr className="fraction-line" />
              <span className="denominator">{currentFraction[1]}</span>
            </div>
            <div className="fraction-percent">
              = {getPercentage(currentFraction[0], currentFraction[1])}%
            </div>
          </div>
        </div>
      </div>

      {/* Glass Container */}
      <div className="glass-section">
        <div className="glass-container" ref={cupRef}>
          {/* Glass with measurements */}
          <div className="glass">
            {/* Fraction lines */}
            {showHelper && (
              <div className="fraction-lines">
                {Array.from({ length: currentFraction[1] }, (_, i) => (
                  <div
                    key={i}
                    className="fraction-line-mark"
                    style={{ bottom: `${(i / currentFraction[1]) * 100}%` }}
                  >
                    <span className="fraction-label">
                      {i}/{currentFraction[1]}
                    </span>
                  </div>
                ))}
              </div>
            )}
            
            {/* Water */}
            <div 
              className={`water ${isPouring ? 'pouring' : ''}`}
              style={{ height: `${waterLevel}%` }}
            >
              <div className="water-surface"></div>
            </div>
            
            {/* Target line */}
            <div 
              className="target-line"
              style={{ bottom: `${targetFraction * 100}%` }}
            >
              <div className="target-label">
                Target: {currentFraction[0]}/{currentFraction[1]}
              </div>
            </div>
            
            {/* Current level indicator */}
            <div className="current-level">
              {Math.round(waterLevel)}%
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="controls-section">
        <div className="pouring-controls">
          <button
            className="pour-btn"
            onMouseDown={startPouring}
            onMouseUp={stopPouring}
            onMouseLeave={stopPouring}
            onTouchStart={startPouring}
            onTouchEnd={stopPouring}
          >
            💧 Pour Water (Hold)
          </button>
          
          <button
            className="increment-btn"
            onClick={fillIncrement}
          >
            ➕ Add 1/{currentFraction[1]}
          </button>
          
          <button
            className="empty-btn"
            onClick={emptyGlass}
          >
            🗑️ Empty
          </button>
        </div>
        
        <div className="action-controls">
          <button
            className="check-btn"
            onClick={checkWaterLevel}
            disabled={waterLevel === 0}
          >
            ✅ Check Answer
          </button>
          
          <button
            className="helper-btn"
            onClick={() => setShowHelper(!showHelper)}
          >
            {showHelper ? '👁️ Hide' : '👁️ Show'} Helper Lines
          </button>
        </div>
      </div>

      {/* Feedback */}
      {feedback && (
        <div className={`feedback ${showSuccess ? 'success' : 'error'}`}>
          {feedback}
        </div>
      )}

      {/* Success Animation */}
      {showSuccess && (
        <div className="success-particles">
          {Array.from({ length: 10 }, (_, i) => (
            <div key={i} className={`particle particle-${i}`}>💧</div>
          ))}
        </div>
      )}
    </div>
  );
}