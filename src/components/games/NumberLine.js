import React, { useState } from 'react';

const NumberLineJump3D = () => {
  const [game, setGame] = useState({
    fraction: { numerator: 3, denominator: 4 },
    score: 0,
    lives: 3,
    status: 'menu', // 'menu', 'playing', 'correct', 'wrong', 'gameOver'
    playerPos: 50,
    targetPos: 75,
    character: 'kangaroo',
    isOutOfBounds: false
  });

  const [anim, setAnim] = useState({
    feedback: '',
    particles: []
  });

  // Compact styles
  const s = {
    app: {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      fontFamily: 'Arial, sans-serif',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      overflow: 'hidden'
    },
    menu: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
      height: '100%',
      color: 'white',
      textAlign: 'center',
      background: 'radial-gradient(circle, #120078 0%, #000000 70%)'
    },
    menuBox: {
      background: 'rgba(255,255,255,0.1)',
      backdropFilter: 'blur(20px)',
      borderRadius: '20px',
      padding: '40px',
      border: '2px solid rgba(255,255,255,0.2)',
      boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
      maxWidth: '500px'
    },
    title: {
      fontSize: '2.5rem',
      fontWeight: 'bold',
      background: 'linear-gradient(45deg, #FFD700, #FF6B6B, #4ECDC4)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      marginBottom: '20px'
    },
    navButtons: {
      display: 'flex',
      gap: '15px',
      justifyContent: 'center',
      marginTop: '20px'
    },
    btn: {
      padding: '12px 25px',
      fontSize: '1rem',
      fontWeight: 'bold',
      color: 'white',
      border: 'none',
      borderRadius: '10px',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      textDecoration: 'none',
      display: 'inline-block'
    },
    btnPrimary: {
      background: 'linear-gradient(145deg, #4ECDC4, #44A08D)',
      boxShadow: '0 6px 0 #2a6b5d, 0 8px 15px rgba(0,0,0,0.3)'
    },
    btnSecondary: {
      background: 'linear-gradient(145deg, #667eea, #764ba2)',
      boxShadow: '0 6px 0 #4a3575, 0 8px 15px rgba(0,0,0,0.3)'
    },
    btnDanger: {
      background: 'linear-gradient(145deg, #ff4757, #ff3742)',
      boxShadow: '0 6px 0 #cc2e3f, 0 8px 15px rgba(0,0,0,0.3)'
    },
    game: {
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      background: 'radial-gradient(ellipse at center, #1e3c72 0%, #0f2027 100%)'
    },
    hud: {
      display: 'flex',
      justifyContent: 'space-between',
      padding: '15px 30px',
      background: 'rgba(0,0,0,0.4)',
      backdropFilter: 'blur(10px)',
      color: 'white',
      fontSize: '1rem',
      fontWeight: 'bold'
    },
    question: {
      textAlign: 'center',
      padding: '20px',
      color: 'white'
    },
    questionTitle: {
      fontSize: '1.3rem',
      marginBottom: '15px'
    },
    fractionBox: {
      display: 'inline-flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '20px 30px',
      background: 'rgba(255,255,255,0.1)',
      borderRadius: '15px',
      border: '2px solid rgba(255,215,0,0.5)'
    },
    fraction: {
      fontSize: '3rem',
      fontWeight: 'bold',
      color: '#FFD700'
    },
    fractionBar: {
      width: '100%',
      height: '4px',
      background: '#FFD700',
      margin: '8px 0',
      borderRadius: '2px'
    },
    lineContainer: {
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      padding: '20px 40px'
    },
    numberLine: {
      position: 'relative',
      width: '100%',
      height: '80px',
      background: 'linear-gradient(145deg, #4ECDC4, #44A08D)',
      borderRadius: '15px',
      cursor: 'crosshair',
      boxShadow: 'inset 0 4px 12px rgba(0,0,0,0.3), 0 10px 25px rgba(0,0,0,0.3)',
      border: '2px solid rgba(255,255,255,0.2)'
    },
    tick: {
      position: 'absolute',
      top: 0,
      height: '100%',
      transform: 'translateX(-50%)'
    },
    tickMark: {
      width: '3px',
      height: '100%',
      background: 'white',
      borderRadius: '1px'
    },
    tickLabel: {
      position: 'absolute',
      top: '90px',
      left: '50%',
      transform: 'translateX(-50%)',
      fontSize: '0.8rem',
      fontWeight: 'bold',
      color: 'white',
      background: 'rgba(0,0,0,0.6)',
      padding: '4px 8px',
      borderRadius: '6px',
      whiteSpace: 'nowrap'
    },
    player: {
      position: 'absolute',
      top: '50%',
      transform: 'translate(-50%, -50%)',
      fontSize: '3rem',
      zIndex: 10,
      transition: 'all 0.4s ease'
    },
    playerOutOfBounds: {
      color: '#ff4757',
      animation: 'shake 0.5s infinite'
    },
    target: {
      position: 'absolute',
      top: '50%',
      transform: 'translate(-50%, -50%)',
      fontSize: '2rem',
      zIndex: 8
    },
    outOfBoundsZone: {
      position: 'absolute',
      top: '-10px',
      bottom: '-10px',
      background: 'rgba(255, 0, 0, 0.2)',
      border: '2px dashed #ff4757',
      borderRadius: '10px',
      width: '20px'
    },
    controls: {
      display: 'flex',
      justifyContent: 'center',
      gap: '15px',
      padding: '20px'
    },
    feedback: {
      position: 'fixed',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      fontSize: '3rem',
      fontWeight: 'bold',
      zIndex: 1000,
      pointerEvents: 'none',
      animation: 'feedbackShow 2s ease-in-out'
    }
  };

  // Generate fraction
  const generateFraction = () => {
    const denominator = Math.floor(Math.random() * 6) + 3;
    const numerator = Math.floor(Math.random() * denominator) + 1;
    return { numerator, denominator };
  };

  // Handle jump
  const handleJump = (e) => {
    if (game.status !== 'playing') return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    const clampedPos = Math.max(-10, Math.min(110, percentage));
    const isOutOfBounds = percentage < 0 || percentage > 100;
    
    setGame(prev => ({ 
      ...prev, 
      playerPos: clampedPos,
      isOutOfBounds 
    }));
  };

  // Check answer
  const checkAnswer = () => {
    if (game.status !== 'playing') return;
    
    if (game.isOutOfBounds) {
      setGame(prev => ({ 
        ...prev, 
        lives: prev.lives - 1,
        status: prev.lives <= 1 ? 'gameOver' : 'wrong'
      }));
      setAnim(prev => ({ ...prev, feedback: 'OUT OF BOUNDS!' }));
      setTimeout(() => game.lives > 1 && generateNewQuestion(), 2000);
      return;
    }
    
    const distance = Math.abs(game.playerPos - game.targetPos);
    const isCorrect = distance <= 8;
    
    if (isCorrect) {
      setGame(prev => ({ ...prev, score: prev.score + 100, status: 'correct' }));
      setAnim(prev => ({ ...prev, feedback: 'CORRECT!' }));
      setTimeout(() => generateNewQuestion(), 1500);
    } else {
      setGame(prev => ({ 
        ...prev, 
        lives: prev.lives - 1,
        status: prev.lives <= 1 ? 'gameOver' : 'wrong'
      }));
      setAnim(prev => ({ ...prev, feedback: 'TRY AGAIN!' }));
      setTimeout(() => game.lives > 1 && generateNewQuestion(), 2000);
    }
  };

  // Generate new question
  const generateNewQuestion = () => {
    const fraction = generateFraction();
    const targetPos = (fraction.numerator / fraction.denominator) * 100;
    
    setGame(prev => ({
      ...prev,
      fraction,
      targetPos,
      playerPos: 50,
      status: 'playing',
      isOutOfBounds: false
    }));
    setAnim({ feedback: '', particles: [] });
  };

  // Start game
  const startGame = () => {
    generateNewQuestion();
  };

  // Reset game
  const resetGame = () => {
    setGame({
      fraction: { numerator: 3, denominator: 4 },
      score: 0,
      lives: 3,
      status: 'menu',
      playerPos: 50,
      targetPos: 75,
      character: 'kangaroo',
      isOutOfBounds: false
    });
    setAnim({ feedback: '', particles: [] });
  };

  // Navigation functions
  const goToGames = () => {
    window.location.href = '/games';
  };

  // Character emojis
  const chars = { kangaroo: '🦘', rabbit: '🐰', frog: '🐸' };

  // Render ticks
  const renderTicks = () => {
    const ticks = [];
    const divisions = game.fraction.denominator;
    
    for (let i = 0; i <= divisions; i++) {
      const position = (i / divisions) * 100;
      ticks.push(
        <div key={i} style={{...s.tick, left: `${position}%`}}>
          <div style={s.tickMark}></div>
          <div style={s.tickLabel}>
            {i === 0 ? '0' : i === divisions ? '1' : `${i}/${divisions}`}
          </div>
        </div>
      );
    }
    return ticks;
  };

  // Add animations
  React.useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes feedbackShow {
        0% { transform: translate(-50%, -50%) scale(0); opacity: 0; }
        20% { transform: translate(-50%, -50%) scale(1.2); opacity: 1; }
        80% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
        100% { transform: translate(-50%, -50%) scale(0.8); opacity: 0; }
      }
      @keyframes shake {
        0%, 100% { transform: translate(-50%, -50%); }
        25% { transform: translate(-45%, -50%); }
        75% { transform: translate(-55%, -50%); }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <div style={s.app}>
      {/* Menu */}
      {game.status === 'menu' && (
        <div style={s.menu}>
          <div style={s.menuBox}>
            <h1 style={s.title}>🚀 Number Line Adventure 3D 🎯</h1>
            <div>Score: {game.score} | Lives: {game.lives}</div>
            
            <div style={s.navButtons}>
              <button 
                style={{...s.btn, ...s.btnPrimary}} 
                onClick={startGame}
              >
                🚀 Start Game
              </button>
              <button 
                style={{...s.btn, ...s.btnSecondary}} 
                onClick={goToGames}
              >
                🎮 Back to Games
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Game */}
      {['playing', 'correct', 'wrong'].includes(game.status) && (
        <div style={s.game}>
          {/* HUD */}
          <div style={s.hud}>
            <div>Score: {game.score}</div>
            <div>Lives: {Array(game.lives).fill('❤️').join('')}</div>
          </div>

          {/* Question */}
          <div style={s.question}>
            <h2 style={s.questionTitle}>Jump to this fraction:</h2>
            <div style={s.fractionBox}>
              <span style={s.fraction}>{game.fraction.numerator}</span>
              <div style={s.fractionBar}></div>
              <span style={s.fraction}>{game.fraction.denominator}</span>
            </div>
          </div>

          {/* Number Line */}
          <div style={s.lineContainer}>
            <div style={s.numberLine} onClick={handleJump}>
              {/* Out of bounds zones */}
              <div style={{...s.outOfBoundsZone, left: '-25px'}} />
              <div style={{...s.outOfBoundsZone, right: '-25px'}} />
              
              {renderTicks()}
              
              {/* Player */}
              <div
                style={{
                  ...s.player,
                  left: `${Math.max(0, Math.min(100, game.playerPos))}%`,
                  ...(game.isOutOfBounds ? s.playerOutOfBounds : {})
                }}
              >
                {chars[game.character]}
              </div>

              {/* Target */}
              {['correct', 'wrong'].includes(game.status) && (
                <div style={{...s.target, left: `${game.targetPos}%`}}>🎯</div>
              )}
            </div>
          </div>

          {/* Controls */}
          <div style={s.controls}>
            <button 
              style={{
                ...s.btn, 
                ...(game.isOutOfBounds ? s.btnDanger : s.btnPrimary)
              }}
              onClick={checkAnswer}
              disabled={game.status !== 'playing'}
            >
              {game.isOutOfBounds ? '⚠️ Out of Bounds!' : '🎯 Check Answer'}
            </button>
            <button 
              style={{...s.btn, ...s.btnSecondary}}
              onClick={resetGame}
            >
              🏠 Menu
            </button>
          </div>
        </div>
      )}

      {/* Game Over */}
      {game.status === 'gameOver' && (
        <div style={s.menu}>
          <div style={s.menuBox}>
            <h2 style={s.title}>🎮 Game Over</h2>
            <p>Final Score: {game.score}</p>
            
            <div style={s.navButtons}>
              <button 
                style={{...s.btn, ...s.btnPrimary}} 
                onClick={resetGame}
              >
                🔄 Play Again
              </button>
              <button 
                style={{...s.btn, ...s.btnSecondary}} 
                onClick={goToGames}
              >
                🎮 Back to Games
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Feedback */}
      {anim.feedback && (
        <div 
          style={{
            ...s.feedback,
            color: anim.feedback.includes('CORRECT') ? '#4CAF50' : 
                  anim.feedback.includes('OUT OF BOUNDS') ? '#ff4757' : '#FF6B6B'
          }}
        >
          {anim.feedback}
        </div>
      )}
    </div>
  );
};

export default NumberLineJump3D;
