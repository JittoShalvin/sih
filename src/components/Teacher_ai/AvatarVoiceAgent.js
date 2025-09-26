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
      marginBottom: '1rem',
      opacity: isPartial ? 0.7 : 1,
      animation: isPartial ? 'pulse 1.5s infinite' : 'fadeIn 0.3s ease-in'
    },
    messageBubble: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '0.75rem',
      maxWidth: '100%',
      flexDirection: type === 'user' ? 'row-reverse' : 'row'
    },
    messageAvatar: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '1.2rem',
      flexShrink: 0,
      background: type === 'user' 
        ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
        : 'linear-gradient(135deg, #4ecdc4 0%, #44a08d 100%)',
      color: 'white',
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      border: '2px solid white'
    },
    messageContent: {
      background: type === 'user' 
        ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
        : 'white',
      color: type === 'user' ? 'white' : '#2d3748',
      padding: '1rem 1.25rem',
      borderRadius: type === 'user' ? '20px 20px 5px 20px' : '20px 20px 20px 5px',
      boxShadow: type === 'user' 
        ? '0 8px 25px rgba(102, 126, 234, 0.25)'
        : '0 8px 25px rgba(0, 0, 0, 0.1)',
      maxWidth: '350px',
      border: type === 'agent' ? '1px solid #e2e8f0' : 'none',
      position: 'relative'
    },
    messageText: {
      fontSize: '0.95rem',
      lineHeight: 1.5,
      marginBottom: '0.5rem',
      margin: '0 0 0.5rem 0',
      color: 'inherit',
      wordWrap: 'break-word'
    },
    messageTime: {
      fontSize: '0.75rem',
      opacity: 0.7,
      textAlign: type === 'user' ? 'right' : 'left',
      margin: 0,
      color: 'inherit'
    },
    partialIndicator: {
      display: 'inline-block',
      width: '8px',
      height: '8px',
      borderRadius: '50%',
      backgroundColor: 'currentColor',
      marginLeft: '0.5rem',
      animation: 'blink 1s infinite'
    }
  };

  return (
    <div style={styles.messageContainer}>
      <div style={styles.messageBubble}>
        <div style={styles.messageAvatar}>
          {type === "agent" ? "🤖" : "👤"}
        </div>
        <div style={styles.messageContent}>
          <div style={styles.messageText}>
            {text}
            {isPartial && <span style={styles.partialIndicator}></span>}
          </div>
          <div style={styles.messageTime}>
            {formatTime(timestamp || Date.now())}
            {isPartial && <span style={{marginLeft: '0.5rem', fontStyle: 'italic'}}>typing...</span>}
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
    // 🎯 FIXED: Main container now has proper scrolling
    voiceChatContainer: {
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
      position: 'relative',
      overflowY: 'auto', // ✅ Added scrolling capability
      overflowX: 'hidden' // ✅ Prevent horizontal overflow
    },
    
    // 🎯 FIXED: Video section is now flexible
    videoSection: {
      padding: '1.5rem',
      textAlign: 'center',
      background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
      borderBottom: '1px solid #e2e8f0',
      flexShrink: 0 // ✅ Prevents shrinking when content overflows
    },
    videoContainer: {
      borderRadius: '20px',
      overflow: 'hidden',
      maxWidth: '300px',
      margin: '0 auto',
      boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
    },
    avatarPlaceholder: {
      padding: '2rem'
    },
    aiAvatar: {
      marginBottom: '1.5rem',
      display: 'flex',
      justifyContent: 'center',
      position: 'relative'
    },
    avatarRing: {
      width: '100px',
      height: '100px',
      border: '4px solid transparent',
      borderImage: 'linear-gradient(135deg, #667eea, #4ecdc4) 1',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      animation: 'rotate 15s linear infinite',
      position: 'relative',
      background: 'linear-gradient(135deg, #4ecdc4 0%, #44a08d 100%)',
      boxShadow: '0 10px 30px rgba(78, 205, 196, 0.3)'
    },
    avatarCore: {
      fontSize: '2.5rem',
      animation: 'float 3s ease-in-out infinite'
    },
    avatarPulse: {
      position: 'absolute',
      width: '120px',
      height: '120px',
      border: '2px solid rgba(78, 205, 196, 0.3)',
      borderRadius: '50%',
      animation: 'pulse 2s infinite'
    },
    avatarTitle: {
      margin: '0 0 0.5rem 0',
      fontSize: '1.4rem',
      fontWeight: 700,
      color: '#2d3748',
      background: 'linear-gradient(135deg, #667eea, #4ecdc4)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    avatarSubtitle: {
      margin: 0,
      color: '#718096',
      fontSize: '1rem',
      fontWeight: 500
    },
    
    // 🎯 FIXED: Visualizer section is flexible
    visualizerSection: {
      padding: '1.5rem',
      background: 'white',
      borderBottom: '1px solid #e2e8f0',
      flexShrink: 0 // ✅ Prevents shrinking
    },
    visualizerContainer: {
      display: 'flex',
      justifyContent: 'center',
      marginBottom: '1.5rem',
      height: '80px',
      alignItems: 'center',
      background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
      borderRadius: '15px',
      padding: '1rem',
      boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.1)'
    },
    voiceStatus: {
      textAlign: 'center'
    },
    statusText: {
      fontWeight: 700,
      padding: '0.75rem 1.5rem',
      borderRadius: '25px',
      fontSize: '1rem',
      background: state === 'listening' ? 'linear-gradient(135deg, #dcfce7, #bbf7d0)' : 
                  state === 'thinking' ? 'linear-gradient(135deg, #fef3c7, #fde68a)' : 
                  state === 'speaking' ? 'linear-gradient(135deg, #dbeafe, #bfdbfe)' : 
                  'linear-gradient(135deg, #f1f5f9, #e2e8f0)',
      color: state === 'listening' ? '#166534' : 
             state === 'thinking' ? '#92400e' : 
             state === 'speaking' ? '#1e40af' : '#475569',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      border: '1px solid rgba(255,255,255,0.5)',
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    },
    
    // 🎯 FIXED: Messages section with better height management
    messagesSection: {
      flex: 1, // ✅ Takes remaining space
      overflowY: 'auto', // ✅ Scrollable when content overflows
      padding: '1.5rem',
      background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
      minHeight: '200px', // ✅ Reduced minimum height
      // Removed maxHeight to allow full expansion
    },
    messagesContainer: {
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem'
    },
    messagesHeader: {
      textAlign: 'center',
      marginBottom: '1rem',
      padding: '1rem',
      background: 'rgba(255,255,255,0.7)',
      borderRadius: '15px',
      backdropFilter: 'blur(10px)'
    },
    messagesTitle: {
      margin: 0,
      fontSize: '1.1rem',
      fontWeight: 600,
      color: '#4a5568',
      textTransform: 'uppercase',
      letterSpacing: '1px'
    },
    
    // 🎯 FIXED: Controls section is sticky
    controlsSection: {
      padding: '1.5rem',
      background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
      borderTop: '1px solid #e2e8f0',
      boxShadow: '0 -4px 20px rgba(0,0,0,0.1)',
      flexShrink: 0 // ✅ Always visible at bottom
    },
    emptyState: {
      textAlign: 'center',
      padding: '3rem',
      color: '#718096'
    },
    emptyIcon: {
      fontSize: '3rem',
      marginBottom: '1rem',
      opacity: 0.5
    },
    emptyText: {
      fontSize: '1.1rem',
      fontWeight: 500
    },
    
    // 🎯 NEW: Scroll indicator for better UX
    scrollIndicator: {
      position: 'sticky',
      top: 0,
      zIndex: 10,
      background: 'rgba(255, 255, 255, 0.9)',
      backdropFilter: 'blur(10px)',
      padding: '0.5rem',
      textAlign: 'center',
      fontSize: '0.85rem',
      color: '#718096',
      borderBottom: '1px solid rgba(0,0,0,0.1)'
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

    // Track current speaking for real-time display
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
      case 'listening': return '👂 Listening...';
      case 'thinking': return '🤔 Processing...';
      case 'speaking': return '🗣️ Speaking...';
      default: return '💬 Ready to chat';
    }
  };

  // Filter out partial messages from the main list since we show them separately
  const finalMessages = messages.filter(m => m.final !== false);

  return (
    <>
      <style>
        {`
          @keyframes rotate {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-8px); }
          }
          @keyframes pulse {
            0% { transform: scale(1); opacity: 0.8; }
            50% { transform: scale(1.05); opacity: 1; }
            100% { transform: scale(1); opacity: 0.8; }
          }
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes blink {
            0%, 50% { opacity: 1; }
            51%, 100% { opacity: 0; }
          }
          
          /* 🎯 NEW: Custom scrollbar styling */
          .voiceChatContainer::-webkit-scrollbar {
            width: 8px;
          }
          .voiceChatContainer::-webkit-scrollbar-track {
            background: rgba(0,0,0,0.05);
            border-radius: 10px;
          }
          .voiceChatContainer::-webkit-scrollbar-thumb {
            background: linear-gradient(135deg, #667eea, #4ecdc4);
            border-radius: 10px;
          }
          .voiceChatContainer::-webkit-scrollbar-thumb:hover {
            background: linear-gradient(135deg, #5a67d8, #38b2ac);
          }
          
          @media (max-width: 768px) {
            .message-content {
              max-width: 280px !important;
            }
          }
        `}
      </style>
      
      {/* 🎯 FIXED: Added className for custom scrollbar */}
      <div style={styles.voiceChatContainer} className="voiceChatContainer">
        
        {/* 🎯 NEW: Scroll indicator */}
        <div style={styles.scrollIndicator}>
          ↕️ Scroll to see all content
        </div>
        
        {/* Video/Avatar Section */}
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
              <h4 style={styles.avatarTitle}>AI Concierge</h4>
              <p style={styles.avatarSubtitle}>Ready to assist you</p>
            </div>
          )}
        </div>

        {/* Audio Visualizer */}
        <div style={styles.visualizerSection}>
          <div style={styles.visualizerContainer}>
            <BarVisualizer 
              state={state} 
              barCount={25} 
              trackRef={audioTrack}
            />
          </div>
          <div style={styles.voiceStatus}>
            <span style={styles.statusText}>
              {getStatusText()}
            </span>
          </div>
        </div>

        {/* Messages Section */}
        <div style={styles.messagesSection}>
          <div style={styles.messagesHeader}>
            <h5 style={styles.messagesTitle}>Conversation</h5>
          </div>
          <div style={styles.messagesContainer}>
            {finalMessages.length === 0 && !currentSpeaking ? (
              <div style={styles.emptyState}>
                <div style={styles.emptyIcon}>💬</div>
                <p style={styles.emptyText}>Start speaking to begin the conversation</p>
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

        {/* Controls */}
        <div style={styles.controlsSection}>
          <VoiceAssistantControlBar />
        </div>
      </div>
    </>
  );
};

export default AvatarVoiceAgent;
