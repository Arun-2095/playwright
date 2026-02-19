import { test, expect } from "@playwright/test";

// Example: Auth setup using storage state
// This test will authenticate and save the storage state for reuse

test("login and save auth state", async ({ page }) => {
  await page.goto("http://localhost:5173/login"); // Update with your login route
  // Save authentication state to a file
  await page.context().storageState({ path: "e2e/auth.json" });
});

// Usage: In your playwright.config.js, you can use this storage state for authenticated tests:
// use: { storageState: 'e2e/auth.json' }
