# API Documentation

## Auth Endpoints
- `POST /api/auth/login`: Authenticate user and return JWT.
- `POST /api/auth/register`: Create a new Farmer/Customer profile.

## Marketplace Endpoints
- `GET /api/products`: Fetch listings. Supports `?lat=&lng=` for distance sorting.
- `POST /api/products`: (Farmer only) Create a new listing.

## Payment Endpoints
- `POST /api/payments/create-order`: Initializes a Razorpay order.
- `POST /api/payments/verify`: Validates the Razorpay signature server-side.

## Sustainability & Intelligence
- `GET /api/ai/farmer-insights`: Contextual farming advice.
- `GET /api/ai/customer-picks`: Proximity and carbon-aware suggestions.
- `GET /api/sustainability/stats`: Global/User eco-impact tracking.

## Waste Marketplace
- `GET /api/waste`: List available crop residue/waste.
- `POST /api/waste`: List new waste material for recycling/energy hubs.
