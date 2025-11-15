package com.voicefood.service;

import org.springframework.stereotype.Service;
import java.util.Arrays;
import java.util.List;
import java.util.Random;

@Service
public class MockSpeechToTextService implements SpeechToTextService {
    
    private final Random random = new Random();
    
    // Sample transcripts for mock STT
    private final List<String> sampleTranscripts = Arrays.asList(
        "one Margherita pizza without onion and two cokes",
        "I want two burgers with extra cheese and one fries",
        "three pepperoni pizzas and one salad please",
        "one pasta with no garlic and two lemonades",
        "two chicken sandwiches and one iced tea"
    );
    
    @Override
    public String transcribe(Object audioData) {
        // Mock implementation - returns a random sample transcript
        // In production, this would call a real STT API (Google Speech-to-Text, AWS Transcribe, etc.)
        return sampleTranscripts.get(random.nextInt(sampleTranscripts.size()));
    }
}
