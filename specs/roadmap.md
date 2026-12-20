# Roadmap

Build one small, usable slice per phase. Each phase follows the photographed
guest flow and the classes in `docs/uml/`. Keep each phase on its own git
branch. Before coding a feature, create its `specs/YYYY-MM-DD-feature-name/`
folder with `plan.md`, `requirements.md`, and `validation.md`, then get user
approval for those feature documents.

## Phase 1 — Home and app navigation
- Replace the Expo starter example with the app shell.
- Add Home, Menu, and My Bookings tabs.
- Show the restaurant name, home photo, daily hours (9:00–15:00), and clear
  “Book a table” and “View menu” actions.
- Implement the local table booking flow from Home and show confirmed bookings
  in My Bookings for the current app session.

## Phase 2 — Menu list
- Add several typed mock dishes with name, category, UZS price, preparation
  minutes, description, ingredients, and local photo or styled placeholder.
- Show dishes as readable cards with name, price, and description.
- Add an Add to cart action beside each dish, following the menu wireframe.
- Open dish details from a menu item and show its description and ingredients.
- Use dark navy and teal surfaces with bright, readable text and cyan accents.
- Apply the same dark navy and teal theme with readable light text to the
  booking form, table choices, cart, and confirmation screens.

## Phase 3 — Dish details and cart
- Show the selected dish name, photo, price, and ingredients/details.
- Let the guest choose a quantity and add it to the pre-order.
- Open the Shopping Cart from the menu and show each dish, quantity, line
  subtotal, and total in UZS.
- Let the guest update quantities or remove items, then return to the menu to
  buy more.
- Let the guest review the cart, choose cash payment at the restaurant, and
  confirm the pre-order with a clear success screen, matching the wireframe.

## Phase 4 — Booking availability choices
- Start from “Book a table” on Home.
- Collect party size, booking date, and time.
- Show only tables that are free for that date/time and have enough seats for
  the party. Do not offer tables that are too small or already booked.
- Let the guest select one matching table and continue with Next.

## Phase 5 — Booking details and result
- Collect the guest's name and phone number, then show the selected booking
  details for review.
- Confirm the booking when the selected table remains available.
- If it is unavailable, explain the result and let the guest choose another
  table or return to booking choices.
- Show a clear successful booking confirmation and its details.

## Phase 6 — Attach and confirm pre-order
- Allow the guest to review or add dishes from the menu/cart flow for the
  booking.
- Show the itemized dishes, quantities, and total UZS amount.
- State clearly that payment is cash at the restaurant; do not show card fields
  or online payment choices.
- Accept pre-orders from 9:00 through 15:00. No two-hour lead-time restriction
  applies.
- Confirm the pre-order with its booking and show the completed details.

## Phase 7 — My Bookings
- Show upcoming and past bookings, with a simple way to switch between them.
- Display each booking in a vertical list with date, time, party size, table,
  status, and its pre-order dishes and quantities when present.
- Show the total and cash-at-restaurant payment note for pre-orders.

## Later, outside the first version
- Online payment, reviews, loyalty points, persistent shared storage, and
  staff/manager screens.
