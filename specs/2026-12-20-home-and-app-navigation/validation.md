# Validation — Home and app navigation

## Success criteria

- The app launches on Home and shows the restaurant name, local image or
  placeholder, daily hours, and both requested actions.
- Tapping each tab opens the correct screen; Menu and My Bookings show their
  simple placeholders.
- Tapping “View menu” opens the Menu tab.
- “Book a table” opens the booking flow; a valid booking can be confirmed and
  appears in My Bookings, while unavailable choices show a useful message.
- The Home layout and tab labels fit a phone-sized screen, with readable text,
  clear blue/cyan contrast, and comfortable touch targets.
- No new dependency is added.
- `npx tsc --noEmit` completes without errors.

## Review steps

1. Run `npx expo start` and open the app in Expo Go or the web preview.
2. Inspect Home and activate “View menu”.
3. Visit Menu and My Bookings from the tab bar, then return to Home.
4. Check the layout on a phone-sized viewport and confirm there is no clipped
   content or tab label.
5. Run `npx tsc --noEmit`.

## Merge decision

Merge when all success criteria pass, the diff stays within Phase 1 scope, and
the three spec files remain consistent with the roadmap and design.

- Tapping Book a table opens a distinct booking screen without reloading Home.
