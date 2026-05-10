# Deployment & Environment Setup

## Environment Variables
The application requires the following variables in a `.env` file:
```env
# Server Config
PORT=3000
NODE_ENV=production

# Payment Keys
RAZORPAY_KEY_ID=rzp_test_...
RAZORPAY_KEY_SECRET=...

# Auth
JWT_SECRET=secure_random_string
```

## Local Development
1. Clone the repository.
2. Run `npm install`.
3. Start the dev server: `npm run dev`.
4. Access at `http://localhost:3000`.

## Production Deployment (Docker)
The system is container-ready. 
1. Build image: `docker build -t direct-roots .`
2. Run: `docker run -p 3000:3000 --env-file .env direct-roots`

## SSL & Permissions
- Ensure **HTTPS** is enabled for Geolocation and Microphone (Voice Assistant) to function correctly.
- If using an iframe (like AI Studio), `allow="microphone; geolocation"` must be present in the parent container.
