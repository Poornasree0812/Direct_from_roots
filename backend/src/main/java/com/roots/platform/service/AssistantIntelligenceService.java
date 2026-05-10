package com.roots.platform.service;

import com.roots.platform.entity.Product;
import com.roots.platform.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AssistantIntelligenceService {

    private final ProductRepository productRepository;

    public String processQuery(String query) {
        String lowerQuery = query.toLowerCase();
        
        if (lowerQuery.contains("organic")) {
            List<Product> organicOnes = productRepository.findByOrganicTrue();
            if (organicOnes.isEmpty()) return "We currently don't have organic products listed. Check back soon!";
            return "Found " + organicOnes.size() + " naturally grown products! Including " + 
                organicOnes.stream().limit(2).map(Product::getName).collect(Collectors.joining(", ")) + ". These are trace-verified to the source.";
        }

        if (lowerQuery.contains("price") || lowerQuery.contains("cost")) {
            return "Our prices are set directly by farmers. Customers pay a small 5% support fee that stays in a fund used for farmer insurance and crop protection.";
        }

        if (lowerQuery.contains("insurance") || lowerQuery.contains("protection") || lowerQuery.contains("fund")) {
            return "The Farmer Support Fund acts like community insurance. When a verified farmer faces crop loss due to weather, they can file a claim for immediate financial aid.";
        }
        
        if (lowerQuery.contains("verify") || lowerQuery.contains("verification") || lowerQuery.contains("badge")) {
            return "To get the 'Verified' badge, farmers must share their GPS coordinates and farm photos. This helps customers trust the naturally grown origin of the produce.";
        }

        if (lowerQuery.contains("onboard") || lowerQuery.contains("join") || lowerQuery.contains("register")) {
            return "Farmers can join by clicking 'Become a Farmer' in the profile menu. You'll need your farm name, location, and produce details.";
        }

        if (lowerQuery.contains("delivery") || lowerQuery.contains("radius") || lowerQuery.contains("km")) {
            return "Each farmer sets their own delivery radius, usually 10-25 km, to ensure maximum freshness and lower carbon footprint.";
        }
        
        if (lowerQuery.contains("rice") || lowerQuery.contains("grain") || lowerQuery.contains("shona")) {
            List<Product> grains = productRepository.findByCategory("Grains");
            if (grains.isEmpty()) return "No grains found right now. Try checking 'All Products'.";
            return "We have " + grains.size() + " grain varieties. Sona Masuri and Basmati are currently available and highly rated.";
        }

        if (lowerQuery.contains("farmer") || lowerQuery.contains("who") || lowerQuery.contains("ram")) {
            return "Our platform features verified farmers like Ram and Lakshmi. They use natural fertilizers and ancient harvesting techniques to ensure high nutrition.";
        }

        if (lowerQuery.contains("hello") || lowerQuery.contains("hi") || lowerQuery.contains("namaste")) {
            return "Namaste! I am your Roots Assistant. I can help you find organic products, explain our farmer support fund, or guide your onboarding.";
        }

        return "I'm not sure about that. Try asking about 'organic products', 'rice', or 'farmers'.";
    }
}
