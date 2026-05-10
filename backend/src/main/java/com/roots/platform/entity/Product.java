package com.roots.platform.entity;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "products")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID id;

    private String name;
    private String category;
    private BigDecimal pricePerUnit;
    private String unit;
    private BigDecimal stockQuantity;
    @Column(nullable = false, columnDefinition = "boolean default true")
    private boolean isOrganic;
    private String imageUrl;
    
    // Pilot specific fields
    private Double rating;
    private Integer reviewCount;
    @Column(nullable = false, columnDefinition = "boolean default true")
    private boolean isVerified;
    private Double deliveryRadiusKm;

    @ManyToOne
    @JoinColumn(name = "farmer_id")
    private FarmerProfile farmer;

    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }
}
