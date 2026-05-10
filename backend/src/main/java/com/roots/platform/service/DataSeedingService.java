package com.roots.platform.service;

import com.roots.platform.entity.User;
import com.roots.platform.entity.FarmerProfile;
import com.roots.platform.entity.Product;
import com.roots.platform.repository.UserRepository;
import com.roots.platform.repository.FarmerProfileRepository;
import com.roots.platform.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.Arrays;

@Service
@RequiredArgsConstructor
public class DataSeedingService {
    private final UserRepository userRepository;
    private final FarmerProfileRepository farmerProfileRepository;
    private final ProductRepository productRepository;
    private final PasswordEncoder passwordEncoder;

    @Transactional
    public void seedPilotData() {
        if (userRepository.count() > 0) return;

        // 1. Create Pilot Farmers
        User farmerUser = User.builder()
                .email("farmer.ram@example.com")
                .passwordHash(passwordEncoder.encode("pilot2026"))
                .fullName("Farmer Ram")
                .role(User.Role.FARMER)
                .build();
        userRepository.save(farmerUser);

        FarmerProfile ramProfile = FarmerProfile.builder()
                .user(farmerUser)
                .farmName("Ram's Organic Acres")
                .farmLocation("Medak Region, Telangana")
                .latitude(17.3850)
                .longitude(78.4867)
                .deliveryRadiusKm(25.0)
                .bio("Traditional farmer focused on heritage seeds and natural composting.")
                .trustScore(4.9)
                .build();
        farmerProfileRepository.save(ramProfile);

        // 2. Seed Products
        Product p1 = Product.builder()
                .name("Sona Masuri Rice (Unpolished)")
                .category("Grains")
                .pricePerUnit(new BigDecimal("75.00"))
                .unit("kg")
                .stockQuantity(new BigDecimal("500"))
                .isOrganic(true)
                .isVerified(true)
                .rating(4.8)
                .reviewCount(24)
                .deliveryRadiusKm(25.0)
                .farmer(ramProfile)
                .imageUrl("https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=400")
                .build();

        Product p2 = Product.builder()
                .name("Cold Pressed Groundnut Oil")
                .category("Oils")
                .pricePerUnit(new BigDecimal("210.00"))
                .unit("liter")
                .stockQuantity(new BigDecimal("100"))
                .isOrganic(true)
                .isVerified(true)
                .rating(4.9)
                .reviewCount(12)
                .deliveryRadiusKm(25.0)
                .farmer(ramProfile)
                .imageUrl("https://images.unsplash.com/photo-1474979266404-7eaacabc88c5?q=80&w=400")
                .build();

        Product p3 = Product.builder()
                .name("A2 Desi Cow Ghee")
                .category("Dairy")
                .pricePerUnit(new BigDecimal("1200.00"))
                .unit("kg")
                .stockQuantity(new BigDecimal("50"))
                .isOrganic(true)
                .isVerified(true)
                .rating(5.0)
                .reviewCount(42)
                .deliveryRadiusKm(50.0)
                .farmer(ramProfile)
                .imageUrl("https://images.unsplash.com/photo-1589114471223-dec0d8d572c6?q=80&w=400")
                .build();

        productRepository.saveAll(Arrays.asList(p1, p2, p3));

        // 3. Create Pilot Customer
        User customerUser = User.builder()
                .email("pilot.tester@example.com")
                .passwordHash(passwordEncoder.encode("pilot2026"))
                .fullName("Pilot Tester")
                .role(User.Role.CUSTOMER)
                .build();
        userRepository.save(customerUser);
    }
}
