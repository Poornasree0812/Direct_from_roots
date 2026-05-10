# Direct Roots: Operational & Data Flows

This document visualizes the core interactions within the Direct Roots platform.

## 1. End-To-End Order Flow (Mermaid-style)

```mermaid
graph TD
    A[Customer: Browse Marketplace] --> B[Cart: Add Naturally Grown Products]
    B --> C[Checkout: Initiate Razorpay]
    C --> D{Payment Success?}
    D -- No --> E[Retry/Cancel]
    D -- Yes --> F[Order Status: PAID]
    F --> G[Farmer Dashboard: New Order Alert]
    G --> H[Farmer: Preparation & Harvest]
    H --> I[Logistics: Delivery Optimization]
    I --> J[Customer: Receive Fresh Produce]
    J --> K[Review & Sustainability Contribution]
```

## 2. Authentication & Security Flow

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend
    participant DB
    User->>Frontend: Submit Login Credentials
    Frontend->>Backend: POST /api/login
    Backend->>DB: Verify credentials
    DB-->>Backend: User Data & Role
    Backend->>Backend: Sign JWT with Role
    Backend-->>Frontend: Set Token + User Profile
    Frontend->>Frontend: Store state in AuthContext
```

## 3. Deployment & Infrastructure Flow

```mermaid
graph LR
    subgraph Development
    A[AI Studio Context] --> B[GitHub Mirror]
    end
    subgraph CI/CD
    B --> C[Google Cloud Build]
    end
    subgraph Production
    C --> D[Cloud Run: Stateless App Server]
    D <--> E[(Cloud SQL: PostgreSQL/PostGIS)]
    D --> F[Gemini API: Voice & Insights]
    D --> G[Razorpay API: Payments]
    end
```

## 4. Sustainability Ledger Flow

```mermaid
flowchart LR
    A[Order Completed] --> B{Calculate 5% Support Fee}
    B --> C[Credit Global Support Fund]
    C --> D[Record in support_ledger Table]
    D --> E[Impact Metrics Updated]
    E --> F[Visible on Pilot Admin Dashboard]
```

---

## 5. Geolocation Filtering Logic (Backend)
1. **Request**: Frontend sends user coordinates.
2. **Compute**: `SELECT * FROM products p JOIN farmer_profiles f ON p.farmer_id = f.id`
3. **Filter**: `ST_DWithin(f.location, ST_MakePoint(lon, lat), f.delivery_radius_metres)`
4. **Result**: Display only freshest, nearest eligible produce to minimize food miles.
