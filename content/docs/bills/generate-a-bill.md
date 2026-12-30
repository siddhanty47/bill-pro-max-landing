---
title: Generate a rent bill
description: Make a bill for one site and period. Rent, transport and GST are worked out from the challans.
order: 1
updated: 30 December 2026
shots:
  - file: bills.png
    path: /bills
  - file: generate-bill.png
    path: /bills
    click: ["text=Generate bill"]
    selector: "[role=dialog]"
---

## Steps

1. Open **Bills** in the sidebar and click **Generate bill**.
2. Pick the **Party** and the **Agreement** (the site).
3. Set **Period start** and **Period end**, for example 1 to 30 November. The
   **Bill date** follows the period end; change it if you need to.
4. Check **Tax mode**. It is picked from the site's state: **Intra-state (SGST + CGST)** or
   **Inter-state (IGST)**. The rates start from your business defaults.
5. Add a **Discount rate (%)** or **Notes** if you need them.
6. Generate. The bill is saved as a **Draft**.

![The Generate bill form](img/generate-bill.png "Generate bill: party, site, period and tax")

## What is on the bill

- **Line items:** for each item, pieces × days × rent per day. See
  [How rent is counted](/docs/parties/sites-and-agreements/#how-rent-is-counted).
- **Transportation:** cartage, loading, unloading and other charges from the period's challans.
- **Damage items:** damaged or short pieces from return challans.
- **Summary:** subtotal, discount, CGST and SGST (or IGST), total, paid and balance due.

Bill numbers look like `SHAR-BANER-2026-27-11-0012`: party code, site code, financial year, month
and a running number for the year.

## Draft, then issue

While a bill is a **Draft**, it can still change. If it says **Out of date**, a challan or rate changed
after it was made: open it and click **Refresh**. To update all of them, use **Refresh out-of-date
bills** under **Tools** on the Bills page. When you're happy with a bill:

- **Send email**: emails the bill to the party, or
- **Mark as sent**: if you handed it over yourself.

Either way the bill is now **issued** and frozen. Its status then moves by itself: **Sent**,
**Partial** (part paid), **Paid** or **Overdue** (past the due date).

![The Bills list](img/bills.png "Bills: status, period, total and balance due")

> **Important:** An issued bill can't be edited or deleted. To change it, use a
> [credit or debit note](/docs/bills/credit-and-debit-notes/).

Click **Download invoice** on any bill for the PDF.
