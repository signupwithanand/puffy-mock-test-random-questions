**Project:** Puffy Mock Test — Local Run Instructions

**Purpose:** Step-by-step instructions to run this project locally on Windows (PowerShell), macOS, and Linux.

**Prerequisites**
- **Node.js:** Install Node.js 18 or newer (LTS recommended). `npm` is included with Node.js.
- **Network:** Internet access to install dependencies and reach Gemini API.

**Quick overview**
- Install dependencies: `npm install`
- Provide your Gemini API key in `.env.local`
- Start the dev server: `npm run dev` (Vite default: `http://localhost:5173`)

**Recommended Node version check**
Run this to verify Node/NPM versions:
```powershell
node -v
npm -v
```

**Setup & Run (Windows — PowerShell)**
1. Open PowerShell and change to the project directory (replace with your local project path):
```powershell
cd 'C:\path\to\your\project'
```
2. Install dependencies:
```powershell
npm install
```
3. Create `.env.local` containing your Gemini API key (replace `YOUR_REAL_KEY`):
```powershell
Set-Content -Path .env.local -Value 'GEMINI_API_KEY=YOUR_REAL_KEY'
```
4. Start the development server:
```powershell
npm run dev
```
5. Open your browser to `http://localhost:5173` (Vite default).

**Setup & Run (macOS / Linux — bash)**
1. Open a terminal and change to the project directory (replace with your local project path):
```bash
cd /path/to/your/project
```
2. Install dependencies:
```bash
npm install
```
3. Create `.env.local` containing your Gemini API key (replace `YOUR_REAL_KEY`):
```bash
echo "GEMINI_API_KEY=YOUR_REAL_KEY" > .env.local
```
4. Start the development server:
```bash
npm run dev
```
5. Open your browser to `http://localhost:5173`.

**Build & Preview**
- Build for production:
```bash
npm run build
```
- Preview the production build locally:
```bash
npm run preview
```

**Environment variable details**
- The project expects `GEMINI_API_KEY` to be present in `.env.local` at the repository root. The project already includes `vite.config.ts` which reads `process.env.GEMINI_API_KEY` at build time.
- Example `.env.local` content:
```
GEMINI_API_KEY=sk-REPLACE_WITH_YOUR_KEY
```

**Security & Git**
- `.env.local` is already listed in `.gitignore` in this repo — do NOT commit your real API key to source control.

**Troubleshooting**
- If the dev server fails to start because port `5173` is in use, either stop the process using that port or start Vite on a different port: `npx vite --port 5174`.
- If you get authentication errors from the Gemini API, double-check the `GEMINI_API_KEY` value and ensure your network allows outbound connections.

**Notes**
- This project uses `vite` (dev server), React, and `@google/genai` (Gemini model usage found in `utils/genai.ts`).
- If you prefer `pnpm` or `yarn`, you may use those package managers instead of `npm` (`pnpm install` / `yarn install`).

If you want, I can also open the `.env.local` file and replace the placeholder with a template, or add a short note in the repo about API key rotation — which would you prefer?
