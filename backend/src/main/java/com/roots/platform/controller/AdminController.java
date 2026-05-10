package com.roots.platform.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final com.roots.platform.repository.FarmerProfileRepository farmerProfileRepository;
    private final com.roots.platform.repository.OrderRepository orderRepository;
    private final com.roots.platform.repository.SupportLedgerRepository supportLedgerRepository;

    @GetMapping("/pilot-stats")
    public ResponseEntity<?> getPilotStats() {
        long activeFarmers = farmerProfileRepository.count();
        double revenue = orderRepository.findAll().stream()
                .mapToDouble(o -> o.getTotalAmount().doubleValue())
                .sum();
        double supportFund = supportLedgerRepository.findAll().stream()
                .mapToDouble(l -> l.getAmount().doubleValue())
                .sum();

        return ResponseEntity.ok(Map.of(
            "activeFarmers", activeFarmers,
            "pendingVerifications", 2, // Static for pilot
            "revenueInr", revenue,
            "serviceUptime", "99.9%",
            "topProducts", List.of("Sona Masuri Rice", "Desi Cow Ghee", "Groundnut Oil"),
            "supportFundInr", supportFund
        ));
    }
}
