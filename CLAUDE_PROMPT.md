# 🌟 Claude AI Prompt: AstraGem Codebase Analysis & Optimization

Copy and paste the entire prompt block below directly into Claude, and upload the generated `codebase_bundle.md` file from your workspace root.

***

### Copy the text below:

```text
Hi Claude,

I am sharing the codebase for my project "AstraGem" — a gemstone recommendation and administration dashboard web application. 

I have uploaded a file named `codebase_bundle.md` which contains the complete directory tree layout and the source code of the entire application.

### 🛠️ Tech Stack & Structure Overview:
1. **Monorepo Layout**: It is structured as an npm workspaces project with two main directories at the root:
   - `frontend/`: Built using **Astro v6**, Tailwind CSS v4, Axios, and native Astro layouts/pages.
   - `backend/`: A REST API built using **Node.js**, **Express.js**, and **Mongoose** (connecting to MongoDB).
2. **Key Capabilities**: 
   - Public portal calculates zodiac alignments from DOB and returns gemstone suggestions based on custom admin rules.
   - Private administrative dashboard protected by JWT Auth to manage Client Registrations, Consultations, Gemstone Inventories, and Astrological recommendation mapping rules.

---

### 🎯 Your Goal:
Analyze this codebase, identify bugs, code smells, vulnerabilities, or bad practices, and propose optimizations to make the codebase safer, cleaner, and more robust.

Specifically, please investigate and provide recommendations/code improvements for:

1. **Authentication & Authorization**:
   - Check the JWT authentication implementation, middleware (`backend/middleware/authMiddleware.js`), token generation/hashing, and session handling in Astro (`frontend/src/middleware.js`). Are there any security vulnerabilities, CSRF/XSS risks, or improvements to session lifetimes?
   
2. **Database Schema & Controllers**:
   - Review schemas (`backend/models/`) and CRUD logic (`backend/controllers/`).
   - Check if database relationships are clean (e.g. cascading deletes, validation hooks) and error boundaries are set up properly.
   - Address whether the controllers sanitize inputs properly to prevent MongoDB injection or invalid formats.

3. **Astrological Rules & Zodiac Algorithms**:
   - Inspect the algorithm mapping Dates of Birth (DOBs) to Zodiac signs (`backend/utils/zodiac.js` or `backend/controllers/recommendationController.js`).
   - Look for edge cases (e.g., leap years, date overlap boundaries, time zones) where calculation could fail or assign wrong signs.

4. **Frontend Architecture (Astro + SSR)**:
   - Inspect Astro layout structure, styling, API integrations, and state management (such as form submission handling, cookies, and admin UI views).
   - Are there recommendations for better component composition, modularity, or handling asynchronous queries safely?

5. **Error Handling & Resiliency**:
   - Evaluate general error handling. Are we leaking raw system exceptions to the client? Do we have a proper catch-all error handler on the Express server?

---

### 📝 Output Format:
Please present your analysis in the following sections:
1. **Critical Vulnerabilities & Security Risks** (High Priority bugs or flaws with exact code fixes).
2. **Code Smells & Logic Errors** (Edge cases in calculations or database handling with refactoring recommendations).
3. **Architecture & Visual Improvements** (Suggestions on how to make frontend components, SSR logic, or code patterns cleaner).
4. **Refactored Code Files** (Provide the updated version of any file containing major modifications).
```
