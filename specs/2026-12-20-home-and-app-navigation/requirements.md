# Requirements — Home and app navigation

## Scope

Implement Home, Menu, and My Bookings tabs and a functional local table booking
flow from Home, following the booking flow in `docs/wireframes/`.

## User-facing requirements

- The app opens on the Home tab.
- The tab bar has clearly labeled Home, Menu, and My Bookings destinations.
- Home shows the Silk Road Kitchen name, a restaurant image or local placeholder,
  daily opening hours of 9:00–15:00, and “Book a table” and “View menu” actions.
- “View menu” opens the Menu tab. “Book a table” pushes a separate booking screen on top of the tab navigator and opens a booking form with
  party size, date, time, and available tables.
- The guest can enter their name and phone number and confirm an available
  table. A successful booking is held in in-memory app state and shown in My
  Bookings; unavailable tables produce a clear result and allow another choice.
- Menu and My Bookings tabs open simple, understandable placeholder screens.
- Text, controls, and contrast follow the mission and tech-stack guidance for
  older guests and remain usable on Android and iPhone.

## Decisions and context

- Follow Phase 1 in `specs/roadmap.md` and the Home wireframe in
  `docs/wireframes/`.
- Use existing Expo Router navigation and React Native `StyleSheet` only; do not
  add libraries.
- Use blue and cyan with readable medium-sized text and touch controls.
- Use local placeholder imagery if the repository has no suitable restaurant
  asset. Do not download imagery.
- The daily hours are 9:00–15:00, as established in the mission and photographed
  design.
- Menu content and pre-orders remain for later phases. Booking history is
  limited to displaying bookings created during the current app session.

## Out of scope

- Menu items, dish detail, cart, or pre-order behavior.
- Pre-orders, persistent storage, staff or manager screens, and online payment.
- Staff or manager screens and online payment.

