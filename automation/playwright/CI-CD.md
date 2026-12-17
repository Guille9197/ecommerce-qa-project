# CI/CD – GitHub Actions

## 1. Overview

This project uses GitHub Actions to automatically execute Playwright UI tests whenever code is pushed to the `main` branch or a pull request is created targeting `main`.

The workflow also supports manual execution through GitHub Actions.

## 2. Workflow Configuration

**Workflow file:** `.github/workflows/playwright.yml`

**Environment:**
- Operating System: Ubuntu Latest
- Node.js: 22
- Test Framework: Playwright
- Browser: Chromium

**Workflow triggers:**
- Push to `main`
- Pull request targeting `main`
- Manual execution (`workflow_dispatch`)

## 3. Pipeline Execution

The workflow performs the following steps:

1. Checkout the repository.
2. Set up Node.js.
3. Install dependencies using `npm ci`.
4. Install Playwright Chromium and its system dependencies.
5. Execute automated tests using:

```bash
npx playwright test --project=chromium
```

6. Upload the Playwright HTML report as a GitHub Actions artifact.

The HTML report artifact is retained for 14 days.

## 4. CI-Specific Configuration

The Playwright configuration uses different settings for local and CI execution.

| Setting | CI Configuration |
|---|---|
| Retries | 2 |
| Workers | 1 |
| `forbidOnly` | Enabled |
| Trace | On first retry |
| `slowMo` | 0 |

Retries help identify intermittent failures, while a single worker provides more controlled test execution.

## 5. First CI Execution Results

**Workflow:** Playwright UI Tests  
**Trigger:** Push to `main`  
**Execution time:** 3 minutes 42 seconds

| Result | Tests | Percentage |
|---|---:|---:|
| Passed | 20 | 76.9% |
| Failed | 2 | 7.7% |
| Flaky | 4 | 15.4% |
| Total | 26 | 100% |

### Failed Tests

| Test ID | Test Case | Result |
|---|---|---|
| TC-AUTO-009 | Delete registered account | Failed – 30-second timeout |
| TC-AUTO-001 | Homepage loads successfully (nopCommerce) | Failed – investigation pending |

### Flaky Tests

The following tests initially failed but passed after Playwright retries:

- TC-AUTO-010 – Logout user
- TC-AUTO-013 – Verify product quantity in cart
- TC-AUTO-014 – Remove product from cart
- TC-AUTO-018 – Search for a non-existing product

Flaky tests indicate inconsistent execution and should be investigated rather than considered fully stable.

## 6. Pipeline Status and Analysis

The first CI execution successfully completed the following infrastructure steps:

- Repository checkout
- Node.js setup
- Dependency installation
- Playwright Chromium installation
- HTML report upload

However, the overall workflow was marked as **Failed** because the automated test execution step reported failed tests.

This is expected behavior for a quality gate: test failures remain visible and are not ignored.

The first execution confirms that the GitHub Actions pipeline is operational, while also identifying test stability issues that require further investigation.

## 7. Current Limitations

- CI currently executes automated tests using Chromium only.
- Firefox and WebKit are configured in Playwright but are not included in this CI workflow.
- Some automated tests remain unstable or require further investigation.
- The HTML report is temporarily available as a GitHub Actions artifact with a 14-day retention period.

## 8. Future Improvements

- Investigate and resolve the failed automated tests.
- Reduce flaky test execution.
- Expand CI coverage to Firefox and WebKit.
- Improve test reporting and execution stability.

## 9. Evidence

Screenshots of the GitHub Actions workflow and its first execution are stored in the project's evidence directory.

