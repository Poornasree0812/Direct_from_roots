package com.roots.platform.controller;

import com.roots.platform.entity.SupportLedger;
import com.roots.platform.entity.User;
import com.roots.platform.repository.SupportLedgerRepository;
import com.roots.platform.repository.UserRepository;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/support-ledger")
@RequiredArgsConstructor
public class SupportLedgerController {

    private final SupportLedgerRepository supportLedgerRepository;
    private final UserRepository userRepository;

    @GetMapping
    public ResponseEntity<LedgerResponse> getMyLedger() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email).orElseThrow();
        
        List<SupportLedger> history = supportLedgerRepository.findByFarmerId(user.getId());
        BigDecimal balance = history.stream()
                .map(SupportLedger::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        
        LedgerResponse response = new LedgerResponse();
        response.setBalance(balance);
        response.setRecentTransfers(history);
        
        return ResponseEntity.ok(response);
    }

    @Data
    public static class LedgerResponse {
        private BigDecimal balance;
        private List<SupportLedger> recentTransfers;
    }
}
