// src/pages/Games.js
import React, { useState } from 'react';
import ColorThePie from '../components/games/ColorThePie';
import FractionPuzzleGame from '../components/games/FractionPuzzleGame';
import MysteryBoxFractionGame from '../components/games/MysteryBox';
import BalanceTheScale from '../components/games/BalanceTheScale';
import FillTheCup from '../components/games/FillTheCup';
import pizza from '../components/games/Pizzza';

import EnhancedNavbar from '../components/Layout/EnhancedNavbar';
import './Games.css';

const Games = () => {
  const [selectedGame, setSelectedGame] = useState(null);
  const [completedGames, setCompletedGames] = useState([]);

  // Game data with cover images and descriptions
  const availableGames = [
    {
      id: 1,
      name: "Color the Pie",
      description: "Learn fractions by coloring pie slices! Perfect for visual learners.",
      coverImage: "🥧",
      difficulty: "Beginner",
      category: "Visual Fractions",
      component: ColorThePie,
      isAvailable: true
    },
    {
      id: 2,
      name: "Fraction Pizza",
      description: "Share pizza slices to understand fractions in a delicious way!",
      coverImage: "🍕",
      difficulty: "Beginner",
      category: "Visual Fractions",
      component: pizza,
      isAvailable: true
    },
    {
      id: 3,
      name: "Fill The Cup",
      description: "Master fractions by filling glasses to the exact level! Interactive pouring game with visual feedback.",
      coverImage: "💧",
      difficulty: "Intermediate",
      category: "Visual Fractions",
      component: FillTheCup,
      isAvailable: true
    },
    {
      id: 4,
      name: "Mystery Box Challenge",
      description: "Unlock mystery boxes by finding equivalent fractions. A treasure hunt with math!",
      coverImage: "🧩",
      difficulty: "Intermediate",
      category: "Equivalence",
      component: MysteryBoxFractionGame,
      isAvailable: true
    },
    {
      id: 5,
      name: "Balance the Scale", // NEW GAME!
      description: "Master fraction addition by balancing the scale! Drag and drop fractions to create perfect balance.",
      coverImage: "⚖️", // Scale emoji
      difficulty: "Advanced",
      category: "Operations", // Addition focused
      component: BalanceTheScale,
      isAvailable: true
    },
    {
      id: 6,
      name: "Fraction Puzzle Master",
      description: "Match fractions through equivalency, addition, and pattern recognition challenges!",
      coverImage: "🔍",
      difficulty: "Advanced",
      category: "Logic & Patterns",
      component: FractionPuzzleGame,
      isAvailable: true
    }
  ];

  // Rest of Games.js component remains the same...
  const handleGameComplete = (gameIndex, isCorrect, gameData) => {
    setCompletedGames(prev => [
      ...prev,
      {
        gameIndex,
        isCorrect,
        gameData,
        timestamp: new Date().toISOString()
      }
    ]);
  };

  const handleGameClick = (game) => {
    if (game.isAvailable) {
      setSelectedGame(game);
      setTimeout(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
      }, 100);
    }
  };

  const handleBackToGames = () => {
    setSelectedGame(null);
    setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    }, 100);
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return '#10b981';
      case 'Intermediate': return '#f59e0b';
      case 'Advanced': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Visual Fractions': return '👁️';
      case 'Comparison': return '⚖️';
      case 'Number Line': return '📏';
      case 'Equivalence': return '🔄';
      case 'Logic & Patterns': return '🧩';
      case 'Operations': return '➕'; // New category
      default: return '🎯';
    }
  };

  // Game rendering logic
  if (selectedGame && selectedGame.component) {
    const GameComponent = selectedGame.component;
    return (
      <div className="game-play-container">
        <div className="game-header-bar">
          <button onClick={handleBackToGames} className="back-button">
            ← Back to Games
          </button>
          <h2 className="current-game-title">{selectedGame.name}</h2>
          <div className="game-info">
            <span className="difficulty-badge" style={{backgroundColor: getDifficultyColor(selectedGame.difficulty)}}>
              {selectedGame.difficulty}
            </span>
          </div>
        </div>
        
        <div className="game-content-wrapper">
          <GameComponent 
            onGameComplete={handleGameComplete}
            gameIndex={selectedGame.id}
          />
        </div>
      </div>
    );
  }

  // Rest of the component with games grid, hero section, etc. remains the same...
  return (
    <div className="games-page">
      <EnhancedNavbar /> {/* Add this line for enhanced navigation */}
      <div className="hero-section">
        <h1 className="hero-title">
          🎓 <span className="gradient-text">Fraction Adventure Zone</span> 🚀
        </h1>
        <p className="hero-subtitle">
          Master fractions through fun, interactive games! Choose your adventure and start learning today.
        </p>
        <div className="stats-row">
          <div className="stat-item">
            <span className="stat-number">{availableGames.filter(g => g.isAvailable).length}</span>
            <span className="stat-label">Available Games</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{completedGames.length}</span>
            <span className="stat-label">Games Completed</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{completedGames.filter(g => g.isCorrect).length}</span>
            <span className="stat-label">Perfect Scores</span>
          </div>
        </div>
      </div>

      <div className="games-section">
        <h2 className="section-title">🎮 Choose Your Game</h2>
        
        <div className="games-grid">
          {availableGames.map((game) => (
            <div
              key={game.id}
              className={`game-tile ${!game.isAvailable ? 'game-disabled' : ''} ${
                completedGames.some(cg => cg.gameIndex === game.id) ? 'game-completed' : ''
              }`}
              onClick={() => handleGameClick(game)}
            >
              {!game.isAvailable && (
                <div className="status-badge coming-soon">Coming Soon</div>
              )}
              {completedGames.some(cg => cg.gameIndex === game.id) && (
                <div className="status-badge completed">✓ Completed</div>
              )}

              <div className="game-cover">
                <div className="cover-emoji">{game.coverImage}</div>
                <div className="cover-overlay">
                  <span className="play-icon">
                    {game.isAvailable ? '▶️ Play' : '🔒 Locked'}
                  </span>
                </div>
              </div>

              <div className="game-info-section">
                <div className="game-header">
                  <h3 className="game-title">{game.name}</h3>
                  <div className="game-badges">
                    <span className="category-badge">
                      {getCategoryIcon(game.category)} {game.category}
                    </span>
                  </div>
                </div>
                
                <p className="game-description">{game.description}</p>
                
                <div className="game-footer">
                  <div 
                    className="difficulty-indicator"
                    style={{color: getDifficultyColor(game.difficulty)}}
                  >
                    <span className="difficulty-dots">
                      {'●'.repeat(game.difficulty === 'Beginner' ? 1 : game.difficulty === 'Intermediate' ? 2 : 3)}
                      {'○'.repeat(3 - (game.difficulty === 'Beginner' ? 1 : game.difficulty === 'Intermediate' ? 2 : 3))}
                    </span>
                    <span className="difficulty-text">{game.difficulty}</span>
                  </div>
                  
                  <button 
                    className={`play-button ${!game.isAvailable ? 'disabled' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleGameClick(game);
                    }}
                  >
                    {game.isAvailable ? '🎯 Play Now' : '⏳ Soon'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {completedGames.length > 0 && (
        <div className="progress-section">
          <h2 className="section-title">🏆 Your Achievement Dashboard</h2>
          <div className="progress-cards">
            <div className="progress-card">
              <div className="progress-icon">🎯</div>
              <div className="progress-info">
                <h4>Accuracy Rate</h4>
                <p className="progress-value">
                  {Math.round((completedGames.filter(g => g.isCorrect).length / completedGames.length) * 100)}%
                </p>
              </div>
            </div>
            
            <div className="progress-card">
              <div className="progress-icon">⭐</div>
              <div className="progress-info">
                <h4>Games Mastered</h4>
                <p className="progress-value">
                  {completedGames.filter(g => g.isCorrect).length} / {availableGames.filter(g => g.isAvailable).length}
                </p>
              </div>
            </div>
            
            <div className="progress-card">
              <div className="progress-icon">🔥</div>
              <div className="progress-info">
                <h4>Learning Streak</h4>
                <p className="progress-value">
                  {completedGames.length > 0 ? completedGames.length : 0} games
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Games;