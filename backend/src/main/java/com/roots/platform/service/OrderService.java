package com.roots.platform.service;

import com.roots.platform.entity.Order;
import com.roots.platform.entity.Product;
import com.roots.platform.entity.User;
import com.roots.platform.entity.SupportLedger;
import com.roots.platform.repository.OrderRepository;
import com.roots.platform.repository.ProductRepository;
import com.roots.platform.repository.SupportLedgerRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class OrderService {
    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final SupportLedgerRepository supportLedgerRepository;

    @Transactional
    public Order placeOrder(Order order) {
        log.info("Processing new order placement for customer: {}", order.getCustomer().getId());
        order.setStatus(Order.OrderStatus.PENDING);
        // Reserve stock or validate
        order.getItems().forEach(item -> {
            Product product = productRepository.findById(item.getProduct().getId()).orElseThrow();
            log.debug("Validating stock for product: {} (Required: {}, Available: {})", 
                product.getName(), item.getQuantity(), product.getStockQuantity());
            
            if (product.getStockQuantity().compareTo(item.getQuantity()) < 0) {
                log.error("Stock validation failed for product: {}", product.getName());
                throw new RuntimeException("Insufficient stock for: " + product.getName());
            }
            product.setStockQuantity(product.getStockQuantity().subtract(item.getQuantity()));
            productRepository.save(product);
        });
        Order savedOrder = orderRepository.save(order);
        log.info("Order placed successfully with ID: {}", savedOrder.getId());
        return savedOrder;
    }

    @Transactional
    public void confirmPayment(UUID orderId, String paymentId) {
        log.info("Confirming payment for order: {} with payment ID: {}", orderId, paymentId);
        Order order = orderRepository.findById(orderId).orElseThrow();
        order.setStatus(Order.OrderStatus.PAID);
        order.setRazorpayPaymentId(paymentId);
        
        // Calculate Support Fund Share (e.g., 5%)
        BigDecimal supportFundShare = order.getTotalAmount().multiply(new BigDecimal("0.05"));
        log.debug("Calculated support fund share: {}", supportFundShare);
        
        // Create Ledger Entry for each unique farmer in the order
        if (!order.getItems().isEmpty()) {
            User farmer = order.getItems().get(0).getProduct().getFarmer().getUser();
            log.info("Attributing support share to farmer: {}", farmer.getFullName());
            SupportLedger ledgerEntry = SupportLedger.builder()
                    .farmer(farmer)
                    .amount(supportFundShare)
                    .type(SupportLedger.TransactionType.PLATFORM_SHARE)
                    .reason("Support fund contribution from Order " + order.getId())
                    .build();
            supportLedgerRepository.save(ledgerEntry);
        }
        
        orderRepository.save(order);
        log.info("Payment confirmed and ledger updated for order: {}", orderId);
    }
}
