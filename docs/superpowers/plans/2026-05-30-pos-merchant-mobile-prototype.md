# POS Merchant Mobile Prototype Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a front-end-only, mobile-first high-fidelity POS merchant app prototype with 10 designed screens and clickable navigation.

**Architecture:** Use a small Vite React app with local mock data, one top-level `App` state machine for route selection, and focused presentational components. The app renders a centered 375px mobile canvas on desktop and uses bottom navigation for the four main sections.

**Tech Stack:** Vite, React, TypeScript, CSS, local mock data, lucide-react icons.

---

## File Structure

- Create `package.json`: npm scripts and dependencies.
- Create `index.html`: Vite HTML shell.
- Create `tsconfig.json`: TypeScript compiler settings.
- Create `vite.config.ts`: Vite React configuration.
- Create `src/main.tsx`: React entrypoint.
- Create `src/App.tsx`: route state, page composition, click handlers.
- Create `src/data/mock.ts`: local POS merchant mock data.
- Create `src/styles.css`: mobile canvas, retail warm theme, page and component styling.

## Tasks

### Task 1: Project Scaffold

**Files:**
- Create: `package.json`
- Create: `index.html`
- Create: `tsconfig.json`
- Create: `vite.config.ts`
- Create: `src/main.tsx`

- [ ] **Step 1: Add npm project metadata and scripts**

Create `package.json`:

```json
{
  "name": "pos-merchant-mobile-prototype",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite --host 127.0.0.1",
    "build": "tsc && vite build",
    "preview": "vite preview --host 127.0.0.1"
  },
  "dependencies": {
    "@vitejs/plugin-react": "^5.0.0",
    "vite": "^7.0.0",
    "typescript": "^5.8.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "lucide-react": "^0.468.0"
  },
  "devDependencies": {}
}
```

- [ ] **Step 2: Add Vite HTML shell**

Create `index.html`:

```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>POS 商家端移动后台原型</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 3: Add TypeScript and Vite config**

Create `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["DOM", "DOM.Iterable", "ES2020"],
    "allowJs": false,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "module": "ESNext",
    "moduleResolution": "Node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx"
  },
  "include": ["src"],
  "references": []
}
```

Create `vite.config.ts`:

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
});
```

- [ ] **Step 4: Add React entrypoint**

Create `src/main.tsx`:

```tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";

createRoot(document.getElementById("root") as HTMLElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
```

- [ ] **Step 5: Install dependencies and verify scaffold**

Run: `npm install`

Expected: dependencies install and `package-lock.json` is created.

Run: `npm run build`

Expected: build fails until `src/App.tsx` and `src/styles.css` exist, proving the scaffold is wired to the intended entrypoint.

### Task 2: Mock Data

**Files:**
- Create: `src/data/mock.ts`

- [ ] **Step 1: Add typed local POS data**

Create `src/data/mock.ts` with store, metrics, orders, inventory, products, member, messages, and report data used by the UI. Export named constants so pages can render without remote services.

- [ ] **Step 2: Verify TypeScript can import data**

Run: `npm run build`

Expected: still fails until `App.tsx` exists, but `src/data/mock.ts` has no TypeScript syntax errors.

### Task 3: App Screens and Navigation

**Files:**
- Create: `src/App.tsx`

- [ ] **Step 1: Implement route model**

Define `type Screen = "login" | "dashboard" | "workbench" | "order" | "inventory" | "products" | "member" | "messages" | "reports" | "profile";`.

- [ ] **Step 2: Implement 10 screens**

Create screen components inside `src/App.tsx` for Login, Dashboard, Workbench, OrderDetail, InventoryAlert, ProductManagement, MemberDetail, MessageCenter, Reports, and Profile. Each screen must have real visible content from the mock data.

- [ ] **Step 3: Implement clickable navigation**

Wire bottom navigation to Dashboard, Workbench, Messages, and Profile. Wire dashboard reminder cards and workbench cards to the relevant detail pages. Every detail screen must provide a back button.

- [ ] **Step 4: Verify route coverage**

Run: `Select-String -Path src/App.tsx -Pattern 'LoginScreen|DashboardScreen|WorkbenchScreen|OrderDetailScreen|InventoryAlertScreen|ProductManagementScreen|MemberDetailScreen|MessageCenterScreen|ReportsScreen|ProfileScreen'`

Expected: all 10 screen component names are present.

### Task 4: Retail Warm Mobile Styling

**Files:**
- Create: `src/styles.css`

- [ ] **Step 1: Add mobile canvas and reset**

Set global layout, center a 375px app shell, and keep the prototype readable on desktop.

- [ ] **Step 2: Add retail warm visual system**

Define warm surface colors, orange primary action, rounded cards, status chips, bottom navigation, and dense list styles.

- [ ] **Step 3: Add responsive fallback**

For viewports below 420px, make the shell full width and full height without desktop shadow.

- [ ] **Step 4: Verify visual tokens**

Run: `Select-String -Path src/styles.css -Pattern '#ea580c|#fff7ed|border-radius|bottom-nav'`

Expected: warm palette, rounded styling, and bottom nav styles are present.

### Task 5: Build and Browser Verification

**Files:**
- Modify: none unless verification finds a defect.

- [ ] **Step 1: Run production build**

Run: `npm run build`

Expected: TypeScript and Vite build complete successfully.

- [ ] **Step 2: Start local dev server**

Run: `npm run dev -- --port 5173`

Expected: local URL is available at `http://127.0.0.1:5173/`.

- [ ] **Step 3: Verify visible requirements**

Open `http://127.0.0.1:5173/` and confirm:

- Default logged-in flow can reach the dashboard after tapping login.
- Dashboard first screen highlights 今日实收.
- Bottom navigation labels are 驾驶舱 / 工作台 / 消息 / 我的.
- Workbench cards navigate to order, product, inventory, and member pages.
- The visual style is warm retail and rounded, not a desktop admin table.

- [ ] **Step 4: Commit frontend implementation**

Run:

```powershell
git add package.json package-lock.json index.html tsconfig.json vite.config.ts src docs/superpowers/plans/2026-05-30-pos-merchant-mobile-prototype.md
git commit -m "feat: add POS merchant mobile prototype"
```
