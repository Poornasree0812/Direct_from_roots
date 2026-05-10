# Direct Roots: Operational Runbook (Pilot Phase)

This document contains Standard Operating Procedures (SOPs) for the Direct Roots pilot rollout.

## 1. Farmer Onboarding SOP
- **Lead Capture**: Potential farmers are identified via local NGO partners.
- **Physical Verification**: Regional lead visits the farm to verify "Naturally Grown" practices.
- **Digital Setup**:
  - Help farmer register via mobile.
  - Use Voice Assistant to list at least 3 products.
  - Set precise farm location for radius-based matching.
- **Activation**: Admin approves the "Pending Verification" status in the Command Center.

## 2. Payment Failure Recovery SOP
- **Monitoring**: Check `orders` table daily for `PENDING` status orders older than 2 hours.
- **Communication**: Trigger automated notification to the customer if Razorpay signature was not received.
- **Manual Check**: Verify Razorpay Dashboard for successful payments that failed to trigger backend webhooks.
- **Resolution**: Update order status manually if payment is confirmed in the gateway.

## 3. Delivery Conflict SOP
- **Reporting**: Customer reports "Item not received" via Support Page.
- **Hold**: Support Fund disbursement for this specific order is paused.
- **Mediation**: Operations team contacts the farmer to verify dispatch.
- **Outcome**:
  - If delivered: Release funds.
  - If fail: Trigger refund via Razorpay and debit farmer's trust score.

## 4. Emergency Rollback Procedure
- **Trigger**: Critical API failure or Security Breach.
- **Action**:
  - Revert to previous Docker image tag on Google Cloud Run.
  - Put site in "Maintenance Mode" by setting `ENV_MAINTENANCE=true`.
  - Notify active customers via push/SMS (via NGO partners in pilot).

## 5. Daily Maintenance Tasks
- [ ] Check `/api/health` for service uptime.
- [ ] Verify Razorpay balance vs. Support Fund ledger.
- [ ] Review any "Abuse" flags from rate-limiter logs.

## 6. Pilot Simulation & Dry-Run (Stage 1)
To verify the system end-to-end before onboarding real users:
1. **Seed Data**: Run a POST request to `/api/simulation/seed` (requires admin or local dev access).
    - This creates a sample Farmer (Farmer Ram) and Products.
    - Creates a Pilot Customer account.
2. **Order Lifecycle**:
    - Log in as the Pilot Customer.
    - Add Products to cart and checkout (Simulated/Test Mode).
    - Verify in pgAdmin that `orders` entries are created in `PENDING` state and move to `PAID`.
3. **Ledger Verification**:
    - Check `support_ledger` table to ensure 5% platform share is correctly calculated and attributed to the farmer.
4. **Stress Check**:
    - Use the Postman Collection in `/docs/tests/` to run concurrent registration requests.
