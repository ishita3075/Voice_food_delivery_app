// Agora configuration
export const AGORA_CONFIG = {
  appId: process.env.REACT_APP_AGORA_APP_ID || '',
  channel: 'voice-order-channel',
  token: null // For development, using null. In production, generate token from server
};

export const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080/api';
