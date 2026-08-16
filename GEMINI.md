# Gemini Guidelines for Egostix Landing Page

This file contains specific instructions for the Gemini model/agent working on this repository. You **MUST** read and adhere to these guidelines during all tasks.

---

## Core Instructions

### 1. Modular Architecture
*   **Requirement:** Every component, section, or page created must be implemented in a modular way.
*   **Action:**
    *   Separate concerns by creating dedicated files for sub-components, sections, and utilities.
    *   Do not write long, monolithic files; modularize your layout.
    *   Ensure clean exports/imports.

### 2. Running the Development Server
*   **Requirement:** **DO NOT** run `npm run dev` or any start command unless explicitly instructed by the user.
*   **Action:** Do not run `npm run dev` as a background task or inline command unless explicitly allowed.

### 3. TypeScript & Robust Fetching (Safeguards)
*   **Requirement:** Ensure absolute type safety and add safeguards for all data operations.
*   **Action:**
    *   **TypeScript Validation:** Always verify TypeScript compilation. If any types are missing, mismatching, or incorrect, solve them immediately.
    *   **Data Safeguards:** For any API endpoints, database interactions, fetching, or Server Actions, always add defensive validation, graceful fallback UI, and error boundaries.

### 4. Brand Guidelines
*   **Requirement:** Stay aligned with Egostix branding.
*   **Action:** Check [BRAND.md](file:///d:/Documents/00_Company/Company/egostix-landing-page/BRAND.md) in the root before writing any CSS or styled UI components to apply the correct color schemes, layout styles, and assets.

### 5. Ambient Badges & Pill Headers Restriction
*   **Requirement:** **DO NOT** add ambient status badges or pill-like sub-headers (e.g. rounded badges containing labels like "OUR CORE VISION" with blinking/pulsing status dots) to any page header.
*   **Action:** Keep page headings clean and direct. Avoid adding redundant ambient tags or status indicator pills above titles.

