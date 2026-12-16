
import { test as base, expect } from '@playwright/test';

// Extend Playwright's default page fixture with shared ad handling.
export const test = base.extend({

  page: async ({ page, context }, use) => {

    // Block requests to commonly used third-party advertising domains.
    await context.route(
      /googlesyndication\.com|doubleclick\.net|googleadservices\.com|google-analytics\.com/i,
      async (route) => {
        await route.abort();
      }
    );

    // Close new browser tabs or windows opened during the test.
    context.on('page', async (popup) => {
      await popup.close().catch(() => {});
    });

    // Provide the configured page to the test.
    await use(page);
  }

});

// Export expect so test files can import both from this fixture.
export { expect };
