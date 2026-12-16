# UI Automation Testing – Playwright

## Overview

This module contains automated UI tests developed using Playwright to validate key e-commerce functionalities.

The automation suite covers user registration, login, product navigation, shopping cart interactions, and other essential user flows.

## Tools and Technologies

- Playwright
- JavaScript
- Node.js
- Visual Studio Code
- Chromium

## Execution

Run all automated tests:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Open the HTML report:

```bash
npx playwright show-report
```

## Current Execution Results

| Metric | Result |
|---|---:|
| Total tests | 26 |
| Passed | 23 |
| Failed | 3 |
| Pass rate | 88.5% |

## Known Issues

The following tests require further investigation:

- TC-AUTO-008: Account registration.
- TC-AUTO-009: Account deletion.
- TC-AUTO-001: Homepage loading in nopCommerce.

These tests remain in the suite and are not considered successfully validated.

Potential causes include synchronization issues, dynamic website behavior, and environment-related problems. Further investigation is required to identify the root causes.

## Current Status

**Status: Temporarily completed – Pending stabilization**

The initial UI automation implementation has been completed. Most tests are passing, while three tests remain under investigation.

The current results are documented and will be revisited during a future stabilization phase.

## Next Steps

- Investigate and stabilize the remaining failed tests.
- Improve test reliability and synchronization.
- Integrate Playwright tests into a GitHub Actions CI pipeline.
- Preserve HTML reports and execution evidence.