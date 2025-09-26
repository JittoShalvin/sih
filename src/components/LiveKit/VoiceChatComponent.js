import React, { useState, useEffect, useCallback } from 'react';
import { LiveKitRoom, GridLayout, ParticipantTile, useTracks } from '@livekit/components-react';
import { Track } from 'livekit-client';
import '@livekit/components-styles';

const VoiceChatComponent = ({ agentName, onDisconnect }) => {
  const [token, setToken] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [connected, setConnected] = useState(false);
  const [roomName, setRoomName] = useState('');

  const fetchToken = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      const userName = `User-${Date.now()}`;
      const room = `agent-${agentName}-${Date.now()}`;
      setRoomName(room);

      const response = await fetch(
        `/api/getToken?name=${encodeURIComponent(userName)}&room=${encodeURIComponent(room)}`,
        {
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
          }
        }
      );

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      const tokenString = data.token || data;
      
      if (!tokenString || typeof tokenString !== 'string') {
        throw new Error('Invalid token received from server');
      }

      setToken(tokenString);
      
    } catch (error) {
      console.error('Token fetch error:', error);
      setError(error.message || 'Failed to connect to voice chat');
    } finally {
      setLoading(false);
    }
  }, [agentName]);

  useEffect(() => {
    fetchToken();
  }, [fetchToken]);

  const handleDisconnected = useCallback(() => {
    setConnected(false);
    onDisconnect();
  }, [onDisconnect]);

  const handleRetry = useCallback(() => {
    fetchToken();
  }, [fetchToken]);

  if (loading) {
    return (
      <div className="voice-chat-loading">
        <div className="loading-spinner"></div>
        <h3>Connecting to {agentName}...</h3>
        <p>Please wait while we establish the connection.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="voice-chat-error">
        <h3>Connection Failed</h3>
        <p>{error}</p>
        <div className="error-buttons">
          <button onClick={handleRetry}>Try Again</button>
          <button onClick={handleDisconnected}>Go Back</button>
        </div>
      </div>
    );
  }

  if (!token) {
    return (
      <div className="voice-chat-error">
        <h3>Invalid Token</h3>
        <p>Unable to establish connection</p>
        <button onClick={handleDisconnected}>Go Back</button>
      </div>
    );
  }

  return (
    <div className="voice-chat-container">
      <div className="voice-chat-header">
        <h2>Learning with {agentName}</h2>
        <div className="connection-info">
          <span className={`status ${connected ? 'connected' : 'connecting'}`}>
            {connected ? 'Connected' : 'Connecting...'}
          </span>
          <span className="room-info">Room: {roomName}</span>
        </div>
        <button onClick={handleDisconnected} className="disconnect-btn">
          End Session
        </button>
      </div>

      <LiveKitRoom
        token={token}
        serverUrl={import.meta.env.VITE_LIVEKIT_URL}
        connect={true}
        onConnected={() => {
          console.log('Connected to LiveKit room');
          setConnected(true);
        }}
        onDisconnected={handleDisconnected}
        onError={(error) => {
          console.error('LiveKit connection error:', error);
          setError(`Connection error: ${error.message}`);
          setConnected(false);
        }}
      >
        <VoiceInterface agentName={agentName} />
      </LiveKitRoom>
    </div>
  );
};

const VoiceInterface = ({ agentName }) => {
  const tracks = useTracks(
    [
      { source: Track.Source.Camera, withPlaceholder: true },
      { source: Track.Source.Microphone, withPlaceholder: false },
    ],
    { onlySubscribed: false },
  );

  return (
    <div className="voice-interface">
      <div className="session-info">
        <h3>Voice Learning Session Active</h3>
        <p>Your AI tutor <strong>{agentName}</strong> is ready to help you learn.</p>
      </div>

      <div className="participants-grid">
        <GridLayout tracks={tracks}>
          <ParticipantTile />
        </GridLayout>
      </div>

      <div className="tips">
        <h4>Tips for a great session:</h4>
        <ul>
          <li>Speak clearly and at a natural pace</li>
          <li>Ask questions to clarify concepts</li>
          <li>Stay focused on your learning objectives</li>
        </ul>
      </div>
    </div>
  );
};

export default VoiceChatComponent;
