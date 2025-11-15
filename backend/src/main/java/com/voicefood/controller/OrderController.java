package com.voicefood.controller;

import com.voicefood.dto.CreateOrderRequest;
import com.voicefood.dto.ParseTranscriptRequest;
import com.voicefood.dto.ParseTranscriptResponse;
import com.voicefood.model.Order;
import com.voicefood.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/order")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class OrderController {
    
    private final OrderService orderService;
    
    @PostMapping("/parse")
    public ResponseEntity<ParseTranscriptResponse> parseTranscript(
            @RequestBody ParseTranscriptRequest request) {
        ParseTranscriptResponse response = orderService.parseTranscript(request.getTranscript());
        return ResponseEntity.ok(response);
    }
    
    @PostMapping
    public ResponseEntity<Order> createOrder(@RequestBody CreateOrderRequest request) {
        Order order = orderService.createOrder(request);
        return ResponseEntity.ok(order);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Order> getOrder(@PathVariable Long id) {
        Order order = orderService.getOrder(id);
        return ResponseEntity.ok(order);
    }
    
    @GetMapping("s")
    public ResponseEntity<List<Order>> getAllOrders() {
        List<Order> orders = orderService.getAllOrders();
        return ResponseEntity.ok(orders);
    }
}
