package com.voicefood.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ParsedOrderItem {
    private Long menuItemId;
    private String name;
    private Integer quantity;
    private String notes;
    private Double price;
}
