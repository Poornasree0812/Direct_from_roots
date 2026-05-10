package com.roots.platform.controller;

import com.roots.platform.entity.Product;
import com.roots.platform.repository.ProductRepository;
import lombok.Data;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api")
public class MarketplaceController {

    @Autowired
    private ProductRepository productRepository;

    @GetMapping("/products")
    public List<ProductResponse> getAllProducts(
            @RequestParam(required = false) Double lat,
            @RequestParam(required = false) Double lng) {
        
        List<Product> products = productRepository.findAll();
        
        return products.stream().map(p -> {
            ProductResponse resp = new ProductResponse();
            resp.setId(p.getId().toString());
            resp.setName(p.getName());
            resp.setPrice(p.getPricePerUnit().doubleValue());
            resp.setUnit(p.getUnit());
            resp.setCategory(p.getCategory());
            resp.setFarmer(p.getFarmer() != null ? p.getFarmer().getFarmName() : "Unknown Farmer");
            resp.setLat(p.getFarmer() != null ? p.getFarmer().getLatitude() : 0.0);
            resp.setLng(p.getFarmer() != null ? p.getFarmer().getLongitude() : 0.0);
            resp.setRadius(p.getDeliveryRadiusKm() != null ? p.getDeliveryRadiusKm() : 10.0);
            resp.setIsVerified(p.isVerified());
            resp.setRating(p.getRating() != null ? p.getRating() : 0.0);
            resp.setReviews(p.getReviewCount() != null ? p.getReviewCount() : 0);
            resp.setImageUrl(p.getImageUrl());

            if (lat != null && lng != null && resp.getLat() != 0.0) {
                double distance = calculateDistance(lat, lng, resp.getLat(), resp.getLng());
                resp.setDistance(String.format("%.1f", distance));
                resp.setIsEligible(distance <= resp.getRadius());
            } else {
                resp.setDistance(null);
                resp.setIsEligible(true);
            }
            
            return resp;
        }).collect(Collectors.toList());
    }

    private double calculateDistance(double lat1, double lon1, double lat2, double lon2) {
        double R = 6371; // km
        double dLat = Math.toRadians(lat2 - lat1);
        double dLon = Math.toRadians(lon2 - lon1);
        double a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                   Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2)) *
                   Math.sin(dLon / 2) * Math.sin(dLon / 2);
        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }

    @Data
    public static class ProductResponse {
        private String id;
        private String name;
        private Double price;
        private String unit;
        private String farmer;
        private String category;
        private Double lat;
        private Double lng;
        private Double radius;
        private Boolean isVerified;
        private Double rating;
        private Integer reviews;
        private String distance;
        private Boolean isEligible;
        private String imageUrl;
    }
}
