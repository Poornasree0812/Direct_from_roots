package com.roots.platform.entity;

import jakarta.persistence.*;
import lombok.*;
import java.util.UUID;

@Entity
@Table(name = "farmer_profiles")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class FarmerProfile {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID id;

    private String farmName;
    private String farmLocation;
    private String bio;
    private String profileImageUrl;
    private Double trustScore;
    
    // For PostGIS integration in future, using Double for now
    private Double latitude;
    private Double longitude;
    private Double deliveryRadiusKm;

    @OneToOne
    @JoinColumn(name = "user_id")
    private User user;
}
