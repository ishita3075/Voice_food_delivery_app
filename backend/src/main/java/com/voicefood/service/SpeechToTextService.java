package com.voicefood.service;

public interface SpeechToTextService {
    /**
     * Transcribe audio to text.
     * This is designed to be extensible - can be replaced with real STT provider later.
     * 
     * @param audioData Mock audio data or reference
     * @return Transcribed text
     */
    String transcribe(Object audioData);
}
