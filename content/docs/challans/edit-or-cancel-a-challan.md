---
title: Edit, delete or cancel a challan
description: Fix a mistake on a challan, delete a draft, or cancel a confirmed challan.
order: 3
updated: 30 December 2026
---

## A draft

Open it and edit anything. To get rid of it, use **Delete draft**. Drafts never touched stock,
so nothing else changes.

## A confirmed challan

You can still edit it: change a quantity, swap a line to another item, or delete a line. If the
challan was a mistake, use **Cancel challan**. Stock goes back as if it never happened.

Before saving, the app shows what the change does:

- **No bill affected:** it just saves.
- **A draft bill is affected:** the draft is updated to match.
- **An issued bill is affected:** you are asked for a reason, and the app drafts a credit or
  debit note for the difference, because an issued bill never changes. Only an owner or manager can
  do this. See [Credit and debit notes](/docs/bills/credit-and-debit-notes/).
- **The financial year is closed for that site:** the change is blocked. See
  [Year close](/docs/bills/year-close/).

> **Note:** Every edit is kept in the challan's **History** tab with who made it and when.
