---
title: Add a party
description: Add a customer or supplier with their GST details, first site and any balance from before.
order: 1
updated: 30 December 2026
shots:
  - file: parties.png
    path: /parties
  - file: add-party.png
    path: /parties
    click: ["text=Add party"]
    selector: "[role=dialog]"
---

A *party* is anyone you deal with: a **Client** who rents from you, a **Supplier** you rent or
buy from, or both.

## Steps

1. Open **Parties** in the sidebar and click **Add party**.
2. Enter the **Party name**. The **Party code** is made for you; it appears in bill numbers.
3. Tick **Roles**: Client, Supplier or both.
4. Add the **Contact person**, **Phone**, **Email** and **Address**.
5. Add the **GST number** if they have one. The **State code** fills in from it.
6. Add the first site: the **Site address** (or tick **Same as office address**), a **Site
   code** and the **Site state code**.
7. If they owed you money before you started using Bill Pro Max, enter it as the opening
   balance with the **As of** date.
8. Save.

![The Add party form](img/add-party.png "Add party: details, GST and first site")

> **Note:** The site's state decides the GST on its bills: same state as your business means
> CGST + SGST, another state means IGST. See [GST on scaffolding rent](/docs/gst/gst-on-scaffolding-rent/).

## The party page

Open any party to see their sites, agreements, bills, payments, ledger and what they owe by
site. From here you can also:

- **New site** and **New agreement**
- **Record payment**
- **Record deposit** (see [Security deposits and advances](/docs/payments/deposits-and-advances/))
- **Download statement** (PDF)
- **Share link**: a link where the party can see their own bills and dues. See
  [Share a statement link](/docs/payments/share-a-statement-link/).

![The Parties list](img/parties.png "Parties: every client and supplier with what they owe")
