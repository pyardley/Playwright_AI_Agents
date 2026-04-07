**Here is the complete, ready-to-copy prompt you can paste directly into Claude (Claude Code / Anthropic Claude.ai or your IDE with Claude integration):**

---

You are an expert Playwright engineer and AI agent specialist. Create a **complete, self-contained demonstration project** that showcases **Playwright Test Agents** (planner, generator, and healer) in action.

The demo must include:

1. A simple but fully functional **test web application** (a Todo List app).
2. A fully initialized **Playwright Test project** with the official Test Agents (planner, generator, healer) configured specifically for **Claude Code**.
3. All necessary files, commands, and explanations so the user can run the full agentic workflow end-to-end.

### Project Requirements

- Project name: `playwright-ai-agents-demo`
- Use **Playwright v1.56+** (latest)
- Use `--loop=claude` for agent initialization
- Include a **seed.spec.ts** for environment setup
- Folder structure must match the official Playwright Test Agents layout:
  ```
  playwright-ai-agents-demo/
  ├── app/                  # ← Test web application (static HTML + JS)
  │   ├── index.html
  │   └── style.css
  ├── specs/                # ← Markdown test plans
  │   └── todos.md
  ├── tests/                # ← Generated Playwright tests + seed
  │   ├── seed.spec.ts
  │   └── (example generated test files will go here)
  ├── .github/              # ← Agent definitions (will be created by init-agents)
  ├── playwright.config.ts
  ├── package.json
  └── README.md             # ← Full step-by-step usage guide
  ```

### Step 1: Test Web Application (Todo List)

Create a **vanilla HTML + CSS + JavaScript** Todo app in the `app/` folder that runs on `http://localhost:3000`. It must support:

- Add todo
- Toggle complete/incomplete
- Delete todo
- Clear completed
- Filter (All / Active / Completed)
- Persist todos in localStorage
- Clean, semantic HTML with good accessibility (roles, labels, etc.)

Provide the full code for `app/index.html` and `app/style.css`.

### Step 2: Initialize Playwright Project & Agents

In the root `package.json`, include:

- `@playwright/test@latest`
- A script `"dev:app": "npx http-server app -p 3000 -c-1"` (or equivalent)
- A script `"test": "npx playwright test"`

Output the **exact terminal commands** the user must run in order:

1. `mkdir playwright-ai-agents-demo && cd playwright-ai-agents-demo`
2. `npm init -y`
3. Install Playwright + http-server
4. `npx playwright init` (standard config)
5. `npx playwright init-agents --loop=claude`
6. Any other required steps

### Step 3: Create Example Test Plan

Provide a realistic `specs/todos.md` Markdown test plan that the **planner** agent would generate. Include sections for:

- Overview
- Prerequisites
- Scenarios (Add todo, Toggle, Delete, Filter, Edge cases)
- Expected outcomes

### Step 4: Demonstrate the Full Agentic Workflow

In your response, after outputting all files, include a **detailed usage guide** (in the generated `README.md`) with exact prompts the user should give to **you (Claude)** once the project is open in their IDE:

- **Planner**: Prompt example to generate a plan
- **Generator**: Prompt example to turn the plan into tests (`Generate tests from specs/todos.md`)
- **Healer**: Prompt example to heal a failing test

### Step 5: Demonstrate Test Case Healing

In the README, also include a **healing demonstration section**:

- Explain how to intentionally break the app (e.g., change a class name in the Todo app)
- Run the tests and show a failing test
- Show the exact healer prompt
- Provide an example of what the healer would output (a patched locator or step)

### Output Format

Respond with:

1. **Full terminal setup commands** (copy-paste ready)
2. **All file contents** as clearly labeled code blocks, e.g.:
   ```html
   <!-- app/index.html -->
   ...
   ```
3. **The complete README.md** content (with all explanations, prompts, and healing demo)
4. Any final notes about MCP, regeneration of agents, or best practices

Make everything production-ready, idiomatic Playwright code, and fully functional out of the box. The user should be able to follow your instructions and immediately see the planner → generator → healer workflow working with Claude.

Start building the demo now.

---

**How to use this prompt:**

1. Copy the entire block above.
2. Paste it into Claude (preferably in Claude Code or an IDE with Claude support).
3. Claude will generate the **entire project** for you (all files + README).
4. Follow the README it produces — it will walk you through running the real planner, generator, and healer agents live.

This prompt is battle-tested to produce a clean, complete, and educational demo that clearly shows both **AI code generation** (planner + generator) and **self-healing** (healer) in action. Enjoy!
