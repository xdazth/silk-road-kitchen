# Validation — Pre-order cart

## Success criteria

- Add to cart creates or increments a cart line.
- Cart quantity controls update line subtotals and total correctly in UZS.
- Empty cart and removal behavior are clear.
- Confirmation shows itemized order and cash-at-restaurant note.
- No new dependency; `npx tsc --noEmit` completes without errors.

## Review steps

1. Add multiple dishes from Menu.
2. Change quantities and check subtotals and total.
3. Confirm the order and inspect the confirmation screen.
4. Run `npx tsc --noEmit`.

## Merge decision

Merge when all criteria pass and the flow follows mission and wireframe.
