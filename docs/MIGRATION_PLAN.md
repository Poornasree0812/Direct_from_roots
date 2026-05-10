# Direct Roots: Backend Re-Alignment Plan (Java Spring Boot)

This plan outlines the restoration of the enterprise-grade Java Spring Boot backend while maintaining the React frontend and PostgreSQL database.

## 1. Objectives
- Restore Java 17+ Spring Boot architecture.
- Re-implement core modules: Identity, Marketplace, Commerce, and Sustainability.
- Maintain API compatibility with the current React frontend.
- Establish a robust proxy layer to satisfy Cloud Run's single-port (3000) constraint.

## 2. Architecture Diagram (Target)
```mermaid
graph TD
    User((User)) -->|Port 3000| Node[Express Proxy / Static Server]
    Node -->|Internal Proxy /api| Spring[Java Spring Boot App]
    Node -->|Serve| SPA[React Frontend Assets]
    Spring -->|SQL| Postgres[(PostgreSQL)]
    Spring -->|SDK| Gemini[Gemini AI]
    Spring -->|API| Razorpay[Razorpay Gateway]
```

## 3. Implementation Steps

### Phase 1: Backend Scaffolding
- Re-create `/backend` directory structure.
- Initialize `build.gradle` with Spring Boot dependencies (Web, Data JPA, Validation, Postgres, Security).
- Core Package: `com.roots.platform`.

### Phase 2: Entity & Repository Layer
- Map [DATABASE.md](../DATABASE.md) schema to JPA Entities:
    - User.java
    - FarmerProfile.java
    - Product.java
    - Order.java / OrderItem.java
    - SupportLedger.java
- Create corresponding `@Repository` interfaces.

### Phase 3: Service & Security Layer
- Implement `JwtService` and `UserDetailsServiceImpl`.
- Configure `SecurityFilterChain` to protect `/api/**`.
- Implement core services for Farmer Onboarding and Marketplace transactions.

### Phase 4: Controller Layer (API Harmonization) - [IN PROGRESS]
- Map existing endpoints currently in `server.ts` to `@RestController` classes:
    - `AuthController` - [COMPLETED]
    - `MarketplaceController` - [COMPLETED]
    - `FarmerController` - [COMPLETED]
    - `PaymentController` (Mocked) - [COMPLETED]
    - `ImpactController` - [COMPLETED]
    - `AI/AssistantController` - [COMPLETED]

### Phase 5: Deployment Sync - [COMPLETED]
- Update `server.ts` to detect `PROD` mode and proxy traffic or serve static files. - [COMPLETED]
- Update `package.json` scripts to trigger Gradle builds. - [COMPLETED]

## 4. Operational Ownership
- **Runtime**: Java remains the source of truth for business logic and data persistence.
- **Port Management**: Spring Boot will run internally; Node.js will manage external ingress and asset delivery.
