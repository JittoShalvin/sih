// src/components/FractionPuzzleGame.js
import React, { useState, useEffect } from "react";
import './FractionPuzzleGame.css';

// Mathematical utility functions (keep all existing functions)
function gcd(a, b) {
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
}

function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}

function simplifyFraction(n, d) {
  if (d === 0) return null;
  const divisor = gcd(Math.abs(n), Math.abs(d));
  n = n / divisor;
  d = d / divisor;
  if (d < 0) {
    d = -d;
    n = -n;
  }
  return [n, d];
}

function fractionsEqual(n1, d1, n2, d2) {
  const [sn1, sd1] = simplifyFraction(n1, d1);
  const [sn2, sd2] = simplifyFraction(n2, d2);
  return sn1 === sn2 && sd1 === sd2;
}

function addFractions(n1, d1, n2, d2) {
  const commonDenom = lcm(d1, d2);
  const numerator = (n1 * commonDenom / d1) + (n2 * commonDenom / d2);
  return simplifyFraction(numerator, commonDenom);
}

function subtractFractions(n1, d1, n2, d2) {
  const commonDenom = lcm(d1, d2);
  const numerator = (n1 * commonDenom / d1) - (n2 * commonDenom / d2);
  return simplifyFraction(numerator, commonDenom);
}

function compareFractions(n1, d1, n2, d2) {
  const commonDenom = lcm(d1, d2);
  const num1 = n1 * commonDenom / d1;
  const num2 = n2 * commonDenom / d2;
  return num1 - num2;
}

