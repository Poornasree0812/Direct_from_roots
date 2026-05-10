package com.roots.platform.controller;

import com.roots.platform.entity.Order;
import com.roots.platform.entity.OrderItem;
import com.roots.platform.entity.Product;
import com.roots.platform.entity.User;
import com.roots.platform.repository.ProductRepository;
import com.roots.platform.repository.UserRepository;
import com.roots.platform.service.OrderService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    @PostMapping
    public ResponseEntity<?> createOrder(@RequestBody OrderCreateRequest request) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User customer = userRepository.findByEmail(email).orElseThrow();

        Order order = new Order();
        order.setCustomer(customer);
        order.setTotalAmount(BigDecimal.valueOf(request.getTotalAmount()));
        order.setStatus(Order.OrderStatus.PENDING);
        order.setRazorpayOrderId(request.getOrderId());
        order.setRazorpayPaymentId(request.getPaymentId());

        List<OrderItem> items = new ArrayList<>();
        for (var itemReq : request.getItems()) {
            Product product = productRepository.findById(java.util.UUID.fromString(itemReq.getId())).orElseThrow();
            OrderItem item = new OrderItem();
            item.setProduct(product);
            item.setQuantity(BigDecimal.valueOf(itemReq.getQuantity()));
            item.setPriceAtPurchase(product.getPricePerUnit());
            item.setOrder(order);
            items.add(item);
        }
        order.setItems(items);

        Order savedOrder = orderService.placeOrder(order);
        orderService.confirmPayment(savedOrder.getId(), request.getPaymentId());

        return ResponseEntity.ok(Map.of("id", savedOrder.getId(), "status", "PAID"));
    }

    @Data
    public static class OrderCreateRequest {
        private String orderId;
        private String paymentId;
        private Double totalAmount;
        private List<CartItemRequest> items;
    }

    @Data
    public static class CartItemRequest {
        private String id;
        private Double quantity;
    }
}
