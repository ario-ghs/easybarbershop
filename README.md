# ✂️ Easybarbershop.app — Hair Salon Register

A desktop web app (PWA) for the front-desk PC of a hair salon: log every men's and women's service, product sale and expense in a few taps, and get the daily cash-till report and the monthly stylist accounting instantly.

It replaces an Excel/VBA workbook (`.xlsm`) I built and used at a salon for over a year, keeping its exact calculation logic while fixing its limits.

**Live app:** https://ario-ghs.github.io/easybarbershop/

The app opens with about two months of sample data, so every screen can be tried right away. One click in **Settings** deletes it.

![Entry screen with the live receipt](docs/screenshots/01-entry.png)

## Screenshots

| | |
|---|---|
| **Daily report** – Men, Women, sales, expenses and the cash closing for one day | **Monthly report** – the 15th-to-14th period total, cash in drawer and every section |
| ![Daily report](docs/screenshots/02-daily.png) | ![Monthly report](docs/screenshots/03-monthly.png) |
| **Records** – every entry with filters, search, edit and delete | **Missing fields** – red outlines and a note listing what is missing |
| ![Records](docs/screenshots/09-records.png) | ![Validation](docs/screenshots/07-validation.png) |
| **Staff** – photo, commission and this month's figures per stylist | **Services** – services, products and expense types with usage counts |
| ![Staff](docs/screenshots/04-staff.png) | ![Services](docs/screenshots/05-services.png) |
| **Settings** – language, theme, logo, PIN, backup and sample data | **Minimal gray theme** |
| ![Settings](docs/screenshots/06-settings.png) | ![Gray theme](docs/screenshots/12-gray-theme.png) |
| **Persian (right-to-left)** – entry screen | **Persian** – daily report |
| ![Persian entry](docs/screenshots/08-persian.png) | ![Persian daily report](docs/screenshots/10-persian-daily.png) |
| **Turkish** – the default language | |
| ![Turkish entry](docs/screenshots/11-turkish.png) | |

---

## Features

**Built for the front-desk PC**
- Sidebar navigation, entry form and today's summary side by side
- Keyboard shortcuts: **Enter** = save, **Alt+1…5** = switch pages, **Esc** = close dialogs
- Records shown as a full table; reports laid out as compact framed tables
- A live receipt beside the entry form: the line you are entering appears as a draft and is printed in on save, with the running cash-till total underneath
- Stylists shown as photos (uploaded in Settings) or color-coded initial badges, used consistently in forms and reports
- Custom line icons and embedded fonts (Bricolage Grotesque, IBM Plex Mono, Manrope, Fraunces, Vazirmatn) that work offline
- Installs as a desktop app from Chrome or Edge and works offline

**Fast entry**
- Four entry types: **Men**, **Women**, **Expense**, **Product sale**
- Tap chips instead of typing: service, stylist, customer type, payment method
- Services sorted by how often they are used; optional default price per service
- Default service, expense and product names are shown in Turkish, English or Persian to match the interface (custom names stay as typed)
- Payment methods: **Cash**, **IBAN**, **Card**, **Unpaid**
- Missing fields are outlined in red with a "Required" note, the page scrolls to the first one, and a message lists what is missing
- Date and time are stamped automatically; backdating is possible

**Records**
- Filter by date range, type and payment; full-text search
- Edit or delete any entry (PIN-protected)
- **Unpaid list**: open debts in one tap, mark as paid with the actual method

**Daily report**
- Large date with previous / next day, a date picker and a badge showing whether the day is today, past or future
- Framed tables: Men and Women, product sales and expenses, each split by IBAN, card and cash
- **Cash closing** table in larger type: totals by payment method, expenses and the cash that should be in the drawer
- **Cash in drawer** = cash services − cash expenses; product-sale cash is shown separately, or added with a switch in Settings
- Per-stylist totals and the day's entries; PDF and Excel export

**Monthly report**
- Configurable month start day (default **15th → 14th of next month**, as in the original workbook; set 1 for calendar months) or a custom date range
- Period total first, in the same closing table as the daily report
- Men and Women with the full service list (count and amount), product sales with items, expenses by type × payment method
- Per-stylist: total, by payment method, product sales, salary paid, and an expandable service list
- Export to **Excel** (Summary, Records, Stylists sheets) and **PDF**

**Staff and Services pages**
- Staff: one card per stylist with photo upload, name, commission % and this month's count, revenue and salary paid
- Services: services (men / women / both, default price), products and expense types, each with usage counts; renaming updates past entries

**Settings**
- Salon name, logo, currency (default ₺)
- Languages: **Türkçe**, **English**, **فارسی** (RTL)
- Two themes: **Barber green** (default) and **Minimal gray**
- **Sample data**: about two months of realistic random entries (services, sales, expenses, salaries, unpaid) load on first start so every screen can be explored; one click deletes them
- **Add product-sale cash to the drawer** (off by default): whether the reports, the entry-screen receipt and the exports count product-sale cash in the drawer total
- Optional 4-digit manager PIN (SHA-256 hashed) for the period report, settings and edits
- JSON backup / restore
- **Import the old Excel workbook** (`Gunluk` sheet): old spellings are mapped (e.g., *Nakeit → Nakit*, *Rufle → Röfle*) and duplicates are skipped