// Fisher-Yates shuffle algorithm for better randomization
function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Enhanced levels with pairs that will be scattered
const LEVELS = [
  {
    id: 1,
    name: "Find Equivalent Fractions",
    pieces: [
      { id: 1, n: 1, d: 2 },
      { id: 2, n: 2, d: 4 },
      { id: 3, n: 3, d: 6 },
      { id: 4, n: 1, d: 3 },
      { id: 5, n: 2, d: 6 },
      { id: 6, n: 4, d: 8 },
    ],
    matchRule: (f1, f2) => {
      return fractionsEqual(f1.n, f1.d, f2.n, f2.d);
    },
    description: "Match fractions that represent the same value when simplified.",
    hint: "Look for fractions that can be reduced to the same form!",
    difficulty: "Beginner"
  },
  {
    id: 2,
    name: "Complete the Whole",
    pieces: [
      { id: 1, n: 1, d: 4 },
      { id: 2, n: 3, d: 4 },
      { id: 3, n: 2, d: 5 },
      { id: 4, n: 3, d: 5 },
      { id: 5, n: 1, d: 6 },
      { id: 6, n: 5, d: 6 },
      { id: 7, n: 2, d: 8 },
      { id: 8, n: 6, d: 8 },
    ],
    matchRule: (f1, f2) => {
      const [sn, sd] = addFractions(f1.n, f1.d, f2.n, f2.d);
      return sd === 1 && sn === 1;
    },
    description: "Find pairs of fractions that add up to exactly 1 whole.",
    hint: "Think: what fraction plus this one equals 1?",
    difficulty: "Intermediate"
  },
  {
    id: 3,
    name: "Subtraction Challenge",
    pieces: [
      { id: 1, n: 3, d: 4 },
      { id: 2, n: 1, d: 4 },
      { id: 3, n: 2, d: 3 },
      { id: 4, n: 1, d: 6 },
      { id: 5, n: 5, d: 8 },
      { id: 6, n: 1, d: 8 },
      { id: 7, n: 7, d: 10 },
      { id: 8, n: 1, d: 5 },
    ],
    matchRule: (f1, f2) => {
      const [diff1, denom1] = subtractFractions(f1.n, f1.d, f2.n, f2.d);
      const [diff2, denom2] = subtractFractions(f2.n, f2.d, f1.n, f1.d);
      return (
        fractionsEqual(diff1, denom1, 1, 2) ||
        fractionsEqual(diff2, denom2, 1, 2)
      );
    },
    description: "Match pairs where the difference equals 1/2.",
    hint: "Find fractions where one minus the other gives you exactly 1/2!",
    difficulty: "Intermediate"
  },
  {
    id: 4,
    name: "Size Comparison Battle",
    pieces: [
      { id: 1, n: 3, d: 4 },
      { id: 2, n: 1, d: 2 },
      { id: 3, n: 2, d: 3 },
      { id: 4, n: 5, d: 12 },
      { id: 5, n: 7, d: 8 },
      { id: 6, n: 5, d: 8 },
      { id: 7, n: 3, d: 5 },
      { id: 8, n: 7, d: 20 },
    ],
    matchRule: (f1, f2) => {
      const comparison = compareFractions(f1.n, f1.d, f2.n, f2.d);
      if (comparison > 0) {
        const [diff, denom] = subtractFractions(f1.n, f1.d, f2.n, f2.d);
        return fractionsEqual(diff, denom, 1, 4);
      } else if (comparison < 0) {
        const [diff, denom] = subtractFractions(f2.n, f2.d, f1.n, f1.d);
        return fractionsEqual(diff, denom, 1, 4);
      }
      return false;
    },
    description: "Match fractions where one is exactly 1/4 larger than the other.",
    hint: "Compare sizes and look for a difference of exactly 1/4!",
    difficulty: "Advanced"
  },
  {
    id: 5,
    name: "Half and Half Challenge",
    pieces: [
      { id: 1, n: 1, d: 8 },
      { id: 2, n: 3, d: 8 },
      { id: 3, n: 2, d: 10 },
      { id: 4, n: 3, d: 10 },
      { id: 5, n: 1, d: 12 },
      { id: 6, n: 5, d: 12 },
    ],
    matchRule: (f1, f2) => {
      const [sn, sd] = addFractions(f1.n, f1.d, f2.n, f2.d);
      return fractionsEqual(sn, sd, 1, 2);
    },
    description: "Match pairs that add up to exactly 1/2.",
    hint: "Find fractions that together make half a whole!",
    difficulty: "Intermediate"
  },
  {
    id: 6,
    name: "Greater Than Challenge",
    pieces: [
      { id: 1, n: 3, d: 8 },
      { id: 2, n: 3, d: 4 },
      { id: 3, n: 2, d: 9 },
      { id: 4, n: 4, d: 9 },
      { id: 5, n: 1, d: 5 },
      { id: 6, n: 2, d: 5 },
    ],
    matchRule: (f1, f2) => {
      const comparison = compareFractions(f1.n, f1.d, f2.n, f2.d);
      if (comparison > 0) {
        return fractionsEqual(f1.n, f1.d, f2.n * 2, f2.d);
      } else if (comparison < 0) {
        return fractionsEqual(f2.n, f2.d, f1.n * 2, f1.d);
      }
      return false;
    },
    description: "Match fractions where one is exactly double the other.",
    hint: "Look for fractions where one is twice as big using size comparison!",
    difficulty: "Advanced"
  },
  {
    id: 7,
    name: "Master's Challenge",
    pieces: [
      { id: 1, n: 1, d: 3 },
      { id: 2, n: 2, d: 6 },
      { id: 3, n: 2, d: 7 },
      { id: 4, n: 4, d: 14 },
      { id: 5, n: 3, d: 10 },
      { id: 6, n: 9, d: 30 },
      { id: 7, n: 5, d: 12 },
      { id: 8, n: 25, d: 60 },
    ],
    matchRule: (f1, f2) => {
      return fractionsEqual(f1.n, f1.d, f2.n, f2.d);
    },
    description: "Find equivalent fractions with complex numbers - the ultimate test!",
    hint: "Simplify carefully and look for hidden patterns!",
    difficulty: "Master"
  }
];

// Enhanced Fraction Component
function Fraction({ n, d, isSelected, onClick, disabled, isMatched, animateMatch }) {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className={`fraction-piece ${isSelected ? 'selected' : ''} ${
        disabled ? 'disabled' : ''
      } ${isMatched ? 'matched' : ''} ${animateMatch ? 'animate-match' : ''}`}
      aria-label={`Fraction ${n} over ${d}`}
      type="button"
    >
      <div className="fraction-content">
        <div className="numerator">{n}</div>
        <hr className="fraction-line" />
        <div className="denominator">{d}</div>
      </div>
    </button>
  );
}

