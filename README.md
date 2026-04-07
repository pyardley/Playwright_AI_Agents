# Playwright AI Agents Demo

A complete demonstration of **Playwright Test Agents** (planner, generator, and healer) using a Todo List application as the test target. This project showcases AI-powered test generation and self-healing with Claude.

## Project Structure

```
playwright-ai-agents-demo/
├── app/                  # Test web application (static HTML + JS)
│   ├── index.html        # Todo List app with full CRUD + filters
│   └── style.css         # Styling
├── specs/                # Markdown test plans
│   └── todos.md          # Test plan for the Todo app
├── tests/                # Generated Playwright tests + seed
│   ├── seed.spec.ts      # Environment setup (clears state)
│   └── (generated tests go here)
├── .claude/agents/       # Agent definitions (created by init-agents --loop=claude)
├── playwright.config.ts  # Playwright configuration
├── package.json
└── README.md             # This file
```

## Prerequisites

- **Node.js** 18+ installed
- **VS Code** with Claude / Copilot extension (or Claude Code CLI)
- A supported AI coding assistant that works with Playwright MCP

---

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Install Playwright Browsers

```bash
npx playwright install
```

### 3. Initialize Playwright Test Agents for Claude

```bash
npx playwright init-agents --loop=claude
```

This creates agent definitions in `.claude/agents/` with instructions for the planner, generator, and healer agents optimized for Claude.

### 4. Verify the App Works

```bash
npm run dev:app
```

