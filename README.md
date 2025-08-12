```md
# EventBookings Playwright Automation (JavaScript)

## Project Overview
Automates signup and login flows for https://www.eventbookings.com using Playwright (JavaScript) with a Page Object Model structure. Includes multi-browser runs, mobile emulation, data-driven tests, tagging, and environment-based credential handling.

## Setup
1. Install dependencies
```bash
npm install
npx playwright install
```

2. Copy `.env.example` to `.env` and fill values

3. Run tests
```bash
# run all tests (headless)
npm test

# run headed
npm run test:headed

# run only signup tests
npx playwright test --grep @signup

# run only login tests
npx playwright test --grep @login
```

## Config / Credentials
Set the following in `.env`:
```
BASE_URL=https://www.eventbookings.com
BASE_EMAIL=yourbaseemail@gmail.com
BASE_PASSWORD=YourStrongPass123!
```
Optionally set TEST_EXISTING_EMAIL and TEST_EXISTING_PASSWORD to use an existing account for positive login test.

## Test Coverage & Known Limitations
- Covers: new user signup (unique aliasing), re-login, logout, negative login cases, weak password validation, and basic multi-browser runs.
- Known limitations:
  - If CAPTCHA or email verification appears during signup, the tests will fail — manual intervention required.
  - Selectors are generic; you should update selectors to match the real site structure.

## Notes
- All tests are written in plain JavaScript (no TypeScript).
- Use Playwright's `--grep` flag to filter tests by tags like `@signup` and `@login`.
```

---

End of scaffold. Save files into the corresponding paths in your repo and run `npm install` then `npx playwright install` to prepare browsers.
