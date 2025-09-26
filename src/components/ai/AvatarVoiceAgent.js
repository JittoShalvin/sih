import {
  useVoiceAssistant,
  BarVisualizer,
  VoiceAssistantControlBar,
  useTrackTranscription,
  useLocalParticipant,
} from "@livekit/components-react";
import { Track } from "livekit-client";
import { useEffect, useState, useRef } from "react";
import { useTracks, VideoTrack } from '@livekit/components-react';

const Message = ({ type, text, timestamp, isPartial }) => {
  const formatTime = (time) => {
    return new Date(time).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const styles = {
    messageContainer: {
      display: 'flex',
      maxWidth: '85%',
      alignSelf: type === 'user' ? 'flex-end' : 'flex-start',
      justifyContent: type === 'user' ? 'flex-end' : 'flex-start',
      marginBottom: '1.2rem',
      opacity: isPartial ? 0.8 : 1,
      animation: isPartial ? 'pulse 2s infinite' : 'slideIn 0.4s ease-out'
    },
    messageBubble: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '0.8rem',
      maxWidth: '100%',
      flexDirection: type === 'user' ? 'row-reverse' : 'row'
    },
    messageAvatar: {
      width: '42px',
      height: '42px',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '1.3rem',
      flexShrink: 0,
      background: type === 'user' 
        ? 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)'
        : 'linear-gradient(135deg, #00d2ff 0%, #3a7bd5 100%)',
      color: 'white',
      boxShadow: type === 'user'
        ? '0 6px 20px rgba(255, 107, 107, 0.4)'
        : '0 6px 20px rgba(0, 210, 255, 0.4)',
      border: '3px solid rgba(255, 255, 255, 0.2)',
      position: 'relative'
    },
    messageContent: {
      background: type === 'user' 
        ? 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)'
        : 'linear-gradient(135deg, #2d3748 0%, #1a202c 100%)',
      color: 'white',
      padding: '1.2rem 1.5rem',
      borderRadius: type === 'user' ? '25px 25px 8px 25px' : '25px 25px 25px 8px',
      boxShadow: type === 'user' 
        ? '0 10px 30px rgba(255, 107, 107, 0.3)'
        : '0 10px 30px rgba(0, 0, 0, 0.3)',
      maxWidth: '380px',
      border: type === 'agent' ? '1px solid rgba(0, 210, 255, 0.3)' : 'none',
      position: 'relative',
      backdropFilter: 'blur(10px)'
    },
    messageText: {
      fontSize: '1rem',
      lineHeight: 1.6,
      marginBottom: '0.6rem',
      margin: '0 0 0.6rem 0',
      color: 'inherit',
      wordWrap: 'break-word',
      fontWeight: 400
    },
    messageTime: {
      fontSize: '0.8rem',
      opacity: 0.8,
      textAlign: type === 'user' ? 'right' : 'left',
      margin: 0,
      color: 'rgba(255, 255, 255, 0.8)',
      fontWeight: 300
    },
    partialIndicator: {
      display: 'inline-block',
      width: '10px',
      height: '10px',
      borderRadius: '50%',
      backgroundColor: '#00d2ff',
      marginLeft: '0.6rem',
      animation: 'glow 1.5s infinite'
    }
  };

  return (
    <div style={styles.messageContainer}>
      <div style={styles.messageBubble}>
        <div style={styles.messageAvatar}>
          {type === "agent" ? "🚀" : "👨‍💼"}
        </div>
        <div style={styles.messageContent}>
          <div style={styles.messageText}>
            {text}
            {isPartial && <span style={styles.partialIndicator}></span>}
          </div>
          <div style={styles.messageTime}>
            {formatTime(timestamp || Date.now())}
            {isPartial && <span style={{marginLeft: '0.6rem', fontStyle: 'italic', color: '#00d2ff'}}>processing...</span>}
          </div>
        </div>
      </div>
    </div>
  );
};