// Main Component
export default function FractionPuzzleGame({ onGameComplete, gameIndex }) {
  const [levelIndex, setLevelIndex] = useState(0);
  const [pieces, setPieces] = useState(() => shuffleArray(LEVELS[0].pieces));
  const [selected, setSelected] = useState([]);
  const [matchedIds, setMatchedIds] = useState(new Set());
  const [message, setMessage] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [matchedPairs, setMatchedPairs] = useState([]);
  const [animatingMatch, setAnimatingMatch] = useState(false);
  
  const level = LEVELS[levelIndex];

  useEffect(() => {
    // Shuffle pieces when level changes for random positioning
    const shuffledPieces = shuffleArray(level.pieces);
    setPieces(shuffledPieces);
    setSelected([]);
    setMatchedIds(new Set());
    setMessage("");
    setShowHint(false);
    setAttempts(0);
    setMatchedPairs([]);
    
    // Scroll to top when level changes
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
  }, [levelIndex]);

  // Enhanced shuffle function that ensures good distribution
  const shufflePieces = () => {
    let shuffled;
    let attempts = 0;
    const maxAttempts = 10;
    
    do {
      shuffled = shuffleArray(pieces);
      attempts++;
    } while (attempts < maxAttempts && !isGoodDistribution(shuffled));
    
    setPieces(shuffled);
  };

  // Check if pairs are well distributed (not adjacent)
  const isGoodDistribution = (shuffledPieces) => {
    // Find all matching pairs
    const pairs = [];
    for (let i = 0; i < shuffledPieces.length; i++) {
      for (let j = i + 1; j < shuffledPieces.length; j++) {
        if (level.matchRule(shuffledPieces[i], shuffledPieces[j])) {
          pairs.push([i, j]);
        }
      }
    }
    
    // Check if any pair is adjacent (differ by 1 position)
    for (const [pos1, pos2] of pairs) {
      if (Math.abs(pos1 - pos2) === 1) {
        return false; // Adjacent pairs found, not good distribution
      }
    }
    
    return true; // Good distribution
  };

  function selectPiece(id) {
    if (matchedIds.has(id) || animatingMatch) return;
    
    if (selected.length === 2) {
      setSelected([id]);
    } else if (selected.length === 1 && selected[0] === id) {
      setSelected([]);
    } else {
      setSelected([...selected, id]);
    }
    setMessage("");
  }

  function checkMatch() {
    if (selected.length !== 2) {
      setMessage("Select two fractions to check.");
      return;
    }

    const f1 = pieces.find((p) => p.id === selected[0]);
    const f2 = pieces.find((p) => p.id === selected[1]);
    
    if (!f1 || !f2) {
      setMessage("Invalid selection.");
      return;
    }

    setAttempts(prev => prev + 1);
    setAnimatingMatch(true);

    setTimeout(() => {
      if (level.matchRule(f1, f2)) {
        const newMatched = new Set(matchedIds);
        newMatched.add(f1.id);
        newMatched.add(f2.id);
        setMatchedIds(newMatched);
        setMatchedPairs(prev => [...prev, [f1, f2]]);
        setSelected([]);
        setMessage("🎉 Perfect match!");
        setScore(prev => prev + (level.id * 10));

        // Check if level is complete
        if (newMatched.size === pieces.length) {
          setTimeout(() => {
            if (onGameComplete) {
              onGameComplete(gameIndex, true, {
                level: level.id,
                levelName: level.name,
                score: score + (level.id * 10),
                attempts,
                accuracy: Math.round(((newMatched.size / 2) / attempts) * 100)
              });
            }
          }, 1000);
        }
      } else {
        setMessage(getHelpfulErrorMessage(f1, f2));
        setSelected([]);
      }
      setAnimatingMatch(false);
    }, 500);
  }

  function getHelpfulErrorMessage(f1, f2) {
    const [sn1, sd1] = simplifyFraction(f1.n, f1.d);
    const [sn2, sd2] = simplifyFraction(f2.n, f2.d);
    
    if (level.id === 1 || level.id === 7) {
      return `${f1.n}/${f1.d} = ${sn1}/${sd1} and ${f2.n}/${f2.d} = ${sn2}/${sd2}. Not equivalent!`;
    } else if (level.id === 2 || level.id === 5) {
      const [sumN, sumD] = addFractions(f1.n, f1.d, f2.n, f2.d);
      return `${f1.n}/${f1.d} + ${f2.n}/${f2.d} = ${sumN}/${sumD}. Try again!`;
    } else if (level.id === 3) {
      const [diff1, denom1] = subtractFractions(f1.n, f1.d, f2.n, f2.d);
      const [diff2, denom2] = subtractFractions(f2.n, f2.d, f1.n, f1.d);
      const absDiff1 = Math.abs(diff1);
      const absDiff2 = Math.abs(diff2);
      return `Differences: ${absDiff1}/${denom1} and ${absDiff2}/${denom2}. Need exactly 1/2!`;
    } else if (level.id === 4) {
      const comparison = compareFractions(f1.n, f1.d, f2.n, f2.d);
      if (comparison > 0) {
        const [diff, denom] = subtractFractions(f1.n, f1.d, f2.n, f2.d);
        return `${f1.n}/${f1.d} - ${f2.n}/${f2.d} = ${diff}/${denom}. Need exactly 1/4!`;
      } else {
        const [diff, denom] = subtractFractions(f2.n, f2.d, f1.n, f1.d);
        return `${f2.n}/${f2.d} - ${f1.n}/${f1.d} = ${diff}/${denom}. Need exactly 1/4!`;
      }
    } else if (level.id === 6) {
      const comparison = compareFractions(f1.n, f1.d, f2.n, f2.d);
      if (comparison === 0) {
        return "These fractions are equal, not double!";
      } else {
        return "One fraction must be exactly double the other!";
      }
    } else {
      return "Not a match! Look more carefully at the relationship.";
    }
  }

  function nextLevel() {
    if (levelIndex + 1 < LEVELS.length) {
      setLevelIndex(levelIndex + 1);
    } else {
      setMessage("🏆 Congratulations! You're a Fraction Master!");
    }
  }

  function resetLevel() {
    const shuffledPieces = shuffleArray(level.pieces);
    setPieces(shuffledPieces);
    setSelected([]);
    setMatchedIds(new Set());
    setMessage("");
    setAttempts(0);
    setMatchedPairs([]);
  }

  const allMatched = matchedIds.size === pieces.length;
  const accuracy = attempts > 0 ? Math.round(((matchedIds.size / 2) / attempts) * 100) : 0;

  return (
    <div className="puzzle-game-container">
      {/* Header */}
      <div className="game-header">
        <h1 className="game-title">🧩 Fraction Puzzle Master</h1>
        <div className="level-info">
          <h2 className="level-title">Level {level.id}: {level.name}</h2>
          <span className={`difficulty-badge ${level.difficulty.toLowerCase()}`}>
            {level.difficulty}
          </span>
        </div>
        <p className="level-description">{level.description}</p>
        
        {/* Stats */}
        <div className="stats-row">
          <div className="stat">
            <span className="stat-label">Score</span>
            <span className="stat-value">{score}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Attempts</span>
            <span className="stat-value">{attempts}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Accuracy</span>
            <span className="stat-value">{accuracy}%</span>
          </div>
        </div>
      </div>

      {/* Game Board */}
      <div className="game-board">
        <div className="pieces-container">
          {pieces.map(({ id, n, d }) => (
            <Fraction
              key={id}
              n={n}
              d={d}
              isSelected={selected.includes(id)}
              disabled={matchedIds.has(id)}
              isMatched={matchedIds.has(id)}
              animateMatch={animatingMatch && selected.includes(id)}
              onClick={() => selectPiece(id)}
            />
          ))}
        </div>

        {/* Controls */}
        <div className="controls">
          <button
            onClick={checkMatch}
            disabled={selected.length !== 2 || animatingMatch}
            className={`check-btn ${selected.length === 2 && !animatingMatch ? 'active' : ''}`}
          >
            {animatingMatch ? '⏳ Checking...' : '🔍 Check Match'}
          </button>
          
          <div className="secondary-controls">
            <button onClick={() => setShowHint(!showHint)} className="hint-btn">
              💡 {showHint ? 'Hide' : 'Show'} Hint
            </button>
            <button onClick={shufflePieces} className="shuffle-btn">
              🔀 Shuffle
            </button>
            <button onClick={resetLevel} className="reset-btn">
              🔄 Reset Level
            </button>
          </div>
        </div>

        {/* Hint */}
        {showHint && (
          <div className="hint-container">
            <p className="hint-text">💡 {level.hint}</p>
          </div>
        )}

        {/* Message */}
        <div className="message-container">
          {message && (
            <div className={`message ${message.includes('🎉') || message.includes('🏆') ? 'success' : 'error'}`}>
              {message}
            </div>
          )}
        </div>

        {/* Progress */}
        <div className="progress-container">
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${(matchedIds.size / pieces.length) * 100}%` }}
            />
          </div>
          <p className="progress-text">
            {matchedIds.size / 2} of {pieces.length / 2} pairs matched
          </p>
        </div>
      </div>

      {/* Level Complete */}
      {allMatched && (
        <div className="level-complete">
          <div className="complete-content">
            <h3 className="complete-title">🎊 Level Complete!</h3>
            <div className="complete-stats">
              <p>Score: <strong>{score}</strong></p>
              <p>Accuracy: <strong>{accuracy}%</strong></p>
              <p>Pairs Found: <strong>{matchedPairs.length}</strong></p>
            </div>
            <div className="complete-actions">
              {levelIndex + 1 < LEVELS.length ? (
                <button onClick={nextLevel} className="next-level-btn">
                  ⚡ Next Level
                </button>
              ) : (
                <div className="game-complete">
                  <p className="master-message">🏆 You are now a Fraction Master!</p>
                  <button onClick={() => setLevelIndex(0)} className="restart-btn">
                    🔄 Play Again
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}