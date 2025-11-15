package com.voicefood.controller;

import com.voicefood.model.MenuItem;
import com.voicefood.repository.MenuItemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/menu")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class MenuController {
    
    private final MenuItemRepository menuItemRepository;
    
    @GetMapping
    public ResponseEntity<List<MenuItem>> getMenu() {
        List<MenuItem> menuItems = menuItemRepository.findByIsAvailableTrue();
        return ResponseEntity.ok(menuItems);
    }
}
