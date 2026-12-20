# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Types help catch mistakes early and make the data model explicit. |
| Framework | React Native with Expo | One codebase supports Android and iPhone. |
| Navigation | Expo Router with tabs | File-based navigation is included in the Expo project setup. |
| Data | Typed mock menu and table data in TypeScript files | The first version has no server. |
| Saving bookings | In-memory app state for the prototype | There is no database in the first version; bookings are not shared across devices or preserved after app restart. |
| Styling | React Native `StyleSheet` | Uses built-in styling without adding a library. |
| Colors | Deep navy (#10232D) page backgrounds, dark teal (#193641) cards and inputs, bright cyan (#70E1DC) accents, and high-contrast light text | Keeps every guest screen visually consistent while preserving readable text and clear actions. |
| Type and controls | System font, readable medium-sized text, and medium-sized touch controls | Avoids tiny controls while keeping screens usable on phone-sized displays. Use clear labels and strong contrast. |

## Data model

Follow the class diagram in `docs/uml/`:

- **Customer** has a name and phone number. `makeBooking(date, time, guests)`
  creates a booking.
- **Booking** has a date, time, guest count, and status. It can be confirmed or
  cancelled, reserves one table, and may have a pre-order.
- **Table** has a number and seat capacity. `isFree(date, time)` reports whether
  it is available for that booking slot. Only available tables with enough
  seats are offered to a guest.
- **BookingStatus** includes requested, confirmed, and cancelled. Guest
  cancellation is outside the MVP, though the model retains the status.
- **PreOrder** contains order items and provides `total()` and
  `startCookingTime()`.
- **OrderItem** has a quantity, refers to a menu item, and provides
  `subtotal()` as an integer UZS amount.
- **MenuItem** has a name, category, `priceUZS`, and `prepMinutes`.

Menu mock items also include a short description and ingredient list for the
dish detail view. Menu cards show the name, price, description, and Add to cart
action; ingredients appear only on the dish detail screen. Use in-memory cart
state with integer quantities and UZS totals. Use local image assets where
available; do not fetch images.

Represent money as integer UZS amounts. Pre-orders are accepted between 9:00
and 15:00; payment is cash at the restaurant, with no payment processing in the
app.

## Running the app

- Run `npx expo start`, then scan the QR code with Expo Go, or press `w` to open
  the app in a web browser.

## What we are not using

- No backend server or database in the first version.
- No payment provider or payment library.
- No additional styling, navigation, or state-management library beyond the
  choices above and what is already in the Expo project.
