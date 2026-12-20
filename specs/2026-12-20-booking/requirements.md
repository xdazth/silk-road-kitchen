# Requirements — Table booking

## Scope

Implement local table booking from the Home action, using the booking wireframe
and the mission and data model. Bookings are held in memory for the session.

## User-facing requirements

- Collect party size, date, time, name, and phone number.
- Offer tables that fit the party and are available at the selected date/time.
- Confirm a booking and show its details or explain an unavailable choice.
- Show session bookings in My Bookings.
- Use the dark navy and teal palette with readable light text and accessible controls.

## Decisions and context

- Use Expo Router, TypeScript, built-in React Native components, and StyleSheet.
- Use mock table data; no server, database, or new dependencies.
- Follow the booking wireframe in `docs/wireframes/`.

## Out of scope

- Persistent/shared bookings, guest cancellation, payment, and staff tools.
