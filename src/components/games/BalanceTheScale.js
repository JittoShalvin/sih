// src/components/BalanceTheScale.js
import React, { useState, useEffect } from 'react';
import './BalanceTheScale.css';

// Utility functions (keep existing)
const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));

const simplifyFraction = (numerator, denominator) => {
  if (denominator === 0) return [0, 1];
  const divisor = gcd(Math.abs(numerator), Math.abs(denominator));
  return [numerator / divisor, denominator / divisor];
};

const addFractions = (fractions) => {
  if (fractions.length === 0) return [0, 1];
  
  let totalNumerator = 0;
  let commonDenominator = fractions.reduce((lcm, [_, d]) => {
    const currentLcm = (lcm * d) / gcd(lcm, d);
    return currentLcm;
  }, 1);
  
  fractions.forEach(([n, d]) => {
    totalNumerator += n * (commonDenominator / d);
  });
  
  return simplifyFraction(totalNumerator, commonDenominator);
};

const fractionsEqual = (f1, f2) => {
  const [n1, d1] = simplifyFraction(f1[0], f1[1]);
  const [n2, d2] = simplifyFraction(f2[0], f2[1]);
  return n1 === n2 && d1 === d2;
};

// Enhanced game levels with complex fractions (denominators ≤ 12)
const levels = [
  {
    id: 1,
    target: [2, 9],
    availableFractions: [[1, 9], [1, 9], [4, 18], [1, 3], [2, 18], [5, 9]],
    title: "Balance to 2/9",
    difficulty: "Easy",
    hint: "Try combining two 1/9 pieces, or find equivalent fractions!",
    minPieces: 2,
    maxPieces: 3
  },
  {
    id: 2,
    target: [3, 8],
    availableFractions: [[1, 8], [1, 4], [3, 24], [1, 12], [5, 8], [7, 8]],
    title: "Balance to 3/8", 
    difficulty: "Easy",
    hint: "Look for 1/8 + 1/4 = 1/8 + 2/8 = 3/8, or other combinations",
    minPieces: 2,
    maxPieces: 4
  },
  {
    id: 3,
    target: [5, 12],
    availableFractions: [[1, 4], [1, 6], [1, 12], [3, 12], [2, 12], [1, 3], [7, 12]],
    title: "Balance to 5/12",
    difficulty: "Medium",
    hint: "Try 1/4 + 1/6 = 3/12 + 2/12 = 5/12, or find other combinations!",
    minPieces: 2,
    maxPieces: 4
  },
  {
    id: 4,
    target: [7, 10],
    availableFractions: [[1, 2], [1, 5], [3, 10], [2, 5], [1, 10], [4, 10], [9, 10]],
    title: "Balance to 7/10",
    difficulty: "Medium", 
    hint: "Think: 1/2 + 1/5 = 5/10 + 2/10 = 7/10, or try different paths!",
    minPieces: 2,
    maxPieces: 5
  },
  {
    id: 5,
    target: [11, 12],
    availableFractions: [[2, 3], [1, 4], [1, 6], [5, 12], [1, 12], [3, 4], [7, 12]],
    title: "Balance to 11/12",
    difficulty: "Hard",
    hint: "Challenge: 2/3 + 1/4 = 8/12 + 3/12 = 11/12. Find the right combination!",
    minPieces: 2,
    maxPieces: 4
  }
];

