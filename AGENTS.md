# Agent Guidelines for Egostix Landing Page

This file contains critical instructions for AI Agents working on this codebase. You **MUST** read and adhere to these guidelines before performing any task, creating components, pages, or sections.

---

## Core Instructions

### 1. Modular Architecture
*   **Requirement:** Every component, section, or page created must be implemented in a modular way.
*   **Action:**
    *   Keep components self-contained, single-purpose, and reusable.
    *   Expose clean props, types, and interfaces.
    *   Always structure and import components cleanly via standard modular paths (e.g., using `@/components/...`).
    *   Do not write monolith pages; decompose layouts into clean sections.

### 2. Running the Development Server
*   **Requirement:** **DO NOT** run `npm run dev` or any start command unless explicitly instructed by the user.
*   **Action:** Keep the command-line execution restricted to checks/linting unless the user gives permission to start the dev server.

### 3. Type Checking & Robust Fetching (Safeguards)
*   **Requirement:** Ensure absolute type safety and add safeguards for all data operations.
*   **Action:**
    *   **TypeScript Validation:** After creating or modifying any component/section, always check for TypeScript compilation/lint issues. Fix any issues found immediately.
    *   **Backend & Actions:** For any API route creation, Server Action (`"use server"`), or data fetching, you **must** implement robust validation (e.g., Zod schemas or strict type checks).
    *   **Fallback Handling:** Always add safeguard rules, error boundaries, try-catch blocks, and graceful UI fallback states for API calls or database actions to prevent site crashes.

### 4. Alignment with Brand Guidelines
*   **Requirement:** Maintain visual coherence with the design system.
*   **Action:** Whenever creating a new component, page, or section, you **must** consult the [BRAND.md](file:///d:/Documents/00_Company/Company/egostix-landing-page/BRAND.md) file in the root directory to ensure correct colors, font sizes, families, layouts, and asset usages.

### 5. Ambient Badges & Pill Headers Restriction
*   **Requirement:** **DO NOT** add ambient status badges or pill-like sub-headers (e.g. rounded badges containing labels like "OUR CORE VISION" with blinking/pulsing status dots) to any page header.
*   **Action:** Keep page headings clean and direct. Avoid adding redundant ambient tags or status indicator pills above titles.

