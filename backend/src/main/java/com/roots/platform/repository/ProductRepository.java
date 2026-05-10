package com.roots.platform.repository;

import com.roots.platform.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.UUID;

public interface ProductRepository extends JpaRepository<Product, UUID> {
    List<Product> findByCategory(String category);
    List<Product> findByOrganicTrue();
    List<Product> findByFarmerId(UUID farmerId);
    List<Product> findByFarmerUserEmail(String email);
}
