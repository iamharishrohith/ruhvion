# EMARA Connect — Design System & Screen Architecture

Private Shareholder Portal for **EMARA Sovereign Capital Ltd.** (DIFC Regulated · Tier 1 Custody), built on the **Obsidian Sovereign** design system.

---

## 1. Project Structure

```text
Emara_connect/
├── index.html                                  # Interactive Screen Gallery & Prototype Navigator
├── README.md                                   # Architecture analysis, screen map & gap report
├── design-system/
│   ├── DESIGN.md                               # Obsidian Sovereign design system specification
│   └── tailwind.config.js                      # Centralized Tailwind CSS theme tokens
└── screens/
    ├── 01-auth-biometric-login/                # Shell: mobile_blank (no bottom nav)
    ├── 02-home-dashboard/                      # Shell: mobile_tab (Home)
    ├── 03-my-contribution-account/             # Shell: mobile_tab (Account)
    ├── 04-investment-portfolio/                # Shell: mobile_tab (Portfolio)
    ├── 05a-investment-detail-uzdpart/          # Shell: mobile_tab (Portfolio > Asset Detail)
    ├── 05b-profit-returns-analytics/           # Shell: mobile_tab (Portfolio / Insights)
    ├── 06-cash-bank-position/                  # Shell: mobile_tab (Treasury / Cash & Bank)
    ├── 07-calendar-governance-meetings/        # Shell: mobile_tab (Calendar)
    ├── 08-notifications-announcements/         # Shell: mobile_tab (Alerts)
    ├── 09-secure-document-vault/               # Shell: mobile_tab (Operations > Vault)
    ├── 10-digital-voting-resolutions/          # Shell: mobile_tab (Governance > Voting)
    ├── 12-queries-complaints-helpdesk/         # Shell: mobile_tab (Operations > Help Desk)
    └── 15-company-profile-governance/          # Shell: mobile_tab (Governance > Profile)
```

Each folder under `screens/` contains:
- `index.html` — standalone Tailwind-CDN HTML prototype
- `screen.png` — rendered visual reference from Stitch

---

## 2. Screen Inventory by Functional Domain

| Domain | ID | Screen | Shell | Primary Heading / Role |
| --- | --- | --- | --- | --- |
| **Access & Identity** | `01` | [Biometric Login & Auth](screens/01-auth-biometric-login/index.html) | `mobile_blank` | Welcome Back (Shareholder ID, Passcode, FaceID) |
| **Core Overview** | `02` | [Shareholder Home Dashboard](screens/02-home-dashboard/index.html) | `mobile_tab` | Good evening, Tariq (Capital Hero, KPI Strip, Quick Ops) |
| **Shareholder Account** | `03` | [My Contribution & Account](screens/03-my-contribution-account/index.html) | `mobile_tab` | My Contribution & Account (Tranches, Receipt Upload) |
| **Capital & Assets** | `04` | [Company Investment Portfolio](screens/04-investment-portfolio/index.html) | `mobile_tab` | Company Investment Portfolio (12 Active Assets) |
| **Capital & Assets** | `05a` | [Investment Detail (UZDPART)](screens/05a-investment-detail-uzdpart/index.html) | `mobile_tab` | Asset Deep-Dive (Long-Term Industrial Expansion) |
| **Capital & Assets** | `05b` | [Profit & Returns Analytics](screens/05b-profit-returns-analytics/index.html) | `mobile_tab` | Profit & Returns Analytics (Yield, IRR, Distributions) |
| **Treasury** | `06` | [Cash & Bank Fund Position](screens/06-cash-bank-position/index.html) | `mobile_tab` | ENBD & ADCB Custody Balances & Liquidity Buffer |
| **Governance** | `07` | [Calendar & Governance Meetings](screens/07-calendar-governance-meetings/index.html) | `mobile_tab` | Calendar & Meetings (AGM, Board Assemblies) |
| **Governance** | `10` | [Digital Voting & Resolutions](screens/10-digital-voting-resolutions/index.html) | `mobile_tab` | Digital Voting & Resolutions (Quorum, Ballot) |
| **Governance** | `15` | [Company Profile & Governance](screens/15-company-profile-governance/index.html) | `mobile_tab` | Governance (Corporate Structure, Mandate, Directors) |
| **Communications** | `08` | [Notifications & Announcements](screens/08-notifications-announcements/index.html) | `mobile_tab` | Notifications & Bulletins (Regulatory Dispatches) |
| **Operations & Vault** | `09` | [Secure Document Vault](screens/09-secure-document-vault/index.html) | `mobile_tab` | Secure Document Vault (Audited Statements, Deeds) |
| **Operations & Vault** | `12` | [Queries, Complaints & Help Desk](screens/12-queries-complaints-helpdesk/index.html) | `mobile_tab` | Shareholder Support Tickets & Inquiries |

---

## 3. Analysis & Identified Gaps

1. **Numbering Collisions & Missing Screens in Source Export**:
   - **Duplicate `page_05`**: Both `Investment Detail (UZDPART)` and `Profit & Returns Analytics` were exported as `page_05_*`. Disambiguated here as `05a-` and `05b-`.
   - **Missing `page_11`, `page_13`, `page_14`**: Likely corresponding to unexported screens referenced in the UI (e.g., **"New Idea"** in Home > Holding Operations, **Capital Audit Report** detail, or **Shareholder Directory / Settings**).
2. **Dead Navigation Links (`href="#"`)**:
   - Bottom navigation tabs (`Home`, `Portfolio`, `Calendar`, `Alerts`, `Account`), KPI cards, and Holding Operations buttons currently point to `#`.
3. **Duplicated Inline Configuration**:
   - Every screen embeds an identical ~1.5 KB `tailwind.config` script block and Google Fonts links; extracted to `design-system/tailwind.config.js` for build-system migration (e.g., Vite / Next.js / React Native Web).
4. **Missing `<title>` Metadata**:
   - All 13 exported HTML files omit `<title>` tags, and 4 screens (`01`, `05a`, `06`, `12`) omit semantic `<h1>` headings.
5. **External Logo Asset Dependency**:
   - Header logos in `02`+ reference hosted `lh3.googleusercontent.com` URLs; should be replaced with local SVG/PNG assets before production or offline deployment.

---

## 4. Recommended Next Steps

- Open `index.html` in a browser (or run `npx serve .` / `python -m http.server`) to preview all 13 screens.
- Wire navigation routes between `screens/*/index.html` if keeping as a clickable HTML prototype, or scaffold a component-based app (React/Next.js/Vue) using `design-system/tailwind.config.js`.
- Clarify/design the missing screens (`11`, `13`, `14` — e.g., *New Idea Submission*, *Capital Audit Report*).
