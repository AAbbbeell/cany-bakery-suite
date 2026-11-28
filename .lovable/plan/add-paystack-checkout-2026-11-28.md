# Add Paystack checkout

## Scope
- Replace the simulated checkout submission with Paystack hosted checkout.
- Calculate payable totals from the server-side product catalog and selected delivery option.
- Save pending orders and verified payment status in Lovable Cloud; do not mark an order paid from a browser redirect or webhook payload alone.
- Verify returned transactions with Paystack before showing order confirmation, and accept webhook events only as prompts to verify the transaction.
- Keep the existing storefront and order-confirmation experience, with clear payment failure and pending states.

## Technical details
- Use the linked Paystack connector in test mode, with all Paystack requests made server-side through its gateway.
- Enable Lovable Cloud for durable order/payment records, with server-only privileged writes and minimal public result data.
- Match Paystack's supported currency to the existing NGN-priced catalog only after the user confirms their account currency.
