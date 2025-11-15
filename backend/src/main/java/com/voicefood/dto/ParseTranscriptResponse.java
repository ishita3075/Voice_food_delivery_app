package com.voicefood.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ParseTranscriptResponse {
    private List<ParsedOrderItem> items;
    private Double totalAmount;
}
