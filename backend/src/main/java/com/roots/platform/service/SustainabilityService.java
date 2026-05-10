package com.roots.platform.service;

import com.roots.platform.repository.OrderRepository;
import com.roots.platform.repository.FarmerProfileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class SustainabilityService {

    private final OrderRepository orderRepository;
    private final FarmerProfileRepository farmerProfileRepository;

    public Map<String, Object> getGlobalImpactStats() {
        long farmerCount = farmerProfileRepository.count();
        long totalOrders = orderRepository.count();
        
        // Simplified sustainability heuristics for the pilot
        // In a real scenario, these would be weighted based on product types
        double waterSavedPerOrder = 15.5; // Average liters saved by local/organic sourcing
        double carbonReducedPerOrder = 2.4; // Average kg reduced by shorter food miles
        
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalFarmers", farmerCount);
        stats.put("totalOrdersProcessed", totalOrders);
        stats.put("waterSavedLitres", totalOrders * waterSavedPerOrder);
        stats.put("carbonSavedKg", totalOrders * carbonReducedPerOrder);
        stats.put("organicContributionPercentage", 92); // Base pilot target
        
        return stats;
    }
}
