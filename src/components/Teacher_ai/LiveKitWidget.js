import { useState, useCallback, useEffect } from "react";
import { LiveKitRoom, RoomAudioRenderer } from "@livekit/components-react";
import "@livekit/components-styles";
import AvatarVoiceAgent from "./AvatarVoiceAgent";

const LiveKitWidget = ({ setShowSupport }) => {
  const [token, setToken] = useState(null);
  const [isConnecting, setIsConnecting] = useState(true);

  const styles = {
    chatWidget: {
      background: 'white',
      borderRadius: '20px',
      overflow: 'hidden',
      boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
      display: 'flex',
      flexDirection: 'column',
      height: '600px'
    },
    chatHeader: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '1rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    chatTitle: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    statusIndicator: {
      width: '8px',
      height: '8px',
      borderRadius: '50%',
      background: '#4ecdc4',
      animation: 'blink 2s infinite'
    },
    titleText: {
      margin: 0,
      fontSize: '1.1rem',
      fontWeight: 600,
      color: 'white'
    },
    closeButton: {
      background: 'none',
      border: 'none',
      color: 'white',
      cursor: 'pointer',
      padding: '0.5rem',
      borderRadius: '50%',
      transition: 'background 0.2s'
    },
    closeIcon: {
      width: '20px',
      height: '20px'
    },
    chatBody: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden'
    },
    loadingState: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100%',
      padding: '2rem',
      textAlign: 'center'
    },
    loadingAnimation: {
      marginBottom: '1rem'
    },
    loadingDots: {
      display: 'flex',
      gap: '0.5rem'
    },
    dot: {
      width: '12px',
      height: '12px',
      borderRadius: '50%',
      background: '#667eea',
      animation: 'bounce 1.4s infinite'
    },
    loadingTitle: {
      margin: '0 0 0.5rem 0',
      color: '#1a202c',
      fontSize: '1.2rem'
    },
    loadingText: {
      margin: 0,
      color: '#4a5568',
      fontSize: '1rem'
    },
    errorState: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100%',
      padding: '2rem',
      textAlign: 'center'
    },
    errorIcon: {
      fontSize: '3rem',
      marginBottom: '1rem'
    },
    errorTitle: {
      margin: '0 0 0.5rem 0',
      color: '#1a202c',
      fontSize: '1.2rem'
    },
    errorText: {
      margin: 0,
      color: '#4a5568',
      fontSize: '1rem'
    },
    retryButton: {
      background: '#667eea',
      color: 'white',
      border: 'none',
      padding: '0.75rem 1.5rem',
      borderRadius: '25px',
      cursor: 'pointer',
      fontWeight: 600,
      marginTop: '1rem'
    }
  };

  const getToken = useCallback(async () => {
    try {
      console.log("Fetching token...");
      const response = await fetch(
        `http://127.0.0.1:5002/getToken?name=${encodeURIComponent("admin")}`
      );
      const token = await response.text();
      console.log("Token received:", token.substring(0, 20) + "...");
      setToken(token);
      setIsConnecting(false);
    } catch (error) {
      console.error("Error fetching token:", error);
      setIsConnecting(false);
    }
  }, []);

  useEffect(() => {
    getToken();
  }, [getToken]);

  const handleCloseHover = (e) => {
    e.target.style.background = 'rgba(255, 255, 255, 0.1)';
  };

  const handleCloseLeave = (e) => {
    e.target.style.background = 'none';
  };

  return (
    <>
      <style>
        {`
          @keyframes blink {
            0%, 50% { opacity: 1; }
            51%, 100% { opacity: 0.3; }
          }
          @keyframes bounce {
            0%, 80%, 100% { transform: scale(0); }
            40% { transform: scale(1); }
          }
          .dot:nth-child(2) { animation-delay: 0.2s; }
          .dot:nth-child(3) { animation-delay: 0.4s; }
        `}
      </style>
      <div style={styles.chatWidget}>
        <div style={styles.chatHeader}>
          <div style={styles.chatTitle}>
            <div style={styles.statusIndicator}></div>
            <h3 style={styles.titleText}>AI Support Assistant</h3>
          </div>
          <button 
            style={styles.closeButton}
            onClick={() => setShowSupport(false)}
            onMouseEnter={handleCloseHover}
            onMouseLeave={handleCloseLeave}
          >
            <svg style={styles.closeIcon} viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
            </svg>
          </button>
        </div>

        <div style={styles.chatBody}>
          {isConnecting ? (
            <div style={styles.loadingState}>
              <div style={styles.loadingAnimation}>
                <div style={styles.loadingDots}>
                  <div style={{...styles.dot}} className="dot"></div>
                  <div style={{...styles.dot}} className="dot"></div>
                  <div style={{...styles.dot}} className="dot"></div>
                </div>
              </div>
              <h3 style={styles.loadingTitle}>Connecting to AI Assistant...</h3>
              <p style={styles.loadingText}>Please wait while we establish a secure connection</p>
            </div>
          ) : token ? (
            <LiveKitRoom
              serverUrl="wss://teacher-fd36nppn.livekit.cloud"
              token={token}
              connect={true}
              video={false}
              audio={true}
              onDisconnected={() => {
                setShowSupport(false);
                setIsConnecting(true);
              }}
            >
              <RoomAudioRenderer />
              <AvatarVoiceAgent />
            </LiveKitRoom>
          ) : (
            <div style={styles.errorState}>
              <div style={styles.errorIcon}>⚠️</div>
              <h3 style={styles.errorTitle}>Connection Failed</h3>
              <p style={styles.errorText}>Unable to connect to the AI assistant. Please try again.</p>
              <button style={styles.retryButton} onClick={getToken}>
                Try Again
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default LiveKitWidget;
