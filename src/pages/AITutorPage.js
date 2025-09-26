import React, { useState } from "react";
import LiveKitWidget from "../components/ai/LiveKitWidget";
import EnhancedNavbar from '../components/Layout/EnhancedNavbar';

function App() {
  const [showSupport, setShowSupport] = useState(false);
  const [buttonHover, setButtonHover] = useState(false);
  const [cardHover, setCardHover] = useState([false, false, false]);

  const handleCardHover = (index, isHovering) => {
    const newHover = [...cardHover];
    newHover[index] = isHovering;
    setCardHover(newHover);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      position: 'relative',
      overflowX: 'hidden'
    }}>
      <EnhancedNavbar />
      
      <div style={{ paddingTop: '80px' }}>
        <div style={{
          minHeight: 'calc(100vh - 80px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          padding: '2rem'
        }}>
          {/* Background Effect */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `
              radial-gradient(circle at 20% 20%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
              radial-gradient(circle at 80% 80%, rgba(255, 119, 198, 0.3) 0%, transparent 50%),
              radial-gradient(circle at 40% 40%, rgba(120, 219, 255, 0.3) 0%, transparent 50%)
            `,
            animation: 'backgroundFloat 6s ease-in-out infinite'
          }}></div>
          
          <div style={{
            maxWidth: '800px',
            textAlign: 'center',
            position: 'relative',
            zIndex: 2
          }}>
            {/* AI Icon */}
            <div style={{
              position: 'relative',
              display: 'inline-block',
              marginBottom: '2rem'
            }}>
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '120px',
                height: '120px',
                background: 'radial-gradient(circle, rgba(79, 70, 229, 0.4) 0%, transparent 70%)',
                borderRadius: '50%',
                animation: 'pulse 2s ease-in-out infinite'
              }}></div>
              
              {/* Educational themed icon */}
              <div style={{
                width: '80px',
                height: '80px',
                background: 'linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2.5rem',
                color: 'white',
                boxShadow: '0 10px 30px rgba(79, 70, 229, 0.4)',
                border: '3px solid rgba(255, 255, 255, 0.3)'
              }}>
                👩‍🏫
              </div>
            </div>
            
            {/* Main Title */}
            <h1 style={{
              marginBottom: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem'
            }}>
              <span style={{
                fontSize: window.innerWidth <= 480 ? '2rem' : window.innerWidth <= 768 ? '2.5rem' : '3.5rem',
                fontWeight: 800,
                background: 'linear-gradient(135deg, #ffffff 0%, #e0e7ff 50%, #c7d2fe 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textShadow: '0 4px 8px rgba(0, 0, 0, 0.3)',
                lineHeight: 1.1
              }}>
                LUNA AI
              </span>
              <span style={{
                fontSize: window.innerWidth <= 480 ? '1.2rem' : window.innerWidth <= 768 ? '1.4rem' : '1.8rem',
                fontWeight: 300,
                color: 'rgba(255, 255, 255, 0.9)',
                letterSpacing: '2px'
              }}>
                Your Personal Tutor
              </span>
            </h1>
            
            <p style={{
              fontSize: window.innerWidth <= 768 ? '1rem' : '1.2rem',
              color: 'rgba(255, 255, 255, 0.8)',
              marginBottom: '3rem',
              lineHeight: 1.6,
              maxWidth: '600px',
              marginLeft: 'auto',
              marginRight: 'auto'
            }}>
              Get personalized tutoring assistance with our advanced AI teacher. 
              Learn any subject with interactive voice guidance and instant doubt clearing.
            </p>
            
            {/* CTA Button */}
            <button 
              style={{
                position: 'relative',
                background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
                border: 'none',
                padding: window.innerWidth <= 480 ? '0.8rem 2rem' : '1rem 2.5rem',
                borderRadius: '50px',
                color: 'white',
                fontSize: window.innerWidth <= 480 ? '1rem' : '1.1rem',
                fontWeight: 600,
                cursor: 'pointer',
                overflow: 'hidden',
                transition: 'all 0.3s ease',
                boxShadow: buttonHover ? '0 12px 35px rgba(79, 70, 229, 0.6)' : '0 8px 25px rgba(79, 70, 229, 0.4)',
                marginBottom: '4rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                transform: buttonHover ? 'translateY(-3px)' : 'translateY(0)'
              }}
              onClick={() => setShowSupport(true)}
              onMouseEnter={() => setButtonHover(true)}
              onMouseLeave={() => setButtonHover(false)}
            >
              <span>Start Learning Session</span>
              <svg 
                style={{
                  transition: 'transform 0.3s ease',
                  transform: buttonHover ? 'translateX(3px)' : 'translateX(0)'
                }}
                width="20" 
                height="20" 
                viewBox="0 0 24 24" 
                fill="none"
              >
                <path d="M8 12L16 12M16 12L12 8M16 12L12 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            
            {/* Feature Cards */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: window.innerWidth <= 768 ? '1fr' : 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: window.innerWidth <= 768 ? '1rem' : '2rem',
              maxWidth: '700px',
              margin: '0 auto'
            }}>
              {[
                { icon: '📚', title: 'All Subjects', desc: 'Math, Science, Languages & more' },
                { icon: '🎯', title: 'Personalized Learning', desc: 'Adapts to your learning style' },
                { icon: '💬', title: 'Voice Interaction', desc: 'Natural conversation learning' }
              ].map((feature, index) => (
                <div
                  key={index}
                  style={{
                    background: cardHover[index] ? 'rgba(255, 255, 255, 0.15)' : 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '20px',
                    padding: '2rem 1.5rem',
                    textAlign: 'center',
                    border: cardHover[index] ? '1px solid rgba(255, 255, 255, 0.3)' : '1px solid rgba(255, 255, 255, 0.2)',
                    transition: 'all 0.3s ease',
                    position: 'relative',
                    overflow: 'hidden',
                    transform: cardHover[index] ? 'translateY(-5px)' : 'translateY(0)',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={() => handleCardHover(index, true)}
                  onMouseLeave={() => handleCardHover(index, false)}
                >
                  <div style={{
                    fontSize: '2.5rem',
                    marginBottom: '1rem',
                    filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3))'
                  }}>
                    {feature.icon}
                  </div>
                  <h3 style={{
                    color: 'white',
                    fontSize: '1.2rem',
                    fontWeight: 600,
                    marginBottom: '0.5rem',
                    margin: 0
                  }}>
                    {feature.title}
                  </h3>
                  <p style={{
                    color: 'rgba(255, 255, 255, 0.8)',
                    fontSize: '0.9rem',
                    margin: 0
                  }}>
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Additional educational info */}
            <div style={{
              marginTop: '3rem',
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              borderRadius: '15px',
              padding: '1.5rem',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}>
              <h4 style={{
                color: 'white',
                fontSize: '1.1rem',
                fontWeight: 600,
                marginBottom: '0.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}>
                🎓 Available Subjects
              </h4>
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '0.5rem',
                fontSize: '0.9rem',
                color: 'rgba(255, 255, 255, 0.9)'
              }}>
                {['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'Hindi', 'Computer Science', 'Economics'].map((subject, index) => (
                  <span 
                    key={index}
                    style={{
                      background: 'rgba(255, 255, 255, 0.2)',
                      padding: '0.3rem 0.8rem',
                      borderRadius: '15px',
                      fontSize: '0.8rem'
                    }}
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showSupport && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1rem'
        }}>
          <div 
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(0, 0, 0, 0.7)',
              backdropFilter: 'blur(5px)'
            }}
            onClick={() => setShowSupport(false)}
          ></div>
          <div style={{
            position: 'relative',
            background: 'white',
            borderRadius: '20px',
            maxWidth: '90vw',
            maxHeight: '90vh',
            overflow: 'hidden',
            boxShadow: '0 25px 50px rgba(0, 0, 0, 0.3)',
            animation: 'modalSlideIn 0.3s ease-out'
          }}>
            {/* Modal header with tutor theme */}
            <div style={{
              background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
              color: 'white',
              padding: '1rem',
              textAlign: 'center',
              position: 'relative'
            }}>
              <h3 style={{
                margin: 0,
                fontSize: '1.2rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}>
                👩‍🏫 AI - Learning Session
              </h3>
            </div>
            
            <button 
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                zIndex: 10,
                background: 'rgba(255, 255, 255, 0.2)',
                border: 'none',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                color: 'white'
              }}
              onClick={() => setShowSupport(false)}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
            <LiveKitWidget setShowSupport={setShowSupport} />
          </div>
        </div>
      )}

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes backgroundFloat {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(1deg); }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 0.5; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 0.8; transform: translate(-50%, -50%) scale(1.1); }
        }
        
        @keyframes modalSlideIn {
          from {
            opacity: 0;
            transform: translateY(30px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </div>
  );
}

export default App;
