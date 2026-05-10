package com.roots.platform.service;

import com.roots.platform.entity.Product;
import com.roots.platform.entity.FarmerProfile;
import com.roots.platform.repository.ProductRepository;
import com.roots.platform.repository.FarmerProfileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ProductService {
    private final ProductRepository productRepository;
    private final FarmerProfileRepository farmerProfileRepository;

    @Transactional
    public Product createProduct(Product product, String farmerEmail) {
        FarmerProfile profile = farmerProfileRepository.findByUserEmail(farmerEmail)
                .orElseThrow(() -> new RuntimeException("Farmer profile not found for email: " + farmerEmail));
        product.setFarmer(profile);
        return productRepository.save(product);
    }

    @Transactional
    public Product updateProduct(UUID id, Product productDetails) {
        Product product = productRepository.findById(id).orElseThrow();
        product.setName(productDetails.getName());
        product.setCategory(productDetails.getCategory());
        product.setPricePerUnit(productDetails.getPricePerUnit());
        product.setUnit(productDetails.getUnit());
        product.setStockQuantity(productDetails.getStockQuantity());
        product.setOrganic(productDetails.isOrganic());
        return productRepository.save(product);
    }
}
