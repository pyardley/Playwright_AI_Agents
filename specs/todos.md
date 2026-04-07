# Todo App — Test Plan

## Overview

This test plan covers the core functionality of the Todo List application at `http://localhost:4000`. The app allows users to create, complete, delete, and filter todo items with localStorage persistence.

## Prerequisites

- The Todo app is running on `http://localhost:4000`
- Browser localStorage is cleared before each test scenario (handled by `seed.spec.ts`)
- Tests use Playwright with Chromium (primary), Firefox, and WebKit

---

## Scenario 1: Add a New Todo

**Description:** User adds a new todo item via the input form.

### Steps

1. Navigate to the app (`/`)
2. Click on the input field with placeholder "What needs to be done?"
3. Type "Buy groceries"
4. Click the "Add" button (or press Enter)

### Expected Outcomes

- A new todo item "Buy groceries" appears in the list
- The item is unchecked (not completed)
- The input field is cleared after adding
- The count shows "1 item left"

---

## Scenario 2: Add Multiple Todos

**Description:** User adds several todo items.

### Steps

1. Add "Buy groceries"
2. Add "Walk the dog"
3. Add "Read a book"

### Expected Outcomes

- All three items appear in the list in order
- Count shows "3 items left"

---

## Scenario 3: Toggle a Todo Complete

**Description:** User marks a todo as completed by clicking its checkbox.

### Steps

1. Add "Buy groceries"
2. Click the checkbox next to "Buy groceries"

### Expected Outcomes

- The todo item shows a strikethrough style (class `completed`)
- The checkbox is checked
- Count updates to "0 items left"

---

## Scenario 4: Toggle a Todo Back to Active

**Description:** User unchecks a completed todo to make it active again.

### Steps

1. Add "Buy groceries"
2. Check the checkbox (mark complete)
3. Uncheck the checkbox (mark active)

### Expected Outcomes

- The strikethrough is removed
- The checkbox is unchecked
- Count shows "1 item left"

---

## Scenario 5: Delete a Todo

**Description:** User deletes a todo item by clicking the delete button.

### Steps

1. Add "Buy groceries"
2. Hover over the todo item
3. Click the delete button (×)

### Expected Outcomes

- The todo item is removed from the list
- Count shows "0 items left"

---

## Scenario 6: Clear Completed Todos

**Description:** User clears all completed todos at once.

### Steps

1. Add "Buy groceries"
2. Add "Walk the dog"
3. Mark "Buy groceries" as completed
4. Click "Clear Completed"

### Expected Outcomes

- "Buy groceries" is removed from the list
- "Walk the dog" remains
- Count shows "1 item left"
- "Clear Completed" button is hidden (no completed items remain)

---

## Scenario 7: Filter — All

**Description:** The "All" filter shows every todo regardless of status.

### Steps

1. Add "Buy groceries" and "Walk the dog"
2. Mark "Buy groceries" as completed
3. Click the "All" filter button

### Expected Outcomes

- Both items are visible
- The "All" button has the active state

---

## Scenario 8: Filter — Active

**Description:** The "Active" filter shows only uncompleted todos.

### Steps

1. Add "Buy groceries" and "Walk the dog"
2. Mark "Buy groceries" as completed
3. Click the "Active" filter button

### Expected Outcomes

- Only "Walk the dog" is visible
- "Buy groceries" is hidden
- The "Active" button has the active state

---

## Scenario 9: Filter — Completed

**Description:** The "Completed" filter shows only completed todos.

### Steps

1. Add "Buy groceries" and "Walk the dog"
2. Mark "Buy groceries" as completed
3. Click the "Completed" filter button

### Expected Outcomes

- Only "Buy groceries" is visible
- "Walk the dog" is hidden
- The "Completed" button has the active state

---

## Scenario 10: Persistence Across Reload

**Description:** Todos survive a page reload via localStorage.

### Steps

1. Add "Buy groceries"
2. Reload the page

### Expected Outcomes

- "Buy groceries" is still visible after reload
- Count still shows "1 item left"

---

## Scenario 11: Edge Case — Empty Input

**Description:** Submitting an empty input should not create a todo.

### Steps

1. Leave the input field empty
2. Click "Add" or press Enter

### Expected Outcomes

- No todo item is added
- The list remains empty
- Count stays at "0 items left"

---

## Scenario 12: Edge Case — Whitespace-Only Input

**Description:** Submitting whitespace-only input should not create a todo.

### Steps

1. Type " " (spaces only) in the input
2. Press Enter

### Expected Outcomes

- No todo item is added
- The list remains empty

---

## Scenario 13: Edge Case — Long Todo Text

**Description:** A very long todo text should be handled gracefully.

### Steps

1. Type a 200-character string in the input
2. Press Enter

### Expected Outcomes

- The todo is added with the full text
- Text wraps properly within the list item
- No UI overflow or breakage

---

## Test Data

| Todo Text       | Purpose                     |
| --------------- | --------------------------- |
| Buy groceries   | Standard add/toggle/delete  |
| Walk the dog    | Multi-item scenarios        |
| Read a book     | Third item for list tests   |
| (empty string)  | Edge case — empty input     |
| " " (spaces)    | Edge case — whitespace only |
| 200-char string | Edge case — long text       |