const AvatarVoiceAgent = () => {
  const { state, audioTrack, agentTranscriptions } = useVoiceAssistant();
  const localParticipant = useLocalParticipant();
  const { segments: userTranscriptions } = useTrackTranscription({
    publication: localParticipant.microphoneTrack,
    source: Track.Source.Microphone,
    participant: localParticipant.localParticipant,
  });
  const trackRefs = useTracks([Track.Source.Camera]);
  const localCamTrackRef = trackRefs.find((trackRef) => 
    trackRef.participant.name === 'admin'
  );

  const [messages, setMessages] = useState([]);
  const [currentSpeaking, setCurrentSpeaking] = useState(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, currentSpeaking]);

  const styles = {
    voiceChatContainer: {
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      background: 'linear-gradient(135deg, #0c0c0c 0%, #1a1a2e 50%, #16213e 100%)',
      position: 'relative',
      overflowY: 'auto',
      overflowX: 'hidden',
      color: 'white'
    },
    
    videoSection: {
      padding: '2rem',
      textAlign: 'center',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
      borderBottom: '2px solid rgba(0, 210, 255, 0.3)',
      flexShrink: 0,
      position: 'relative'
    },
    videoContainer: {
      borderRadius: '25px',
      overflow: 'hidden',
      maxWidth: '320px',
      margin: '0 auto',
      boxShadow: '0 15px 40px rgba(0, 210, 255, 0.3)',
      border: '2px solid rgba(0, 210, 255, 0.5)'
    },
    avatarPlaceholder: {
      padding: '2.5rem'
    },
    aiAvatar: {
      marginBottom: '2rem',
      display: 'flex',
      justifyContent: 'center',
      position: 'relative'
    },
    avatarRing: {
      width: '120px',
      height: '120px',
      border: '4px solid transparent',
      borderImage: 'linear-gradient(135deg, #00d2ff, #ff6b6b, #3a7bd5) 1',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      animation: 'neonRotate 20s linear infinite',
      position: 'relative',
      background: 'linear-gradient(135deg, #00d2ff 0%, #3a7bd5 100%)',
      boxShadow: '0 0 30px rgba(0, 210, 255, 0.6), inset 0 0 30px rgba(58, 123, 213, 0.3)'
    },
    avatarCore: {
      fontSize: '3rem',
      animation: 'float 4s ease-in-out infinite',
      filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.5))'
    },
    avatarPulse: {
      position: 'absolute',
      width: '140px',
      height: '140px',
      border: '3px solid rgba(0, 210, 255, 0.4)',
      borderRadius: '50%',
      animation: 'neonPulse 3s infinite'
    },
    avatarTitle: {
      margin: '0 0 0.8rem 0',
      fontSize: '1.6rem',
      fontWeight: 800,
      color: 'white',
      background: 'linear-gradient(135deg, #00d2ff, #ff6b6b)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      textShadow: '0 4px 8px rgba(0,0,0,0.3)',
      letterSpacing: '1px'
    },
    avatarSubtitle: {
      margin: 0,
      color: 'rgba(255, 255, 255, 0.8)',
      fontSize: '1.1rem',
      fontWeight: 400,
      textShadow: '0 2px 4px rgba(0,0,0,0.5)'
    },
    
    visualizerSection: {
      padding: '2rem',
      background: 'linear-gradient(135deg, #16213e 0%, #0f3460 100%)',
      borderBottom: '1px solid rgba(0, 210, 255, 0.2)',
      flexShrink: 0,
      position: 'relative'
    },
    visualizerContainer: {
      display: 'flex',
      justifyContent: 'center',
      marginBottom: '1.8rem',
      height: '100px',
      alignItems: 'center',
      background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.3) 0%, rgba(22, 33, 62, 0.5) 100%)',
      borderRadius: '20px',
      padding: '1.5rem',
      boxShadow: 'inset 0 4px 15px rgba(0,0,0,0.3), 0 0 20px rgba(0, 210, 255, 0.1)',
      border: '1px solid rgba(0, 210, 255, 0.3)'
    },
    voiceStatus: {
      textAlign: 'center'
    },
    statusText: {
      fontWeight: 700,
      padding: '1rem 2rem',
      borderRadius: '30px',
      fontSize: '1.1rem',
      background: state === 'listening' ? 'linear-gradient(135deg, #00d2ff, #3a7bd5)' : 
                  state === 'thinking' ? 'linear-gradient(135deg, #ff9a9e, #fecfef)' : 
                  state === 'speaking' ? 'linear-gradient(135deg, #ff6b6b, #ee5a24)' : 
                  'linear-gradient(135deg, #667eea, #764ba2)',
      color: 'white',
      boxShadow: state === 'listening' ? '0 8px 25px rgba(0, 210, 255, 0.4)' :
                 state === 'thinking' ? '0 8px 25px rgba(255, 154, 158, 0.4)' :
                 state === 'speaking' ? '0 8px 25px rgba(255, 107, 107, 0.4)' :
                 '0 8px 25px rgba(102, 126, 234, 0.4)',
      border: '2px solid rgba(255, 255, 255, 0.2)',
      textTransform: 'uppercase',
      letterSpacing: '1px',
      textShadow: '0 2px 4px rgba(0,0,0,0.3)',
      position: 'relative',
      overflow: 'hidden'
    },
    
    messagesSection: {
      flex: 1,
      overflowY: 'auto',
      padding: '2rem',
      background: 'linear-gradient(135deg, #0f3460 0%, #0c0c0c 100%)',
      minHeight: '250px',
      position: 'relative'
    },
    messagesContainer: {
      display: 'flex',
      flexDirection: 'column',
      gap: '1.2rem'
    },
    messagesHeader: {
      textAlign: 'center',
      marginBottom: '2rem',
      padding: '1.5rem',
      background: 'rgba(0, 210, 255, 0.1)',
      borderRadius: '20px',
      backdropFilter: 'blur(15px)',
      border: '1px solid rgba(0, 210, 255, 0.3)',
      boxShadow: '0 8px 25px rgba(0, 210, 255, 0.2)'
    },
    messagesTitle: {
      margin: 0,
      fontSize: '1.3rem',
      fontWeight: 700,
      color: '#00d2ff',
      textTransform: 'uppercase',
      letterSpacing: '2px',
      textShadow: '0 2px 8px rgba(0, 210, 255, 0.5)'
    },
    
    controlsSection: {
      padding: '2rem',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
      borderTop: '2px solid rgba(0, 210, 255, 0.3)',
      boxShadow: '0 -8px 25px rgba(0, 210, 255, 0.2)',
      flexShrink: 0,
      position: 'relative'
    },
    emptyState: {
      textAlign: 'center',
      padding: '4rem',
      color: 'rgba(255, 255, 255, 0.6)'
    },
    emptyIcon: {
      fontSize: '4rem',
      marginBottom: '1.5rem',
      opacity: 0.7,
      filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))'
    },
    emptyText: {
      fontSize: '1.2rem',
      fontWeight: 500,
      color: 'rgba(255, 255, 255, 0.8)',
      textShadow: '0 2px 4px rgba(0,0,0,0.5)'
    },
    
    scrollIndicator: {
      position: 'sticky',
      top: 0,
      zIndex: 10,
      background: 'linear-gradient(135deg, rgba(26, 26, 46, 0.95) 0%, rgba(22, 33, 62, 0.95) 100%)',
      backdropFilter: 'blur(15px)',
      padding: '0.8rem',
      textAlign: 'center',
      fontSize: '0.9rem',
      color: '#00d2ff',
      borderBottom: '1px solid rgba(0, 210, 255, 0.3)',
      fontWeight: 600,
      letterSpacing: '0.5px'
    }
  };

  useEffect(() => {
    const allMessages = [
      ...(agentTranscriptions?.map((t) => ({ 
        ...t, 
        type: "agent",
        timestamp: t.firstReceivedTime,
        isPartial: !t.final
      })) ?? []),
      ...(userTranscriptions?.map((t) => ({ 
        ...t, 
        type: "user",
        timestamp: t.firstReceivedTime,
        isPartial: !t.final
      })) ?? []),
    ].sort((a, b) => a.timestamp - b.timestamp);
    
    setMessages(allMessages);

    const currentAgentTranscription = agentTranscriptions?.find(t => !t.final);
    const currentUserTranscription = userTranscriptions?.find(t => !t.final);
    
    if (currentAgentTranscription) {
      setCurrentSpeaking({
        type: 'agent',
        text: currentAgentTranscription.text,
        timestamp: currentAgentTranscription.firstReceivedTime
      });
    } else if (currentUserTranscription) {
      setCurrentSpeaking({
        type: 'user',
        text: currentUserTranscription.text,
        timestamp: currentUserTranscription.firstReceivedTime
      });
    } else {
      setCurrentSpeaking(null);
    }
  }, [agentTranscriptions, userTranscriptions]);

  const getStatusText = () => {
    switch(state) {
      case 'listening': return '🎤 Neural Listening...';
      case 'thinking': return '🧠 AI Processing...';
      case 'speaking': return '💬 Transmitting...';
      default: return '⚡ System Ready';
    }
  };

  const finalMessages = messages.filter(m => m.final !== false);

  return (
    <>
      <style>
        {`
          @keyframes neonRotate {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          @keyframes float {
            0%, 100% { transform: translateY(0px) scale(1); }
            50% { transform: translateY(-12px) scale(1.05); }
          }
          @keyframes neonPulse {
            0% { transform: scale(1); opacity: 0.8; box-shadow: 0 0 20px rgba(0, 210, 255, 0.4); }
            50% { transform: scale(1.1); opacity: 1; box-shadow: 0 0 30px rgba(0, 210, 255, 0.8); }
            100% { transform: scale(1); opacity: 0.8; box-shadow: 0 0 20px rgba(0, 210, 255, 0.4); }
          }
          @keyframes slideIn {
            from { opacity: 0; transform: translateY(20px) scale(0.95); }
            to { opacity: 1; transform: translateY(0) scale(1); }
          }
          @keyframes glow {
            0%, 100% { opacity: 1; box-shadow: 0 0 10px #00d2ff; }
            50% { opacity: 0.5; box-shadow: 0 0 20px #00d2ff, 0 0 30px #00d2ff; }
          }
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.6; }
          }
          
          .voiceChatContainer::-webkit-scrollbar {
            width: 12px;
          }
          .voiceChatContainer::-webkit-scrollbar-track {
            background: rgba(0, 0, 0, 0.3);
            border-radius: 15px;
          }
          .voiceChatContainer::-webkit-scrollbar-thumb {
            background: linear-gradient(135deg, #00d2ff, #3a7bd5);
            border-radius: 15px;
            box-shadow: 0 0 10px rgba(0, 210, 255, 0.5);
          }
          .voiceChatContainer::-webkit-scrollbar-thumb:hover {
            background: linear-gradient(135deg, #ff6b6b, #ee5a24);
            box-shadow: 0 0 15px rgba(255, 107, 107, 0.7);
          }
          
          @media (max-width: 768px) {
            .message-content {
              max-width: 300px !important;
            }
          }
        `}
      </style>
      
      <div style={styles.voiceChatContainer} className="voiceChatContainer">
        
        <div style={styles.scrollIndicator}>
          ⚡ Cyberpunk Voice Interface - Scroll for Full Experience
        </div>
        
        <div style={styles.videoSection}>
          {localCamTrackRef ? (
            <div style={styles.videoContainer}>
              <VideoTrack trackRef={localCamTrackRef} />
            </div>
          ) : (
            <div style={styles.avatarPlaceholder}>
              <div style={styles.aiAvatar}>
                <div style={styles.avatarPulse}></div>
                <div style={styles.avatarRing}>
                  <div style={styles.avatarCore}>🤖</div>
                </div>
              </div>
              <h4 style={styles.avatarTitle}>Neural Assistant</h4>
              <p style={styles.avatarSubtitle}>Advanced AI Concierge System</p>
            </div>
          )}
        </div>

        <div style={styles.visualizerSection}>
          <div style={styles.visualizerContainer}>
            <BarVisualizer 
              state={state} 
              barCount={30} 
              trackRef={audioTrack}
            />
          </div>
          <div style={styles.voiceStatus}>
            <span style={styles.statusText}>
              {getStatusText()}
            </span>
          </div>
        </div>

        <div style={styles.messagesSection}>
          <div style={styles.messagesHeader}>
            <h5 style={styles.messagesTitle}>Neural Communication Log</h5>
          </div>
          <div style={styles.messagesContainer}>
            {finalMessages.length === 0 && !currentSpeaking ? (
              <div style={styles.emptyState}>
                <div style={styles.emptyIcon}>🚀</div>
                <p style={styles.emptyText}>Initialize neural interface by speaking</p>
              </div>
            ) : (
              <>
                {finalMessages.map((message, index) => (
                  <Message
                    key={index}
                    type={message.type}
                    text={message.text}
                    timestamp={message.timestamp}
                    isPartial={false}
                  />
                ))}
                {currentSpeaking && (
                  <Message
                    key="current-speaking"
                    type={currentSpeaking.type}
                    text={currentSpeaking.text}
                    timestamp={currentSpeaking.timestamp}
                    isPartial={true}
                  />
                )}
              </>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        <div style={styles.controlsSection}>
          <VoiceAssistantControlBar />
        </div>
      </div>
    </>
  );
};

export default AvatarVoiceAgent;
