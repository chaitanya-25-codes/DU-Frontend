# DU — Document Understanding (Frontend)

A small React + TypeScript + Vite frontend for uploading a document (PDF/DOCX), providing context, and submitting it to a backend LLM service for analysis.

---

## 🚀 Implemented functionality

- Multi-step form flow (Upload → Additional details → Confirm) using `react-router` and local state ✅
- File upload (PDF / DOCX) with a file input and selected filename preview ✅
- Client-side validation with **Zod** (file must be provided; description must be 10–1000 characters) ✅
- Submit form as `FormData` to backend endpoint `/api/submit` (default: `http://127.0.0.1:8000/api/submit`) using `axios` ✅
- Loading / status UI while the backend processes the file and displays the LLM response when available ✅
- Simple, responsive UI styled with **Tailwind CSS** ✅
- Unit / component tests with **Vitest** and **@testing-library/react** ✅

---

## 🧩 Key components

- `src/components/FileUpload.tsx` — file picker and display
- `src/components/userInputDetails.tsx` — additional details textarea
- `src/components/Confirmation.tsx` — final confirmation view before submit
- `src/components/multistepform/*` — stepper, step content wrapper and form orchestration
- `src/components/llmResponseUi.tsx` — submits to backend and shows response/status
- `src/validation/FormValidate.tsx` — Zod-based step validation
- `src/zod_schema/Schema.tsx` — validation schema and types

---

## 📦 Packages used

**Dependencies** (runtime):
- react, react-dom — UI library
- react-router-dom — routing between `/` and `/analysis`
- tailwindcss — utility-first styling
- zod — schema validation
- framer-motion — animation utilities (available)
- @fontsource/inter, @fontsource/source-serif-4 — fonts

**HTTP client:**
- axios — used to POST the file and description to the backend (if `axios` is missing, install with `npm i axios`)

**Dev & testing:**
- vite, @vitejs/plugin-react — dev server + build
- typescript — type checking
- vitest, @testing-library/react, @testing-library/jest-dom — testing
- eslint — linting

> Note: The project uses `axios` in `src/components/llmResponseUi.tsx`. Ensure `axios` is installed in `package.json` if it is not already.

---

## 🧭 How to run

1. Install dependencies

```bash
npm install
# or
pnpm install
```

2. Start dev server

```bash
npm run dev
```

Open http://localhost:5173 (or the port Vite logs) in your browser.

3. Run tests

```bash
npm run test
npm run test:ui   # interactive test UI
npm run test:coverage
```

4. Build for production

```bash
npm run build
```

---

## ⚠️ Backend requirement

The frontend expects a backend endpoint at `http://127.0.0.1:8000/api/submit` that accepts `multipart/form-data` with the fields:
- `file` — the uploaded file
- `description` — the user-provided context/details

The backend should return a JSON response containing an `llm_response` field to display the AI analysis.

---

## ✅ Validation rules (client-side)

- `file` must be provided (Zod: instance of `File`) — error: "Please upload a file"
- `description` must be between 10 and 1000 characters — error: "Please provide more details (at least 10 characters)"

---

## ✨ Notes & future tasks

- Add `axios` to `package.json` dependencies if missing (current code imports it).
- Consider adding upload size limits and accepted MIME checks on both client and server.
- Enhance accessibility and add E2E tests.

---

If you'd like, I can also update `package.json` to add `axios` and add a short example of the expected backend response payload. Would you like me to do that? 🔧
