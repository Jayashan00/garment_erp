# Garment ERP – frontend

Garment factory management system (Sri Lanka): fabric and accessory stores, styles, cutting,
production line, finishing, packing, finished goods store, delivery, costing, attendance,
leave, payroll and role-based access. English, Sinhala and Tamil. Mobile responsive.

This is the **frontend only**. All data is demo data saved in the browser (localStorage),
so it runs on Vercel without a server. The backend comes next.

## Run locally

```bash
npm install
npm run dev
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel: **Add New → Project →** import the repository.
3. Vercel detects Vite automatically (build `npm run build`, output `dist`). Click **Deploy**.

Or from the terminal: `npx vercel` (preview) / `npx vercel --prod`.

`vercel.json` already rewrites every URL to `index.html`, so page refreshes work.

## Demo logins

Password for every user: `demo` (or just tap a role card on the login page).

| Username   | Role                         | Access |
|------------|------------------------------|--------|
| owner      | Super Admin (Owner)          | Sees and changes everything |
| stores     | Store Keeper                 | Sees stores, production, delivery, reports (no HR, payroll, costing); changes fabric, accessories, store, delivery |
| cutting    | Cutting Manager              | Same view; changes styles, cutting |
| production | Production Manager           | Same view; changes styles, cutting, line, finishing, packing |
| line1      | Line Supervisor              | Line only (+ styles view) |
| finishing  | Finishing & Packing Officer  | Finishing, packing (+ store view) |
| delivery   | Delivery Officer             | Delivery (+ store view) |
| hr         | HR Officer                   | Employees, attendance, leave, payroll |
| accounts   | Accountant                   | Costing, payroll view, delivery view, reports |
| supplier   | Supplier (outside work)      | Only their own work orders, view only |

Change who can do what in `src/lib/perm.ts`.

## Role workspaces

Every role opens into its own workspace (`src/lib/roleHome.ts`):

- its own colour, icon and one-line job description;
- a menu with **My work** first (only the pages that role enters data on, numbered in working order, with red counts of what is waiting) and **View only** for the rest;
- a home page that starts with **Waiting for you now**: task cards worked out for that role (stock to order, pieces to confirm, pieces to send on, deliveries to mark, leave to decide, and so on);
- on phones, a bottom bar with that role's main pages.

To change a role's menu order or task list, edit `OWN_ORDER` and `LIST` in `src/lib/roleHome.ts`. To change what a role may see or change, edit `src/lib/perm.ts`.

## How the flow works

1. **Fabric store** – receive rolls (qty in yards or metres, where it came from, invoice no.). Stock, low stock and out of stock are shown per fabric.
2. **Styles** – one style number = one design, with photos, colours, sizes, length/width, fabric per piece and accessories per piece. Only permitted roles can create style numbers.
3. **Cutting** – a cut order issues fabric from the store automatically. Enter marker length, pieces per marker and plies; the system works out cut quantity, fabric used, wastage and actual fabric per piece. Unused fabric goes back to the store.
- **Suppliers** – fabric, accessory and outside-work suppliers with contact details; each stock receipt is linked to a supplier with a price, and fabric can be received roll by roll.
- **Outside work** – pieces given to an outside supplier by style number and colour; completed and damaged quantities received back with remarks; the balance still with the supplier. Pieces leave the chosen stage and completed pieces return into the chosen stage. A supplier login sees only its own orders.

4. **Line → Finishing → Packing → Store** – each stage sends pieces to the next. The receiving stage confirms the count, so a shortage (200 cut, 198 received) is flagged. Balance at each stage = received − sent − rejects. The line page is the daily output record.
5. **Delivery** – delivery notes per shop; store balance per style after each delivery. Printable.
6. **Costing** – fabric + accessories + labour + overhead + other = cost; profit % gives the selling price.
7. **Activity log** – every entry is recorded with the name and role of the person who made it and the time. Owner only. Stock history, transfers, delivery notes, leave decisions and advances also show who did them.
8. **HR** – fingerprint terminal (simulated), check in / out, OT, live wages earned today, leave, holidays, advances, payroll with EPF/ETF and printable pay slips.

## Where things are

```
src/
  types.ts          data model (this is the shape the backend API should return)
  store.ts          the only data layer – swap add/update/remove for API calls later
  seed.ts           demo data
  lib/calc.ts       stock, stage balance, costing, attendance and payroll formulas
  lib/perm.ts       roles and permissions
  i18n/             en.ts, si.ts, ta.ts – all screen text
  components/       layout, UI kit, StageBoard (shared by line/finishing/packing/store)
  pages/            one file per screen
```

## Notes for the backend phase

- Real login and passwords (the demo accepts `demo` for everyone).
- Fingerprint machine integration (e.g. push attendance logs from the device to the API).
- Photos should go to file storage instead of the browser.
- Payroll rules (OT rate, EPF/ETF %, working hours) are in Settings; confirm them with the client's accountant.
- Only fixed-date public holidays are pre-loaded. Add Poya days and other holidays for the year on the Leave & holidays page.

## User manual

`docs/Garment-ERP-Manual-Sinhala.pdf` – full user manual in Sinhala with screenshots.
