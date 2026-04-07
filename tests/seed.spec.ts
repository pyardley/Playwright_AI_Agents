import { test, expect } from "@playwright/test";

/**
 * Seed spec — runs before other tests to ensure the environment is clean.
 * Clears localStorage so each test suite starts with a fresh Todo state.
 */
test.describe("Environment Setup", () => {
  test("should load the Todo app and clear any existing state", async ({
    page,
  }) => {
    // Navigate to the app
    await page.goto("/");

    // Clear localStorage to reset todos
    await page.evaluate(() => localStorage.clear());

    // Reload to apply cleared state
    await page.reload();

    // Verify the app loaded correctly
    await expect(
      page.getByRole("heading", { name: "Todo List" }),
    ).toBeVisible();

    // Verify the input is present and empty
    const input = page.getByPlaceholder("What needs to be done?");
    await expect(input).toBeVisible();
    await expect(input).toBeEmpty();

    // Verify the todo list is empty
    const todoItems = page.getByRole("listitem");
    await expect(todoItems).toHaveCount(0);

    // Verify the item count shows 0
    await expect(page.getByText("0 items left")).toBeVisible();
  });
});