Open [http://localhost:4000](http://localhost:4000) in your browser. You should see the Todo List app.

### 5. Run the Seed Test

```bash
npx playwright test seed
```

This verifies the environment is set up correctly.

---

## The Agentic Workflow

The three agents work in sequence: **Planner → Generator → Healer**

### Agent 1: Planner

The planner agent explores your application and creates a structured Markdown test plan.

#### How to Use

Open your AI assistant (Claude Code, VS Code with Claude, etc.) and use this prompt:

```
@planner Explore the Todo app at http://localhost:4000 and create a comprehensive
test plan. Examine all features: adding todos, toggling completion, deleting items,
filtering (All/Active/Completed), clearing completed, and localStorage persistence.
Save the plan to specs/todos.md
```

> **Note:** A pre-written test plan already exists at `specs/todos.md`. You can use it directly or have the planner generate a fresh one.

#### What Happens

- The planner uses MCP tools to navigate the app
- It takes accessibility snapshots of the page
- It identifies interactive elements, flows, and edge cases
- It outputs a structured Markdown plan with scenarios, steps, and expected outcomes

---

### Agent 2: Generator

The generator agent reads a test plan and produces runnable Playwright test files.

#### How to Use

```
@generator Read the test plan at specs/todos.md and generate Playwright test files
for all scenarios. Use role-based locators, proper assertions, and follow Playwright
best practices. Output the tests to the tests/ directory.
```

#### What Happens

- Reads the Markdown plan from `specs/todos.md`
- Generates TypeScript test files using Playwright's API
- Validates selectors against the live app via MCP (accessibility tree, page state)
- Produces files like:
  - `tests/add-todo.spec.ts`
  - `tests/toggle-todo.spec.ts`
  - `tests/delete-todo.spec.ts`
  - `tests/filter-todos.spec.ts`
  - `tests/persistence.spec.ts`
  - `tests/edge-cases.spec.ts`

#### Example Generated Test

```typescript
import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

test("should add a new todo", async ({ page }) => {
  await page.getByPlaceholder("What needs to be done?").fill("Buy groceries");
  await page.getByRole("button", { name: "Add todo" }).click();

  await expect(page.getByRole("listitem")).toHaveCount(1);
  await expect(page.getByText("Buy groceries")).toBeVisible();
  await expect(page.getByText("1 item left")).toBeVisible();
});
```

#### Run the Generated Tests

```bash
npx playwright test
```

Or in headed mode to watch:

```bash
npx playwright test --headed
```

---

### Agent 3: Healer

The healer agent automatically repairs failing tests by inspecting the live app state.

#### How to Use

```
@healer The test "should add a new todo" in tests/add-todo.spec.ts is failing.
Replay the failing test, inspect the current UI state, identify the issue,
and fix the test code.
```

#### What Happens

1. Replays the failing test steps
2. Inspects the current DOM / accessibility tree via MCP
3. Identifies the root cause (broken locator, changed text, missing wait, etc.)
4. Patches the test with a fix (e.g., updated locator, added wait)
5. Re-runs to verify the fix works
6. Repeats if needed (with guardrails to prevent infinite loops)

---

## Healing Demonstration

This section walks you through an intentional break-and-heal cycle.

### Step 1: Verify Tests Pass

```bash
npx playwright test
```

All tests should pass (green).

### Step 2: Break the App

Simulate a UI change by editing `app/index.html`. For example, change the Add button label:

**Before:**

```html
<button type="submit" id="add-btn" aria-label="Add todo">Add</button>
```

**After:**

```html
<button type="submit" id="add-btn" aria-label="Create task">Create</button>
```

### Step 3: Run Tests — Observe Failure

```bash
npx playwright test
```

Tests that locate the button by `{ name: 'Add todo' }` will fail:

```
Error: locator.click: Error: strict mode violation:
  getByRole('button', { name: 'Add todo' }) resolved to 0 elements
```

### Step 4: Invoke the Healer

Use this prompt in your AI assistant:

```
@healer The tests in tests/add-todo.spec.ts are failing because the "Add todo"
button was renamed to "Create task". Replay the failing tests, inspect the
current page state, and fix the locators to match the updated UI.
```

### Step 5: Healer Output

The healer will:

1. **Inspect** the page via MCP accessibility snapshot
2. **Identify** that the button now has `aria-label="Create task"` and text "Create"
3. **Patch** the test:

```typescript
// Before (broken)
await page.getByRole("button", { name: "Add todo" }).click();

// After (healed)
await page.getByRole("button", { name: "Create task" }).click();
```

4. **Re-run** the test to confirm it passes

### Step 6: Verify the Fix

```bash
npx playwright test
```

Tests should pass again (green).

---

## Additional Healing Scenarios

| Break Type          | What to Change                                               | Healer Fix                        |
| ------------------- | ------------------------------------------------------------ | --------------------------------- |
| **Locator drift**   | Change `aria-label="Add todo"` to `aria-label="Create task"` | Updates role locator name         |
| **Class rename**    | Change `.todo-item` to `.task-item` in HTML/CSS              | Switches to role-based locator    |
| **Text change**     | Change "items left" to "remaining" in JS                     | Updates text assertion            |
| **DOM restructure** | Wrap todo items in extra `<div>`                             | Adjusts locator chain             |
| **ID removal**      | Remove `id="todo-input"`                                     | Falls back to placeholder locator |

---

## Useful Commands

| Command                                    | Description                      |
| ------------------------------------------ | -------------------------------- |
| `npm run dev:app`                          | Start the Todo app on port 4000  |
| `npm test`                                 | Run all Playwright tests         |
| `npm run test:headed`                      | Run tests in headed browser mode |
| `npm run test:ui`                          | Open Playwright UI mode          |
| `npx playwright show-report`               | View the HTML test report        |
| `npx playwright init-agents --loop=claude` | Regenerate agent definitions     |

---

## Tips & Best Practices

1. **Regenerate agents after Playwright updates** — new tools and instructions may be added:

   ```bash
   npx playwright init-agents --loop=claude
   ```

2. **Use semantic HTML** — Agents work best with accessible markup (roles, labels, ARIA attributes). This Todo app is designed with accessibility in mind.

3. **Start with the seed** — `seed.spec.ts` ensures a clean state. All generated tests should clear localStorage before each test.

4. **Review healed tests** — The healer is powerful but not infallible. Always review patches for critical test paths.

5. **MCP provides real-time context** — The agents don't guess at selectors; they inspect the live accessibility tree, making generated and healed tests more resilient than codegen alone.

6. **Guardrails exist** — The healer will skip tests it can't fix (e.g., actual backend bugs) rather than masking real failures.

---

## Troubleshooting

**"Cannot find module '@playwright/test'"**
Run `npm install` to install dependencies.

**"Page not loading at localhost:4000"**
The `webServer` config in `playwright.config.ts` automatically starts the server. If it fails, run `npm run dev:app` manually first.

**"init-agents command not found"**
Ensure you have Playwright v1.56+: `npx playwright --version`

**Agents not responding in IDE**
Make sure your AI assistant supports custom agents/MCP tools. Check `.claude/agents/` for the generated agent definition files.

---

## License

MIT
