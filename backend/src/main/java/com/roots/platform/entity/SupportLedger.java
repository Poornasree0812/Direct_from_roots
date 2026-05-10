package com.roots.platform.entity;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "support_ledger")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class SupportLedger {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID id;

    @ManyToOne
    @JoinColumn(name = "farmer_id")
    private User farmer;

    private BigDecimal amount;
    
    @Enumerated(EnumType.STRING)
    private TransactionType type;
    
    private String reason;
    private LocalDateTime createdAt;

    public enum TransactionType {
        PLATFORM_SHARE, COMPENSATION, ADJUSTMENT
    }

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }
}
