# Plan — Home and app navigation

## Task group 1 — App shell and tabs
1. Inspect the existing Expo Router routes and starter app structure.
2. Replace the starter example with Home, Menu, and My Bookings tab routes.
3. Give each tab a clear text label and a simple icon using the installed stack.
4. Make the selected tab visually distinct and keep touch targets comfortable.

## Task group 2 — Home screen
1. Build the Home screen to match the photographed wireframe's content order.
2. Show Silk Road Kitchen, a local placeholder restaurant image, and daily
   opening hours of 9:00–15:00.
3. Add prominent “Book a table” and “View menu” actions.
4. Connect “View menu” to the Menu tab and “Book a table” to the booking flow
   shown in the wireframe.

## Task group 3 — Placeholder destinations and visual pass
1. Add a booking form and confirmation, and show current-session bookings in
   My Bookings; keep Menu as a simple placeholder.
2. Apply the blue and cyan palette, readable medium-sized text, and clear
   contrast using React Native `StyleSheet`.
3. Check the screens at phone-sized layouts and adjust spacing so content and
   tab labels remain visible.

## Task group 4 — Review
1. Run `npx tsc --noEmit`.
2. Start the Expo app and inspect Home, Menu, and My Bookings on the available
   preview target.
3. Fix issues found in the checks and summarize how to reach the screens.
