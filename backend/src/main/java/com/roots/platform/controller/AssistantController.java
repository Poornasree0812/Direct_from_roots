package com.roots.platform.controller;

import com.roots.platform.service.AssistantIntelligenceService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/ai")
@RequiredArgsConstructor
public class AssistantController {

    private final AssistantIntelligenceService intelligenceService;

    @GetMapping("/chat")
    public Map<String, String> chat(@RequestParam String message) {
        String response = intelligenceService.processQuery(message);
        return Map.of("reply", response);
    }

    @GetMapping("/farmer-insights")
    public List<Map<String, Object>> getFarmerInsights() {
        return Arrays.asList(
            createInsight("fi1", "CROP", "Monsoon Special: Rice", "Demand for organic Sona Masuri is up by 30%.", 95),
            createInsight("fi2", "MARKET", "Price Pulse", "Vegetable prices in Hyderabad are rising. Good time to harvest.", 88),
            createInsight("fi3", "SUSTAINABILITY", "Soil Health", "Crop rotation with Legumes recommended for this field.", 82)
        );
    }

    @GetMapping("/customer-picks")
    public List<Map<String, Object>> getCustomerPicks() {
        return Arrays.asList(
            createPick("c1", "Seasonal Pick", "Juicy Alphonsos arriving from nearby farms.", "🥭"),
            createPick("c2", "Carbon Saver", "This farm is using 100% solar irrigation.", "☀️")
        );
    }

    private Map<String, Object> createInsight(String id, String type, String title, String description, int score) {
        Map<String, Object> insight = new HashMap<>();
        insight.put("id", id);
        insight.put("type", type);
        insight.put("title", title);
        insight.put("description", description);
        insight.put("score", score);
        return insight;
    }

    private Map<String, Object> createPick(String id, String title, String description, String icon) {
        Map<String, Object> pick = new HashMap<>();
        pick.put("id", id);
        pick.put("title", title);
        pick.put("description", description);
        pick.put("icon", icon);
        return pick;
    }
}
