package com.roots.platform.repository;

import com.roots.platform.entity.FarmerProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
import java.util.UUID;

public interface FarmerProfileRepository extends JpaRepository<FarmerProfile, UUID> {
    Optional<FarmerProfile> findByUserEmail(String email);
    Optional<FarmerProfile> findByUserId(UUID userId);
}
