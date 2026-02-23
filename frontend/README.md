# Problem: Fix Currency Change Feature

This folder contains a small React app with an intentionally incomplete currency switch implementation.

## Current broken behavior

- The currency icon button exists (`💱 $`) and opens a dropdown.
- Currency options are currently placeholder hardcoded values (for example: `Test A`, `Test B`, `Test C`, `Test D`) inside the UI component.
- Selecting a currency closes the options popup.
- Product prices do **not** convert.
- Chosen currency does **not** persist on page reload.
- Chosen currency does **not** survive route navigation in a reliable/global way.

## Your task

Implement the currency feature end-to-end.

1. Fetch currencies from a source - See [Backend API details](#backend-api-details).
2. Currency payload should include:
   - `name`
   - `symbol`
   - `rate` (relative to USD base for conversion)
   - `code` (recommended for identity and storage)
3. Populate dropdown options from fetched data, not hardcoded inline component data.
4. When user selects a currency:
   - Update current currency globally.
   - Convert all displayed item prices using selected `rate`.
   - Show selected currency symbol with converted value.
5. Persist selected currency so it survives:
   - Page reload.
   - Router navigation (`/` <-> `/cart`).

## Product list for conversion (hardcoded items)

Base currency is USD.

- Wireless Mouse: `$25.00`
- Mechanical Keyboard: `$85.00`
- USB-C Hub: `$45.00`
- 4K Monitor: `$320.00`

## Example currencies/rates to support

Use these values in your data source (or equivalent):

- USD: `name=US Dollar`, `symbol=$`, `rate=1`
- EUR: `name=Euro`, `symbol=€`, `rate=0.92`
- GBP: `name=British Pound`, `symbol=£`, `rate=0.79`
- JPY: `name=Japanese Yen`, `symbol=¥`, `rate=150.25`

### Conversion rule

- `convertedPrice = basePriceUsd * selectedCurrency.rate`
- Display with 2 decimals for this exercise.

## Backend API details

- Base URL: `http://localhost:3000`
- Endpoint: `GET /api/currencies`
- Required header: `x-api-key`, value ("abc-xyz")

Example request:

```http
GET http://localhost:3000/api/currencies
x-api-key: "abc-xyz"
```

Possible responses:

```http
200 OK
Content-Type: application/json

[
  { "code": "USD", "name": "US Dollar", "symbol": "$", "rate": 1 },
  { "code": "EUR", "name": "Euro", "symbol": "€", "rate": 0.92 },
  { "code": "GBP", "name": "British Pound", "symbol": "£", "rate": 0.79 },
  { "code": "JPY", "name": "Japanese Yen", "symbol": "¥", "rate": 150.25 }
]
```

```http
401 Unauthorized
Content-Type: application/json

{ "error": "Unauthorized" }
```

## Acceptance criteria

- No hardcoded dropdown options inside `CurrencySwitcher` component.
- Currency data is fetched asynchronously and rendered.
- Price labels on product cards change after currency selection.
- Header currency indicator reflects selected currency.
- Currency selection persists across reload and route changes.
- Reasonable loading/error UI for currency fetch.
