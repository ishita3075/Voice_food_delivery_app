package com.voicefood.service;

import com.voicefood.dto.ParsedOrderItem;
import com.voicefood.model.MenuItem;
import com.voicefood.repository.MenuItemRepository;
import org.springframework.stereotype.Service;
import lombok.RequiredArgsConstructor;

import java.util.*;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
@RequiredArgsConstructor
public class TranscriptParserService {
    
    private final MenuItemRepository menuItemRepository;
    
    // Number words to digits mapping
    private static final Map<String, Integer> NUMBER_WORDS = Map.of(
        "one", 1, "two", 2, "three", 3, "four", 4, "five", 5,
        "six", 6, "seven", 7, "eight", 8, "nine", 9, "ten", 10
    );
    
    public List<ParsedOrderItem> parseTranscript(String transcript) {
        List<ParsedOrderItem> parsedItems = new ArrayList<>();
        List<MenuItem> allMenuItems = menuItemRepository.findByIsAvailableTrue();
        
        String lowerTranscript = transcript.toLowerCase();
        
        // Pattern: (number) (item name) (optional: with/without modifiers)
        for (MenuItem menuItem : allMenuItems) {
            String itemNameLower = menuItem.getName().toLowerCase();
            
            // Try to find mentions of this item
            Pattern pattern = Pattern.compile(
                "(one|two|three|four|five|six|seven|eight|nine|ten|\\d+)\\s+" + 
                Pattern.quote(itemNameLower) + "s?" +
                "(?:\\s+(with|without)\\s+([^,\\.and]+))?",
                Pattern.CASE_INSENSITIVE
            );
            
            Matcher matcher = pattern.matcher(lowerTranscript);
            
            while (matcher.find()) {
                String quantityStr = matcher.group(1);
                Integer quantity = NUMBER_WORDS.getOrDefault(quantityStr, 
                    tryParseInt(quantityStr, 1));
                
                String modifier = matcher.group(2); // "with" or "without"
                String modifierText = matcher.group(3); // what comes after
                
                String notes = null;
                if (modifier != null && modifierText != null) {
                    notes = modifier + " " + modifierText.trim();
                }
                
                parsedItems.add(new ParsedOrderItem(
                    menuItem.getId(),
                    menuItem.getName(),
                    quantity,
                    notes,
                    menuItem.getPrice()
                ));
            }
        }
        
        return parsedItems;
    }
    
    private Integer tryParseInt(String str, Integer defaultValue) {
        try {
            return Integer.parseInt(str);
        } catch (NumberFormatException e) {
            return defaultValue;
        }
    }
}