## From the old workbook to the app

| Excel / VBA | App |
|---|---|
| `Servisler` sheet + `bay` / `bayan` / `masraflar` macros | Entry screen |
| `Gunluk` log sheet | Records (searchable, editable) |
| `Rapor` daily sheet (day/month/year cells) | Daily report with date navigation |
| `Aylik` sheet (15th–14th period) | Period report with configurable start day |
| `CopyGunlukDataToNewWorkbook` macro (hard-coded `C:\` path) | Excel / PDF export, on any device |
| `ClearGunlukDataWithConfirmation` (double confirm) | Kept, plus JSON backup before clearing |

**Fixed while migrating:**
- Product sales in the daily report had no date filter. They now follow the selected day.
- "Total after expenses" subtracted only cash expenses (141,100 instead of 140,500 in the test period).
- Two stylist blocks showed `#REF!`; stylists were limited to fixed cells. Now unlimited.
- Product sales were not counted in the cash till.
- No way to edit or delete a wrong entry, or track unpaid customers.

**Verified:** importing the original workbook reproduces its period and daily figures exactly (e.g., period total 152,100 ₺: cash 64,350 / IBAN 58,700 / card 29,050; men 78,800 / women 73,300).

## Tech

- Single-file HTML/CSS/JavaScript, no framework, no backend
- `localStorage` for data; service worker for offline use; installable PWA
- Fonts: Bricolage Grotesque, IBM Plex Mono, Manrope, Fraunces, Vazirmatn (SIL Open Font License)
- [xlsx-js-style](https://github.com/gitbrent/xlsx-js-style) for Excel import/export, [jsPDF](https://github.com/parallax/jsPDF) + AutoTable for PDF
- Tested with Playwright

## Install on Windows / macOS

1. Open the live link in **Chrome** or **Edge**.
2. Click the install icon in the address bar (or menu → **Install Easybarbershop.app**).
3. The app opens in its own window, gets a desktop/taskbar shortcut and works offline.

## Data and privacy

All data stays on the device; nothing is sent to a server. Use **Settings → Download backup** regularly. One PC = one register (no multi-device sync yet).

## Files

```
index.html                       app
fonts/                           embedded web fonts (offline)
sw.js                            offline cache
manifest.json                    PWA manifest
icon-192.png, icon-512.png       icons
xlsx.min.js, jspdf*.js           libraries
docs/screenshots/                screenshots used in this README
```

## Changelog

- **v1.7** — App renamed from Salon Kasa to **Easybarbershop.app**. Daily and monthly reports redesigned as compact framed tables (no cards or charts), with a large cash-closing table, a today / past / future badge, comma thousands separators and new bundled fonts (Manrope, Fraunces, Vazirmatn). **Changed default:** v1.6 added cash from product sales to the cash total; the reports now keep it apart from the drawer (cash services − cash expenses). A new switch in Settings adds it back. The entry-screen receipt and the PDF / Excel exports follow the same switch, and the PDF uses comma separators too.
- **v1.6** — Separate **Staff** page (photo, name, commission, this month's figures) and **Services** page (services with section and default price, products, expense types, usage counts); renaming updates past entries. Reports restructured after the original workbook: Men, Women, then the total, expenses, net result and cash closing (monthly keeps the daily revenue chart). New ♂/♀ section icons.
- **v1.5** — Reports laid out as one ordered column (summary, cash till, daily chart, payment methods, men/women, stylists, top services, product sales, expense details; the daily report ends with the day's transactions). Colored dots replaced with minimal icons for payment methods (cash, IBAN, card, unpaid), sections and expense types.
- **v1.4** — Higher contrast between controls and page; daily and monthly reports redesigned (account summary, cash till, daily revenue chart, bar lists with percentages, stylist share bars); stylist photo upload; "Period" renamed to "Monthly".
- **v1.3** — Sample data on first start (with one-click delete), required-field highlighting, translated default names in English and Persian, Minimal gray theme.
- **v1.2** — New visual identity: barber-green rail, live receipt on the entry screen, service tiles, stylist badges, period figures strip, custom icons, embedded offline fonts. 
- **v1.1** — Redesigned for desktop PCs: sidebar navigation, two-column layouts, records table, keyboard shortcuts, three selectable themes.
- **v1.0** — First release: entry, records, unpaid tracking, daily and period reports, stylist accounting, Excel/PDF export, old-workbook import, TR/EN/FA, PIN.

---

Built by **Ario Samani** · [GitHub](https://github.com/ario-ghs) · [LinkedIn](https://www.linkedin.com/in/ario-gholipour-samani)
