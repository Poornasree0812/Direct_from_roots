package com.roots.platform.controller;

import com.roots.platform.entity.FarmerProfile;
import com.roots.platform.repository.FarmerProfileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/farmer")
@RequiredArgsConstructor
public class FarmerController {

    private final FarmerProfileRepository farmerProfileRepository;

    @GetMapping("/profile")
    public ResponseEntity<FarmerProfile> getProfile() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return ResponseEntity.ok(farmerProfileRepository.findByUserEmail(email).orElse(null));
    }

    @PostMapping("/profile")
    public ResponseEntity<FarmerProfile> updateProfile(@RequestBody FarmerProfile profile) {
        // Logic to update or create profile
        return ResponseEntity.ok(farmerProfileRepository.save(profile));
    }
}
