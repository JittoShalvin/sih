// src/components/ColorThePie.js
import React, { useState, useEffect } from "react";
import './ColorThePie.css';

const ColorThePie = ({ onGameComplete, gameIndex }) => {
  const [numerator, setNumerator] = useState(1);
  const [denominator, setDenominator] = useState(2);
  const [selectedSlices, setSelectedSlices] = useState([]);
  const [message, setMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [pieColor, setPieColor] = useState("#FF6B6B");
  const [hoveredSlice, setHoveredSlice] = useState(null);

  // Array of vibrant colors for the pie
  const pieColors = [
    "#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7", "#DDA0DD", 
    "#98D8C8", "#F7DC6F", "#BB8FCE", "#85C1E9", "#F8C471", "#82E0AA", 
    "#F1948A", "#AED6F1", "#A9DFBF", "#F5B7B1", "#AED6F1", "#D7BDE2"
  ];

  // Generate a new random fraction with expanded range
  const generateFraction = () => {
    const denom = Math.floor(Math.random() * 7) + 3; // denominator between 3–9
    const num = Math.floor(Math.random() * (denom - 1)) + 1; // numerator < denominator
    
    // Pick a random color for the pie
    const randomColor = pieColors[Math.floor(Math.random() * pieColors.length)];
    
    setDenominator(denom);
    setNumerator(num);
    setSelectedSlices([]);
    setMessage("");
    setIsSubmitted(false);
    setPieColor(randomColor);
    setHoveredSlice(null);
  };

  // Only run once when component mounts
  useEffect(() => {
    generateFraction();
    
    // Scroll to top when component mounts
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
  }, []);

  const toggleSlice = (index) => {
    if (!isSubmitted) {
      setSelectedSlices((prev) =>
        prev.includes(index)
          ? prev.filter((i) => i !== index)
          : [...prev, index]
      );
    }
  };

  const submitAnswer = () => {
    setIsSubmitted(true);
    setHoveredSlice(null);
    const isCorrect = selectedSlices.length === numerator;
    
    if (isCorrect) {
      setMessage("🎉 Excellent! You colored the correct fraction!");
      // Notify parent component about game completion
      if (onGameComplete) {
        onGameComplete(gameIndex, true, { numerator, denominator, selectedCount: selectedSlices.length });
      }
    } else if (selectedSlices.length > numerator) {
      setMessage("❌ Oops! You colored too many slices. You need fewer slices colored.");
    } else {
      setMessage("❌ Not quite right! You need more slices colored.");
    }
  };

  const tryAgain = () => {
    setSelectedSlices([]);
    setMessage("");
    setIsSubmitted(false);
    setHoveredSlice(null);
  };

  // Create SVG pie slices
  const createPieSlice = (index, total) => {
    const anglePerSlice = 360 / total;
    const startAngle = anglePerSlice * index - 90;
    const endAngle = startAngle + anglePerSlice;
    
    const startAngleRad = (startAngle * Math.PI) / 180;
    const endAngleRad = (endAngle * Math.PI) / 180;
    
    const centerX = 120;
    const centerY = 120;
    const baseRadius = 100;
    const radius = hoveredSlice === index && !isSubmitted ? baseRadius + 8 : baseRadius;
    
    const x1 = centerX + radius * Math.cos(startAngleRad);
    const y1 = centerY + radius * Math.sin(startAngleRad);
    const x2 = centerX + radius * Math.cos(endAngleRad);
    const y2 = centerY + radius * Math.sin(endAngleRad);
    
    const largeArcFlag = anglePerSlice > 180 ? 1 : 0;
    
    const pathData = [
      `M ${centerX} ${centerY}`,
      `L ${x1} ${y1}`,
      `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
      'Z'
    ].join(' ');
    
    return pathData;
  };

  const getSliceColor = (index) => {
    if (selectedSlices.includes(index)) {
      return pieColor;
    }
    if (hoveredSlice === index && !isSubmitted) {
      return `${pieColor}60`;
    }
    return "#F8F9FA";
  };

  return (
    <div className="color-pie-game">
      <div className="game-header">
        <h3 className="game-title">🥧 Color the Pie</h3>
        <p className="game-description">Learn fractions by coloring pie slices!</p>
      </div>

      <div className="game-content">
        {/* Left Column - Question and Simple Result */}
        <div className="left-column">
          <div className="instruction-section">
            <p className="fraction-display">
              Color <span className="fraction-highlight">
                {numerator}/{denominator}
              </span> of the pie
            </p>
            <p className="instruction-text">
              {!isSubmitted 
                ? "🎨 Click on the slices to color them!" 
                : "✅ Your answer has been submitted"
              }
            </p>
          </div>

          {/* Submit Button placed in the gap */}
          {!isSubmitted && (
            <div className="submit-section">
              <button
                onClick={submitAnswer}
                disabled={selectedSlices.length === 0}
                className={`submit-btn ${selectedSlices.length === 0 ? 'btn-disabled' : ''}`}
              >
                🚀 Submit Answer
              </button>
              
              {selectedSlices.length > 0 && (
                <button
                  onClick={() => setSelectedSlices([])}
                  className="clear-btn"
                >
                  🧹 Clear
                </button>
              )}
            </div>
          )}

          {/* Simple Result Message - Single Line */}
          {isSubmitted && message && (
            <div className={`simple-result ${
              message.includes('🎉') ? 'result-success' : 'result-error'
            }`}>
              <p className="simple-result-text">
                {message.includes('🎉') 
                  ? `🎉 Correct! You colored ${selectedSlices.length}/${denominator} slices perfectly!` 
                  : `❌ Try again! You colored ${selectedSlices.length} slices but needed ${numerator}.`
                }
              </p>
            </div>
          )}
        </div>

        {/* Right Column - Pie Chart */}
        <div className="right-column">
          <div className="pie-container">
            <div className="pie-wrapper">
              <svg 
                width="240" 
                height="240" 
                className={`pie-svg ${hoveredSlice !== null && !isSubmitted ? 'pie-hovered' : ''}`}
              >
                {Array.from({ length: denominator }).map((_, i) => (
                  <path
                    key={i}
                    d={createPieSlice(i, denominator)}
                    fill={getSliceColor(i)}
                    stroke="#374151"
                    strokeWidth={hoveredSlice === i && !isSubmitted ? "4" : "3"}
                    className={`pie-slice ${
                      selectedSlices.includes(i) ? 'slice-selected' : ''
                    } ${
                      hoveredSlice === i && !isSubmitted ? 'slice-hovered' : ''
                    } ${
                      isSubmitted ? 'slice-disabled' : 'slice-interactive'
                    }`}
                    style={{
                      '--pie-color': pieColor,
                    }}
                    onClick={() => toggleSlice(i)}
                    onMouseEnter={() => !isSubmitted && setHoveredSlice(i)}
                    onMouseLeave={() => !isSubmitted && setHoveredSlice(null)}
                  />
                ))}
                
                <circle
                  cx="120"
                  cy="120"
                  r={hoveredSlice !== null && !isSubmitted ? "18" : "16"}
                  fill="white"
                  stroke="#374151"
                  strokeWidth="3"
                  className="pie-center"
                />
              </svg>
              
              {hoveredSlice !== null && !isSubmitted && (
                <div className="hover-tooltip">
                  Click to {selectedSlices.includes(hoveredSlice) ? 'uncolor' : 'color'}!
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Buttons - Only show after submission */}
      {isSubmitted && (
        <div className="button-container">
          <div className="action-buttons">
            <button
              onClick={tryAgain}
              className="try-again-btn"
            >
              🔄 Try Again
            </button>
            <button
              onClick={generateFraction}
              className="new-question-btn"
            >
              ✨ New Question
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ColorThePie;