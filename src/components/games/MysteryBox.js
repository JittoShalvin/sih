// src/components/MysteryBox.js
import React, { useState, useEffect } from "react";
import './MysteryBox.css';

// Utility: Check if two fractions are equivalent
function areFractionsEqual(f1, f2) {
  const [n1, d1] = f1.map(Number);
  const [n2, d2] = f2.map(Number);
  if (d1 === 0 || d2 === 0) return false; // avoid division by zero
  return n1 * d2 === n2 * d1;
}

// Utility: Helpful hints
function getHint(userFrac, targetFrac) {
  const [un, ud] = userFrac.map(Number);
  const [tn, td] = targetFrac.map(Number);

  if (ud === 0) return "❌ Denominator cannot be zero.";
  if (un / ud < tn / td) return "🔼 Try a larger fraction value.";
  if (un / ud > tn / td) return "🔽 Try a smaller fraction value.";
  return "Something's not right—double-check numerator/denominator.";
}

export default function MysteryBoxFractionGame({ onGameComplete, gameIndex }) {
  const boxes = [
    { id: 1, target: [2, 4], clue: "This box opens only if you give a fraction equal to 2/4.", emoji: "🎁" },
    { id: 2, target: [3, 6], clue: "This box unlocks for a fraction equal to 3/6.", emoji: "🎉" },
    { id: 3, target: [4, 8], clue: "Give a fraction equal to 4/8 to open this box.", emoji: "⭐" },
    { id: 4, target: [1, 2], clue: "Find the simplest form to unlock this special box!", emoji: "💎" },
  ];

  const [answers, setAnswers] = useState({});
  const [results, setResults] = useState({});
  const [unlockedBoxes, setUnlockedBoxes] = useState(new Set());
  const [attempts, setAttempts] = useState(0);
  const [score, setScore] = useState(0);

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
  }, []);

  const handleChange = (id, value) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  };

  const checkAnswer = (box) => {
    const input = answers[box.id];
    if (!input) {
      setResults((prev) => ({ ...prev, [box.id]: "❓ Please enter a fraction." }));
      return;
    }

    const parts = input.split("/").map((n) => parseInt(n.trim(), 10));
    if (parts.length !== 2 || parts.some(isNaN)) {
      setResults((prev) => ({ ...prev, [box.id]: "⚠️ Invalid input. Use format num/den." }));
      return;
    }

    setAttempts(prev => prev + 1);

    if (areFractionsEqual(parts, box.target)) {
      const newUnlocked = new Set(unlockedBoxes);
      newUnlocked.add(box.id);
      setUnlockedBoxes(newUnlocked);
      setResults((prev) => ({ ...prev, [box.id]: `🎉 Correct! The mystery box opens! ${box.emoji}` }));
      setScore(prev => prev + 25);

      // Check if all boxes are unlocked
      if (newUnlocked.size === boxes.length) {
        setTimeout(() => {
          if (onGameComplete) {
            onGameComplete(gameIndex, true, {
              totalBoxes: boxes.length,
              unlockedBoxes: newUnlocked.size,
              attempts,
              accuracy: Math.round((newUnlocked.size / attempts) * 100)
            });
          }
        }, 1000);
      }
    } else {
      const hint = getHint(parts, box.target);
      setResults((prev) => ({ ...prev, [box.id]: `❌ Incorrect. Hint: ${hint}` }));
    }
  };

  const resetGame = () => {
    setAnswers({});
    setResults({});
    setUnlockedBoxes(new Set());
    setAttempts(0);
    setScore(0);
  };

  const allBoxesUnlocked = unlockedBoxes.size === boxes.length;
  const accuracy = attempts > 0 ? Math.round((unlockedBoxes.size / attempts) * 100) : 0;

  return (
    <div className="mystery-box-container">
      {/* Header */}
      <div className="game-header">
        <h1 className="game-title">🧩 Mystery Box Fraction Game</h1>
        <p className="game-description">
          Solve the clues to unlock all the mystery boxes! Find equivalent fractions to open each treasure.
        </p>
        
        {/* Stats */}
        <div className="stats-row">
          <div className="stat">
            <span className="stat-label">Score</span>
            <span className="stat-value">{score}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Unlocked</span>
            <span className="stat-value">{unlockedBoxes.size}/{boxes.length}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Accuracy</span>
            <span className="stat-value">{accuracy}%</span>
          </div>
        </div>
      </div>

      {/* Game Board */}
      <div className="boxes-container">
        {boxes.map((box) => (
          <div
            key={box.id}
            className={`mystery-box ${unlockedBoxes.has(box.id) ? 'unlocked' : ''}`}
          >
            <div className="box-header">
              <h3 className="box-title">
                {unlockedBoxes.has(box.id) ? '🔓' : '🔒'} Box {box.id}
              </h3>
              <div className="box-emoji">{box.emoji}</div>
            </div>

            <p className="box-clue">{box.clue}</p>

            {!unlockedBoxes.has(box.id) && (
              <div className="input-section">
                <input
                  type="text"
                  className="fraction-input"
                  placeholder="Enter fraction (e.g., 1/2)"
                  value={answers[box.id] || ""}
                  onChange={(e) => handleChange(box.id, e.target.value)}
                />
                <button
                  onClick={() => checkAnswer(box)}
                  className="unlock-btn"
                  disabled={!answers[box.id]}
                >
                  Unlock 🔑
                </button>
              </div>
            )}

            {unlockedBoxes.has(box.id) && (
              <div className="unlocked-content">
                <div className="treasure">{box.emoji}</div>
                <p className="unlocked-text">Box Unlocked!</p>
              </div>
            )}

            <div className="result-message">
              {results[box.id] && (
                <p className={`message ${results[box.id].includes('🎉') ? 'success' : 'error'}`}>
                  {results[box.id]}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="controls">
        <button onClick={resetGame} className="reset-btn">
          🔄 Reset All Boxes
        </button>
      </div>

      {/* Completion Message */}
      {allBoxesUnlocked && (
        <div className="completion-banner">
          <h2 className="completion-title">🎊 All Mystery Boxes Unlocked! 🎊</h2>
          <p className="completion-text">
            Congratulations! You've mastered equivalent fractions and unlocked all the treasures!
          </p>
          <div className="completion-stats">
            <p>Final Score: <strong>{score} points</strong></p>
            <p>Accuracy: <strong>{accuracy}%</strong></p>
            <p>Total Attempts: <strong>{attempts}</strong></p>
          </div>
        </div>
      )}
    </div>
  );
}
