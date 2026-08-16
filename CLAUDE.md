# Claude Guidelines for Egostix Landing Page

This file contains specific instructions for the Claude model/agent working on this repository. You **MUST** read and adhere to these guidelines during all tasks.

---

## Core Instructions

### 1. Modular Architecture
*   **Requirement:** Every component, section, or page created must be implemented in a modular way.
*   **Action:**
    *   Decompose complex UI into small, focused sub-components.
    *   Ensure each component has a clear boundary, clean exports, and resides in the appropriate directory (e.g., `@/components/ui/`, `@/components/Section/`, `@/components/Global/`).
    *   Import only what is needed, and keep imports clean.

### 2. Running the Development Server
*   **Requirement:** **DO NOT** run `npm run dev` or any start command unless explicitly instructed by the user.
*   **Action:** Do not invoke dev server running tasks until specified.

### 3. TypeScript & Robust Fetching (Safeguards)
*   **Requirement:** Ensure absolute type safety and add safeguards for all data operations.
*   **Action:**
    *   **TypeScript Check:** Proactively check for type check issues whenever you create/modify any component. Resolve them immediately.
    *   **Safeguards & Fallbacks:** For all API routes, Server Actions, or fetching, add validation, try-catch handlers, error logs, and elegant UI fallback states to prevent breaks.

### 4. Brand Guidelines
*   **Requirement:** Stay aligned with Egostix branding.
*   **Action:** Before creating any UI elements, check [BRAND.md](file:///d:/Documents/00_Company/Company/egostix-landing-page/BRAND.md) in the root to ensure proper color combinations, layout rules, and typography usage.

### 5. Ambient Badges & Pill Headers Restriction
*   **Requirement:** **DO NOT** add ambient status badges or pill-like sub-headers (e.g. rounded badges containing labels like "OUR CORE VISION" with blinking/pulsing status dots) to any page header.
*   **Action:** Keep page headings clean and direct. Avoid adding redundant ambient tags or status indicator pills above titles.

