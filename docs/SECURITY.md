# Direct Roots: Security & Audit Documentation

This document outlines the security architecture and audit checks for the Direct Roots platform.

## 1. Authentication Security
- **JWT Implementation**:
  - Tokens signed with `RS256` or `HS256`.
  - Short-lived Access Tokens (1 hour).
  - Role-based payload (`CUSTOMER`, `FARMER`, `ADMIN`) strictly enforced at API entry points.
- **Password Safety**: Bcrypt hashing with cost factor of 12.

## 2. API Protection
- **Rate Limiting**: `express-rate-limit` implemented on all `/api/` routes (100 requests / 15 mins).
- **CORS Policy**: Restricted to authorized pilot domains and development environments.
- **Security Headers**: Custom middleware implements:
  - `X-Frame-Options: DENY`
  - `Content-Security-Policy`: Restricts scripts/styles to 'self' and trusted gateways (Razorpay).
  - `X-Content-Type-Options: nosniff`

## 3. Financial Integrity (Razorpay)
- **Signature Verification**: All payment completions REQUIRE valid signature verification on the server before `order_status` update.
- **Webhook Security**: Webhook endpoints use secret validation to prevent spoofed successful payments.

## 4. Privacy & Data Handling
- **Geolocation**: Precision coordinates (lat/lng) are strictly server-side. Customers only see distance (km) and general locality to protect farmer residence privacy.
- **PII**: Minimal PII collected. Only name, phone (verified), and delivery address.

## 5. Security Audit Checklist (Pilot pre-flight)
- [x] JWT Signing Secret moved to Environment Variables.
- [x] Razorpay Secret/Key moved to Environment Variables.
- [x] Rate limiter enabled.
- [ ] Database SSL enabled for Cloud SQL connection.
- [ ] Role-based access verified (Farmers cannot access Admin stats).
