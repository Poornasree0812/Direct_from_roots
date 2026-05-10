# Direct Roots: Master Architecture & Operational Flow

This document provides a comprehensive technical overview of the Direct Roots ecosystem, covering system flows, data mapping, and infrastructure.

## 1. Complete System Flow (Lifecycles)

### A. Farmer Flow
1. **Entry**: Farmer registers/logs in via Mobile/Web.
2. **Onboarding**: Uses Voice-Assistant or Manual UI to set Farm Location and listing profile.
3. **Verification**: Submits identity docs via Pilot Dashboard. Admin verifies profile.
4. **Operations**: Lists products, monitors inventory, and views "Impact Insights" (AI).
5. **Fulfillment**: Receives order notifications -> Marks as "Preparing" -> "In Transit".
6. **Settlement**: Views earnings and "Support Fund" contributions in the Wallet.

### B. Customer Flow
1. **Discovery**: Lands on organic-focused marketplace. Location is auto-detected for logistics optimization.
2. **Browsing**: Products are displayed based on freshness, availability, and trust scores.
3. **Purchase**: Adds to cart -> Secure Checkout via Razorpay.
4. **Tracking**: Views order status from "Paid" to "Delivered".
5. **Feedback**: Rates products and views "Sustainability Impact" of their purchase.

### C. Admin (Pilot Command Center)
1. **Moderation**: Approves/Rejects farmer verification requests.
2. **Monitoring**: Tracks real-time pilot KPIs: Onboarding rate, Uptime, Order Success.
3. **Financials**: Monitors the global "Support Fund" ledger for transparency.

---

## 2. Database & Data Mapping
*Detailed schema in [DATABASE.md](./DATABASE.md)*

- **Identity**: `users` (Central Auth) 1:1 `farmer_profiles`.
- **Market**: `farmer_profiles` 1:N `products` 1:N `reviews`.
- **Commerce**: `users` 1:N `orders` 1:N `order_items`.
- **Financial**: `orders` 1:1 `payments` and 1:N `support_ledger`.

### Data Flow
- **Writes**: Frontend triggers POST/PUT to Express API -> API validates JWT -> API writes to PostgreSQL.
- **Reads**: Frontend GET requests -> API performs filtered queries (e.g., radius-based SQL) -> Returns JSON.

---

## 3. API & Security Flow
- **Auth**: Standard JWT. Token issued on login, stored in `localStorage` (client) or HttpOnly cookie (prod recommendation).
- **Payments**: 
  - Frontend creates Razorpay Order -> Backend mirrors order for tracking.
  - Razorpay Modal captures payment -> Webhook (or success redirect) notifies Backend.
  - Backend verifies Signature -> Updates `orders.status` to 'PAID'.
- **AI/Voice**: Web Speech API handles client-side recognition -> Payload sent to Gemini API -> Response streamed back for UI rendering.

---

## 4. Frontend Architecture
- **Tech**: React 18, Vite, Tailwind CSS.
- **Folder Structure**:
  - `/src/components`: Atomic UI (Button, Input) + Complex Shells (AssistantShell).
  - `/src/context`: Auth, Cart, and Global State providers.
  - `/src/pages`: Feature-specific views (Marketplace, Dashboard).
  - `/src/hooks`: Custom logic (useGeoLocation).
- **PWA**: `manifest.json` + Service Workers (via `vite-plugin-pwa` in prod) for offline support and installability.

---

## 5. Backend Architecture (Express)
- **Middleware**: `express-rate-limit`, `express.json()`, `cors`.
- **Routing**: Restful endpoints prefixed with `/api/`.
- **Pilot Server**: Currently a unified `server.ts` handling both static assets (Vite middleware) and API logic for simplified pilot deployment.
- **Primary Runtime**: Java 17+ (Spring Boot 3.x)
- **Core API Layer**: Spring Web / Spring Security
- **Data Access**: Spring Data JPA with PostgreSQL
- **Frontend Integration**: React 18+ served via Express Proxy (Pilot Phase) or direct static hosting (Production)
- **Language**: TypeScript (Frontend), Java (Backend).

---

## 6. Deployment & Infrastructure
- **Hosting**: Google Cloud Run (Containerized Node.js).
- **Database**: Google Cloud SQL (PostgreSQL) with PostGIS extension.
- **Secrets**: Environment variables (.env) for API keys (Gemini, Razorpay).
- **Storage**: Cloud Storage (for produce images) vs. local public assets.
- **Backups**: Standard Cloud SQL automated daily snapshots.

---

## 7. Operational Ownership (Root of Truth)
- **Source Code**: Managed in this AI Studio environment / exported to GitHub.
- **Live App**: Hosted via Cloud Run (URL in Metadata).
- **Data**: Persisted in the linked PostgreSQL instance.
- **Security Control**: Role-based access controlled at the API boundary via JWT.

---

## 8. Master Performance Index
- **Scalability**: Stateless backend allows horizontal auto-scaling on Cloud Run.
- **Reliability**: Health check endpoints (`/api/health`) and Error Boundaries ensure high uptime.
- **User Experience**: Mobile-first, platform-independent architecture (Android/iOS/Desktop).
