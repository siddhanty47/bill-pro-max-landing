---
title: Record a payment
description: Record money received from a party (or paid to a supplier) against a bill or on account.
order: 1
updated: 20 December 2026
shots:
  - file: payments.png
    path: /payments
  - file: record-payment.png
    path: /payments
    click: ["text=Record payment"]
    selector: "[role=dialog]"
---

## Steps

1. Open **Payments** in the sidebar and click **Record payment**. You can also do this from a
   party's page.
2. **Payment type:** **Receivable (from client)** for money you receive, **Payable (to
   supplier)** for money you pay.
3. Pick the **Party** and, if it is for one site, the **Site**.
4. Enter the **Amount (₹)** and **Date**, and pick the **Payment method**: Cash, Cheque, Bank
   transfer or Other. Add the cheque or UTR number in **Reference / transaction ID**.
5. To pay a particular bill, choose it in **Link to bill (optional)**.
6. Save.

![The Record payment form](img/record-payment.png "Record payment")

Bought material? Enter the supplier's bill first, so you can see what you owe:
[Record a purchase](/docs/stock/record-a-purchase/).

## Against a bill or on account

- **Linked to a bill:** the bill's balance goes down, and its status becomes **Partial** or **Paid**.
- **Not linked:** the money is applied to the party's oldest dues first.

Either way, the party's outstanding, statement and [credit score](/docs/payments/party-credit-score/)
update at once.

![The Payments page](img/payments.png "Payments: total received, total paid and net")
