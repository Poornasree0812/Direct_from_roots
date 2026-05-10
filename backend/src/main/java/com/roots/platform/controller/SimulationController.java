package com.roots.platform.controller;

import com.roots.platform.service.DataSeedingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/simulation")
@RequiredArgsConstructor
public class SimulationController {

    private final DataSeedingService dataSeedingService;

    @PostMapping("/seed")
    public ResponseEntity<?> seedData() {
        try {
            dataSeedingService.seedPilotData();
            return ResponseEntity.ok(Map.of("message", "Pilot data seeded successfully. Database ready for dry-run."));
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of("error", e.getMessage()));
        }
    }
}
