# Validation — Table booking

## Success criteria

- Home opens the booking screen without reloading Home.
- Party size, date, time, guest details, and eligible tables can be entered.
- A confirmed booking appears in My Bookings with its details.
- An unavailable selection produces a clear message and recovery path.
- Layout remains readable at phone width, with no new dependency.
- `npx tsc --noEmit` completes without errors.

## Review steps

1. Open Home and tap Book a table.
2. Complete a booking and inspect the confirmation and My Bookings.
3. Try an invalid or unavailable choice and inspect the message.
4. Run `npx tsc --noEmit`.

## Merge decision

Merge when all success criteria pass and scope matches the mission and wireframe.
