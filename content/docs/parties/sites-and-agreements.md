---
title: Sites and agreements
description: Set the rent per day for each item at a site, plus cartage, loading and payment terms.
order: 2
updated: 3 December 2026
shots:
  - file: agreements.png
    path: /agreements
---

An **agreement** holds the rates for one site. Challans and bills for that site use it.

## Add an agreement

1. Open the party and click **New agreement** (add the site first with **New site** if needed).
2. Pick the **Site** and the **Start date**. Leave **End date** empty while the site is running.
3. Choose the **Billing cycle** and **Payment due (days)**.
4. Under **Categories** and **Selected items**, pick the items going to this site and enter the
   **rent per day** for each.
5. If material is already at the site from before, enter it as **Opening stock** for each item.
6. Add charges if you use them: **Delivery cartage (₹)**, **Return cartage (₹)**, **Loading
   charge (₹)**, **Unloading charge (₹)** and **Security deposit (₹)**.
7. Save.

![The Agreements list](img/agreements.png "Agreements: one per site and rate period")

## How rent is counted

For each item, rent = pieces at the site × rent per day × days.

- The delivery day counts as a full day.
- On the day material comes back, rent is charged on the pieces that were there before the
  return. From the next day, only what is left is charged.
- Items with no rate in the agreement are not charged.

**Example:** 100 MS pipes at ₹4 a day, delivered on 1 November, 40 returned on 21 November, bill
for 1 to 30 November: 100 × 21 days + 60 × 9 days = 2,640 pipe-days × ₹4 = **₹10,560** before
GST.

## Next

- [Change rates](/docs/parties/change-rates/) when the rent changes in the middle of a job.
