package com.roots.platform.controller;

import com.roots.platform.entity.User;
import com.roots.platform.service.AuthService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        return ResponseEntity.ok(authService.register(
            request.getEmail(), 
            request.getPassword(), 
            request.getFullName(), 
            request.getRole()
        ));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.authenticate(request.getEmail(), request.getPassword()));
    }

    @Data
    public static class RegisterRequest {
        private String email;
        private String password;
        private String fullName;
        private User.Role role;
    }

    @Data
    public static class LoginRequest {
        private String email;
        private String password;
    }
}
