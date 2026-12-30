---
title: Delivery and return challans
description: Make a challan when material leaves the yard or comes back, then confirm it to move stock.
order: 1
updated: 30 December 2026
shots:
  - file: challans.png
    path: /challans
  - file: new-delivery.png
    path: /challans
    click: ["text=New delivery"]
    selector: "[role=dialog]"
---

## Make a delivery challan

1. Open **Challans** in the sidebar and click **New delivery** (shortcut: **Alt D**).
2. Pick the **Party** (type their code or name) and the **Agreement** for the site.
3. Check the **Date**. The **Challan #** is filled in for you.
4. Under **Items**, add each item and its quantity.
5. Add transport details if you have them: **Transporter**, **Vehicle number**, **Cartage (₹)**,
   **Loading (₹)** and **Unloading (₹)**. These charges start from the agreement. For anything else,
   such as labour or cleaning, use **Other charges (₹)** and say what it is for.
6. Save. The challan is saved as a **Draft**.

![The new delivery challan form](img/new-delivery.png "New delivery challan")

## Confirm it

A draft doesn't move stock. Once the material has actually left, open the challan and click
**Confirm challan**. Stock at the site goes up, the yard count goes down, and rent starts from
the challan date.

> **Tip:** Your yard staff can make drafts on their phone. Someone in the office checks and
> confirms them.

If the app warns that **stock will go below zero**, check the quantities first. You can still save it, for
example when you haven't entered a purchase yet.

## Make a return challan

Click **New return** (shortcut: **Alt R**) and fill it in the same way with the items that came back.

If pieces came back damaged or missing, add them under **Loss items** and pick the type:

| Type | Use it when |
|---|---|
| Damaged | The piece came back broken. |
| Short | The piece is missing or fewer came back. |
| Need repair | The piece came back but needs fixing before it goes out again. |

The column **Running** shows how many of each item are still at the site, so you can check the
count before you save. Each loss item has a **Rate (₹)**, filled in from the
agreement, and is charged on the next bill.

![The Challans list](img/challans.png "Challans: drafts, confirmed and cancelled, with delivery and return totals")

## Print or download

Open a challan and click **Download PDF**. It prints your challan terms and signatory from
[Business settings](/docs/getting-started/business-settings/).
