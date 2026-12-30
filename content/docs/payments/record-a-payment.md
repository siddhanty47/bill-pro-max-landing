---
title: Record a payment
description: Record money received from a party or paid out. It pays their oldest dues by itself.
order: 1
updated: 30 December 2026
shots:
  - file: payments.png
    path: /transactions
  - file: record-payment.png
    path: /transactions
    click: ["text=Record payment"]
    selector: "[role=dialog]"
---

## Steps

1. Open **Transactions** in the sidebar and click **Record payment**. You can also do this from a
   party's page.
2. **Payment type:** **Received (from party)** for money you receive, **Paid out (to
   party)** for money you pay.
3. Pick the **Party** and, if it is for one site, the **Site**.
4. Enter the **Amount (₹)** and **Date**, and pick the **Payment method** and the **Account** the
   money went into. Add the cheque or UTR number in **Reference / transaction ID**.
5. Check **Applies to**: it shows which dues this money will pay.
6. Save.

![The Record payment form](img/record-payment.png "Record payment")

Bought material? Enter the supplier's bill first, so you can see what you owe:
[Record a purchase](/docs/stock/record-a-purchase/).

## Which dues it pays

- The money pays the **old balance first, then the oldest bills**. If you picked a site, that site's
  dues come first.
- To divide it yourself, click **Change split**.
- To pay one bill only, open that bill and click **Record payment** there.
- Anything extra is kept as **Left for later bills** and pays the next bill when you issue it.

You never mark a bill paid by hand. Bill status, the party's outstanding, statement and [credit score](/docs/payments/party-credit-score/)
update at once.

## Not a normal payment?

- Money to hold and give back later: [Security deposits and advances](/docs/payments/deposits-and-advances/).
- Fuel, labour and other costs: [Expenses, accounts and transfers](/docs/payments/expenses-and-accounts/).

![The Transactions page](img/payments.png "Transactions: all money in and out")
