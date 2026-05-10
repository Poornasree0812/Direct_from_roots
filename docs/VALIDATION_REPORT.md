# Pilot Operational Validation Report

## 1. Vision & Architecture
The Direct Roots platform is designed to connect naturally-growing farmers directly with urban consumers. 
- **Tech Stack**: Locked (React PWA, Java Spring Boot, PostgreSQL/PostGIS).
- **Finalized Architecture**: High-trust peer-to-peer commerce with embedded conversational AI.

## 2. Full UI/UX Flow Validation
- **Onboarding**: Farmers now have a clear 4-step checklist (Location, Identity, Listing, Insights).
- **Marketplace**: Fully functional product discovery with distance filters and delivery eligibility.
- **Basket & Checkout**: Razorpay-integrated flow with order persistence.
- **Conversational Assistant**: Full loop (STT -> Java Processing -> Visual Feedback -> TTS).
- **Admin Dashboard**: Live impact stats and ledger tracking.

## 3. End-to-End Journeys Verified
### Farmer Journey
1. **Registration**: Choose "Farmer" role.
2. **Onboarding**: Detect GPS location, view verification badge.
3. **Inventory**: Add products with price/unit/radius.
4. **Impact**: Tracking sustainability stats.

### Customer Journey
1. **Discovery**: Search marketplace for "Organic", "Rice", etc.
2. **Eligibility**: See distance in KM and delivery eligibility.
3. **Purchase**: Add to basket, checkout via secure payment gateway.

### AI Assistant Journey
1. **Voice Query**: Ask about "Organic products" or "Verification".
2. **Contextual Reply**: Assistant explains the process and guides the user visually and via voice.

## 4. Local Machine Execution Guide
To run Direct Roots on your local machine:

### Prerequisites
- Java 17+
- Node.js 18+
- PostgreSQL 15+ (with PostGIS optional but recommended)

### Step 1: Database Setup
1. Create a database named `roots_platform`.
2. Update `backend/src/main/resources/application.properties` with your credentials.

### Step 2: Backend Startup
Navigate to the `backend` folder and ensure the Maven wrapper is initialized:
```bash
cd backend

# If maven-wrapper.jar is missing, run this once:
mvn wrapper:wrapper

# Windows
.\mvnw.cmd spring-boot:run
# macOS/Linux
chmod +x mvnw
./mvnw spring-boot:run
```

### Step 3: Frontend Startup
```bash
npm install
npm run dev
```

### Step 4: Environment Variables
Create a `.env` file in the root if using external services (e.g. Gemini API):
```env
GEMINI_API_KEY=your_key_here
```

## 5. Security & Stability Confirmation
- **Auth**: Fully integrated Spring Security with JWT.
- **Validation**: Strict onboarding requirements (Farm Name, GPS).
- **Concurrency**: Transactional order processing with stock validation.
- **Scalability**: Stateless API design ready for pilot scaling.

---
**Status: READY FOR PILOT DRY-RUN**
