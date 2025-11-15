import React, { useState, useRef } from 'react';
import AgoraRTC from 'agora-rtc-sdk-ng';
import { AGORA_CONFIG } from '../config/agora';
import { orderAPI } from '../services/api';
import './VoiceOrderControl.css';

const VoiceOrderControl = ({ onOrderParsed, onError }) => {
  const [status, setStatus] = useState('idle'); // idle, listening, processing
  const [errorMsg, setErrorMsg] = useState('');
  const clientRef = useRef(null);
  const localAudioTrackRef = useRef(null);

  const startVoiceOrder = async () => {
    try {
      setErrorMsg('');
      setStatus('listening');

      // Check if Agora APP ID is configured
      if (!AGORA_CONFIG.appId) {
        throw new Error('Agora APP ID not configured. Please add it to .env file.');
      }

      // Initialize Agora client
      const client = AgoraRTC.createClient({ mode: 'rtc', codec: 'vp8' });
      clientRef.current = client;

      // Join channel
      await client.join(
        AGORA_CONFIG.appId,
        AGORA_CONFIG.channel,
        AGORA_CONFIG.token,
        null
      );

      // Create and publish local audio track
      const localAudioTrack = await AgoraRTC.createMicrophoneAudioTrack();
      localAudioTrackRef.current = localAudioTrack;
      
      await client.publish([localAudioTrack]);

      console.log('Voice recording started');
    } catch (error) {
      console.error('Error starting voice order:', error);
      
      if (error.name === 'NotAllowedError' || error.code === 'PERMISSION_DENIED') {
        setErrorMsg('Microphone permission denied. Please enable microphone access and try again, or type your order manually.');
      } else {
        setErrorMsg(`Error: ${error.message}`);
      }
      
      setStatus('idle');
      onError && onError(error);
    }
  };

  const stopVoiceOrder = async () => {
    try {
      setStatus('processing');

      // Stop and close local audio track
      if (localAudioTrackRef.current) {
        localAudioTrackRef.current.stop();
        localAudioTrackRef.current.close();
        localAudioTrackRef.current = null;
      }

      // Leave channel
      if (clientRef.current) {
        await clientRef.current.leave();
        clientRef.current = null;
      }

      console.log('Voice recording stopped');

      // Simulate sending audio to backend
      // In production, you would send actual audio data or recording reference
      // For now, we trigger the mock STT by sending a dummy transcript request
      const response = await orderAPI.parseTranscript('mock audio data');
      
      onOrderParsed && onOrderParsed(response.data);
      setStatus('idle');
    } catch (error) {
      console.error('Error stopping voice order:', error);
      setErrorMsg(`Error processing voice: ${error.message}`);
      setStatus('idle');
      onError && onError(error);
    }
  };

  const cancelVoiceOrder = async () => {
    try {
      // Clean up Agora resources
      if (localAudioTrackRef.current) {
        localAudioTrackRef.current.stop();
        localAudioTrackRef.current.close();
        localAudioTrackRef.current = null;
      }

      if (clientRef.current) {
        await clientRef.current.leave();
        clientRef.current = null;
      }

      setStatus('idle');
      setErrorMsg('');
    } catch (error) {
      console.error('Error canceling voice order:', error);
      setStatus('idle');
    }
  };

  return (
    <div className="voice-order-control">
      {errorMsg && (
        <div className="error-message">
          {errorMsg}
        </div>
      )}

      {status === 'idle' && (
        <button 
          className="btn btn-primary btn-large"
          onClick={startVoiceOrder}
        >
          🎤 Start Voice Order
        </button>
      )}

      {status === 'listening' && (
        <div className="listening-container">
          <div className="listening-animation">
            <div className="pulse"></div>
            <div className="microphone-icon">🎤</div>
          </div>
          <p className="status-text">Listening... Speak your order</p>
          <div className="button-group">
            <button 
              className="btn btn-success"
              onClick={stopVoiceOrder}
            >
              Stop & Process
            </button>
            <button 
              className="btn btn-secondary"
              onClick={cancelVoiceOrder}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {status === 'processing' && (
        <div className="processing-container">
          <div className="spinner"></div>
          <p className="status-text">Processing your voice...</p>
        </div>
      )}
    </div>
  );
};

export default VoiceOrderControl;
