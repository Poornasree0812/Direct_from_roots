package com.roots.platform.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.HashMap;
import java.util.Map;
import java.util.Date;

@RestController
@RequestMapping("/api")
public class HealthController {

    @GetMapping("/health")
    public Map<String, Object> health() {
        Map<String, Object> response = new HashMap<>();
        response.put("status", "healthy");
        response.put("runtime", "Java 17 / Spring Boot 3");
        response.put("timestamp", new Date());
        
        Map<String, String> services = new HashMap<>();
        services.put("ai", "operational");
        services.put("payments", "ready");
        services.put("database", "connected");
        
        response.put("services", services);
        return response;
    }
}
