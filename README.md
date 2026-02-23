# Preservation Module – Mining & Heavy Industry
### Site Management System v1.0

---

## 🚀 Deploying to Vercel (Step-by-Step)

### What you need
- A free GitHub account → github.com
- A free Vercel account → vercel.com

---

### STEP 1 — Upload this project to GitHub

1. Go to **github.com** and log in
2. Click the **"+"** icon (top right) → **"New repository"**
3. Name it: `preservation-module`
4. Set it to **Public**
5. Click **"Create repository"**
6. On the next page, click **"uploading an existing file"**
7. Drag and drop ALL the files and folders from this project into the upload area
8. Click **"Commit changes"**

---

### STEP 2 — Deploy on Vercel

1. Go to **vercel.com** and log in (use your GitHub account)
2. Click **"Add New Project"**
3. Find your `preservation-module` repository and click **"Import"**
4. Leave all settings as default — Vercel will auto-detect Vite
5. Click **"Deploy"**
6. Wait ~60 seconds ✅

---

### STEP 3 — Share the link

Vercel will give you a URL like:
```
https://preservation-module.vercel.app
```

Share this with your team — works on any browser, phone, tablet, or desktop. No login required.

---

## 📁 Project Structure

```
preservation-module/
├── index.html          ← App entry point
├── vite.config.js      ← Build config
├── vercel.json         ← Vercel deployment config
├── package.json        ← Dependencies
└── src/
    ├── main.jsx        ← React bootstrap
    └── App.jsx         ← Full Preservation Module app
```

---

## 🔧 Modules Included (v1.0)

| Module | Description |
|--------|-------------|
| **Dashboard** | KPIs, overdue alerts, status breakdowns, recent completions |
| **Equipment Register** | Full register with tag, status, criticality, preservation class |
| **Preservation Tasks** | Task records, completion workflow, technician sign-off |
| **Schedules** | Tasks grouped by frequency (Daily → Annual) |
| **Inhibit & Reinstatement Log** | Raise/close inhibits with authority reference tracking |

---

## 🏗️ Coming Next (Planned Modules)

- Capital & Critical Spares
- Materials & Consumables
- Special Tools Register
- Reporting & Export

---

*Built for Mining / Heavy Industry Site Management*