export default function BalanceTheScale({ onGameComplete, gameIndex }) {
  const [currentLevel, setCurrentLevel] = useState(0);
  const [rightPanFractions, setRightPanFractions] = useState([]);
  const [draggedItem, setDraggedItem] = useState(null);
  const [isBalanced, setIsBalanced] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [levelAttempts, setLevelAttempts] = useState(0);
  const [levelComplete, setLevelComplete] = useState(false);

  // Check if game is complete
  const gameComplete = currentLevel >= levels.length;
  
  // Only access level if game is not complete
  const level = gameComplete ? null : levels[currentLevel];
  const targetNum = level ? level.target[0] : 0;
  const targetDen = level ? level.target[1] : 1;
  
  const rightTotal = rightPanFractions.length > 0 ? addFractions(rightPanFractions) : [0, 1];
  
  // Calculate balance (only if level exists)
  const leftWeight = level ? targetNum / targetDen : 0;
  const rightWeight = rightTotal[0] / rightTotal[1];
  const balanced = Math.abs(leftWeight - rightWeight) < 0.001;
  
  // Scale tilt calculation
  const getTiltAngle = () => {
    if (balanced || gameComplete) return 0;
    const difference = rightWeight - leftWeight;
    return Math.max(-20, Math.min(20, difference * 40));
  };

  // Get difficulty color
  const getDifficultyColor = () => {
    if (!level) return '#6b7280';
    switch (level.difficulty) {
      case 'Easy': return '#10b981';
      case 'Medium': return '#f59e0b';
      case 'Hard': return '#ef4444';
      default: return '#6b7280';
    }
  };

  // Check if current combination is valid
  const isValidCombination = () => {
    if (!level) return false;
    const pieceCount = rightPanFractions.length;
    return pieceCount >= level.minPieces && pieceCount <= level.maxPieces;
  };

  // Handle level completion properly
  useEffect(() => {
    if (!level || levelComplete) return;
    
    const newBalanced = fractionsEqual(level.target, rightTotal);
    setIsBalanced(newBalanced);
    
    // Only trigger completion if balanced AND valid piece count AND not already complete
    if (newBalanced && rightPanFractions.length >= level.minPieces && !levelComplete) {
      console.log(`Level ${currentLevel + 1} completed!`);
      
      setLevelComplete(true); // Prevent multiple triggers
      setShowSuccess(true);
      
      const levelBonus = level.difficulty === 'Hard' ? 200 : level.difficulty === 'Medium' ? 150 : 100;
      const attemptBonus = Math.max(0, 50 - (levelAttempts * 10));
      setScore(prev => prev + levelBonus + attemptBonus);
      
      // Move to next level after delay
      setTimeout(() => {
        if (currentLevel < levels.length - 1) {
          console.log(`Moving to level ${currentLevel + 2}`);
          nextLevel();
        } else {
          console.log('All levels complete!');
          // Final game completion
          if (onGameComplete) {
            onGameComplete(gameIndex, true, {
              totalLevels: levels.length,
              completedLevels: levels.length,
              score: score + levelBonus + attemptBonus,
              attempts: attempts + 1,
              accuracy: Math.round((levels.length / Math.max(attempts + 1, 1)) * 100)
            });
          }
        }
      }, 2500);
    }
  }, [rightTotal, level, rightPanFractions, levelComplete, currentLevel, score, attempts, levelAttempts, onGameComplete, gameIndex]);

  const nextLevel = () => {
    console.log(`NextLevel called: ${currentLevel} -> ${currentLevel + 1}`);
    setCurrentLevel(prev => prev + 1);
    setRightPanFractions([]);
    setShowSuccess(false);
    setShowHint(false);
    setAttempts(prev => prev + 1);
    setLevelAttempts(0);
    setLevelComplete(false); // Reset completion flag
    setIsBalanced(false);
  };

  const resetLevel = () => {
    setRightPanFractions([]);
    setShowSuccess(false);
    setShowHint(false);
    setLevelAttempts(prev => prev + 1);
    setLevelComplete(false);
    setIsBalanced(false);
  };

  const resetGame = () => {
    console.log('Resetting game');
    setCurrentLevel(0);
    setRightPanFractions([]);
    setShowSuccess(false);
    setShowHint(false);
    setScore(0);
    setAttempts(0);
    setLevelAttempts(0);
    setLevelComplete(false);
    setIsBalanced(false);
  };

  // Get feedback message (no decimals)
  const getFeedbackMessage = () => {
    if (!level || rightPanFractions.length === 0) return "Start by dragging fractions to the right pan";
    
    const pieceCount = rightPanFractions.length;
    const [rightN, rightD] = rightTotal;
    const [targetN, targetD] = level.target;
    
    if (fractionsEqual(rightTotal, level.target)) {
      if (pieceCount < level.minPieces) {
        return `🎯 Correct value! But try using more pieces for this challenge.`;
      } else {
        return "🎉 Perfect! The scale is balanced!";
      }
    } else {
      const rightValue = rightN / rightD;
      const targetValue = targetN / targetD;
      
      if (rightValue < targetValue) {
        return `📈 Too light! You have ${rightN}/${rightD}, need ${targetN}/${targetD}`;
      } else {
        return `📉 Too heavy! You have ${rightN}/${rightD}, need ${targetN}/${targetD}`;
      }
    }
  };

  // Simple fraction display (no decimals)
  const FractionDisplay = ({ numerator, denominator }) => {
    const [simpleN, simpleD] = simplifyFraction(numerator, denominator);
    const isAlreadySimple = numerator === simpleN && denominator === simpleD;
    
    return (
      <div className="fraction-display-simple">
        <div className="fraction-main">
          <span className="numerator">{numerator}</span>
          <hr className="fraction-line" />
          <span className="denominator">{denominator}</span>
        </div>
        {!isAlreadySimple && (
          <div className="fraction-simplified">
            = {simpleN}/{simpleD}
          </div>
        )}
      </div>
    );
  };

  // Drag and drop handlers
  const handleDragStart = (fraction, index) => {
    if (!isBalanced && !levelComplete) {
      setDraggedItem({ fraction, sourceIndex: index });
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDropOnRightPan = (e) => {
    e.preventDefault();
    if (draggedItem && !isBalanced && !levelComplete && level) {
      if (rightPanFractions.length < level.maxPieces) {
        setRightPanFractions(prev => [...prev, draggedItem.fraction]);
      }
      setDraggedItem(null);
    }
  };

  const removeFromRightPan = (index) => {
    if (!isBalanced && !levelComplete) {
      setRightPanFractions(prev => prev.filter((_, i) => i !== index));
    }
  };

  // COMPLETION SCREEN: Only show when ALL levels complete
  if (gameComplete) {
    return (
      <div className="balance-game-container">
        <div className="completion-screen">
          <div className="completion-content">
            <h1 className="completion-title">🏆 Fraction Master! 🏆</h1>
            <p className="completion-subtitle">
              You've conquered complex fractions and mastered the art of balance!
            </p>
            <div className="achievement-badges">
              <div className="badge easy">🥉 Simple Fractions</div>
              <div className="badge medium">🥈 Complex Fractions</div>  
              <div className="badge hard">🥇 Master Calculator</div>
            </div>
            <div className="final-stats">
              <div className="stat-card">
                <span className="stat-number">{score}</span>
                <span className="stat-label">Final Score</span>
              </div>
              <div className="stat-card">
                <span className="stat-number">{levels.length}</span>
                <span className="stat-label">Levels Completed</span>
              </div>
              <div className="stat-card">
                <span className="stat-number">{Math.round((levels.length / Math.max(attempts, 1)) * 100)}%</span>
                <span className="stat-label">Success Rate</span>
              </div>
            </div>
            <button onClick={resetGame} className="play-again-btn">
              🔄 Master Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  // LOADING: Show if level doesn't exist but game not complete
  if (!level) {
    return <div className="loading">Loading next challenge...</div>;
  }

  return (
    <div className="balance-game-container">
      {/* Header */}
      <div className="game-header">
        <h1 className="game-title">⚖️ Balance the Scale</h1>
        <p className="game-subtitle">Master complex fraction addition by balancing the scale!</p>
        
        <div className="stats-bar">
          <div className="stat">
            <span className="stat-label">Level</span>
            <span className="stat-value">{currentLevel + 1}/{levels.length}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Score</span>
            <span className="stat-value">{score}</span>
          </div>
          <div className="level-info">
            <div className="level-title">{level.title}</div>
            <div 
              className="difficulty-badge"
              style={{ backgroundColor: getDifficultyColor() }}
            >
              {level.difficulty}
            </div>
          </div>
        </div>
      </div>

      {/* Scale */}
      <div className="scale-section">
        <div className="scale-container">
          <div className="scale-base">
            <div className="scale-pillar"></div>
            <div 
              className="scale-beam"
              style={{ rotate: `${getTiltAngle()}deg` }}
            >
              {/* Left Pan */}
              <div className="scale-pan left-pan">
                <div className="pan-content">
                  <div className="target-fraction">
                    <FractionDisplay 
                      numerator={targetNum} 
                      denominator={targetDen}
                    />
                    <div className="pan-label">Target</div>
                  </div>
                </div>
              </div>

              {/* Right Pan */}
              <div 
                className="scale-pan right-pan"
                onDragOver={handleDragOver}
                onDrop={handleDropOnRightPan}
              >
                <div className="pan-content">
                  {rightPanFractions.length === 0 ? (
                    <div className="drop-zone">
                      <div className="drop-hint">Drop fractions here</div>
                    </div>
                  ) : (
                    <div className="fractions-sum">
                      <div className="fraction-equation">
                        {rightPanFractions.map((fraction, index) => (
                          <span key={index} className="equation-part">
                            <span 
                              className="fraction-tile small clickable"
                              onClick={() => removeFromRightPan(index)}
                              title="Click to remove"
                            >
                              {fraction[0]}/{fraction[1]}
                            </span>
                            {index < rightPanFractions.length - 1 && <span className="operator"> + </span>}
                          </span>
                        ))}
                      </div>
                      <div className="equals-line">= </div>
                      <div className="total-fraction-simple">
                        <FractionDisplay 
                          numerator={rightTotal[0]} 
                          denominator={rightTotal[1]}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Balance Status */}
          <div className="balance-status">
            {balanced && isValidCombination() && !levelComplete ? (
              <div className="status balanced">✅ Perfectly Balanced!</div>
            ) : (
              <div className="status unbalanced">{getFeedbackMessage()}</div>
            )}
          </div>
        </div>
      </div>

      {/* Success Animation */}
      {showSuccess && (
        <div className="success-overlay">
          <div className="success-content">
            <div className="success-icon">🎉</div>
            <h2 className="success-title">Perfect Balance!</h2>
            <p className="success-message">
              Level {currentLevel + 1} Complete!
            </p>
            <div className="success-details">
              <p>✨ {level.difficulty} level mastered!</p>
              <p>🎯 Used {rightPanFractions.length} fractions perfectly</p>
              <p>🧮 Target achieved: {targetNum}/{targetDen}</p>
              {currentLevel < levels.length - 1 ? (
                <p>🚀 Moving to Level {currentLevel + 2}...</p>
              ) : (
                <p>🏆 All levels completed!</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Fraction Bank */}
      <div className="fraction-bank">
        <div className="bank-header">
          <h3 className="bank-title">Available Fractions</h3>
          <button 
            className="hint-btn"
            onClick={() => setShowHint(!showHint)}
          >
            💡 {showHint ? 'Hide' : 'Show'} Hint
          </button>
        </div>
        
        {showHint && (
          <div className="hint-box">
            <p className="hint-text">{level.hint}</p>
          </div>
        )}
        
        <div className="fraction-tiles">
          {level.availableFractions.map((fraction, index) => {
            const [simpleN, simpleD] = simplifyFraction(fraction[0], fraction[1]);
            const isAlreadySimple = fraction[0] === simpleN && fraction[1] === simpleD;
            
            return (
              <div
                key={index}
                className="fraction-tile draggable"
                draggable={!isBalanced && !levelComplete}
                onDragStart={() => handleDragStart(fraction, index)}
                title={!isAlreadySimple ? `Simplifies to ${simpleN}/${simpleD}` : `${fraction[0]}/${fraction[1]}`}
              >
                <span className="numerator">{fraction[0]}</span>
                <hr className="fraction-line" />
                <span className="denominator">{fraction[1]}</span>
                {!isAlreadySimple && (
                  <div className="simplified-form">
                    = {simpleN}/{simpleD}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Controls */}
      <div className="controls">
        <button onClick={resetLevel} className="control-btn reset-btn">
          🔄 Reset Level
        </button>
        <button onClick={resetGame} className="control-btn restart-btn">
          🏠 Start Over
        </button>
      </div>
    </div>
  );
}