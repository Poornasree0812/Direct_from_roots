package com.roots.platform.controller;

import com.roots.platform.service.SustainabilityService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.Map;

@RestController
@RequestMapping("/api/impact")
@RequiredArgsConstructor
public class ImpactController {

    private final SustainabilityService sustainabilityService;

    @GetMapping("/stats")
    public Map<String, Object> getGlobalStats() {
        return sustainabilityService.getGlobalImpactStats();
    }
}
