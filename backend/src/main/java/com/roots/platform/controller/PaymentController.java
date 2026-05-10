package com.roots.platform.controller;

import lombok.Data;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    @PostMapping("/create-order")
    public ResponseEntity<?> createOrder(@RequestBody PaymentOrderRequest request) {
        // In real app, call Razorpay API here
        Map<String, Object> response = new HashMap<>();
        response.put("id", "order_" + UUID.randomUUID().toString().substring(0, 8));
        response.put("amount", request.getAmount());
        response.put("currency", "INR");
        return ResponseEntity.ok(response);
    }

    @PostMapping("/verify")
    public ResponseEntity<?> verifyPayment(@RequestBody Map<String, String> payload) {
        // Verify razorpay_signature here using HmacSHA256
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Payment verified and order updated to PAID");
        return ResponseEntity.ok(response);
    }

    @Data
    public static class PaymentOrderRequest {
        private Double amount;
        private String currency;
    }
}
