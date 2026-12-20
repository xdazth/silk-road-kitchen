# Requirements — Pre-order cart

## Scope

Let guests review mock dishes in a cart and confirm a pre-order for cash payment
at the restaurant.

## User-facing requirements

- Add to cart adds one item and communicates the result.
- Cart shows each dish, quantity, line subtotal, and total in integer UZS.
- Guests can increase/decrease quantities and remove items.
- Cart states cash payment at the restaurant and offers no online payment fields.
- Confirmation shows ordered items, quantities, total, and cash payment note.

## Decisions and context

- Use in-memory state for this prototype, no persistence or new libraries.
- Follow the shopping cart and pre-order wireframes in `docs/wireframes/`.
- Accept pre-orders from 9:00 to 15:00, independent of booking time.

## Out of scope

- Payment processing, persistent storage, and staff order management.
