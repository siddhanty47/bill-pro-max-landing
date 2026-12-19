---
title: GST on scaffolding rent
description: Which GST applies to scaffolding hire, when to charge CGST + SGST or IGST, and how Bill Pro Max decides.
order: 1
updated: 19 December 2026
---

## It is a service

Hiring out scaffolding without an operator is a supply of **service** under GST: leasing or
rental of equipment. The material comes back to you; you are charging for its use.

- **SAC:** rental services are under heading **9973** (leasing or rental services without
  operator). Pick the exact code with your CA. Construction equipment is usually **997313**;
  some businesses use **997319** for other equipment. Bill Pro Max prints **995457**
  (scaffolding services) on bills unless you change it; the
  owner can change it under **Billing** in business settings. A bill keeps the code it was issued
  with.
- **Rate:** scaffolding rent is generally billed at **18%** GST. Check the current rate for your
  code on CBIC's [rate finder](https://cbic-gst.gov.in/gst-goods-services-rates.html).
- **Registration:** you need GST registration once your turnover crosses the threshold for your
  state. Bill Pro Max also works without a GSTIN; set the tax rates to 0 in that case.

## CGST + SGST or IGST

| Supply | Tax | At 18% |
|---|---|---|
| Within your state (intra-state) | CGST + SGST | 9% + 9% |
| To another state (inter-state) | IGST | 18% |

Which one applies depends on the **place of supply**, which is set by sections 10 to 13 of the
IGST Act. For services to a registered business, the place of supply is generally the
customer's registered location (section 12).

## How Bill Pro Max decides

The app compares your business's state with the **site's** state:

1. Your state is your **State code** in business settings, or else the first two digits of your GSTIN.
2. The site's state is the **Site state code**, or else the party's state code, or else the first
   two digits of the party's GSTIN.
3. Same state → **CGST + SGST**. Different → **IGST**. If either state is unknown, it uses CGST +
   SGST and the bulk bill form warns you.

> **Important:** If your CA says a bill should follow the customer's registered state rather than
> the site, change **Tax mode** on that bill before you issue it. On a single bill, the tax mode
> can always be changed by hand.

## Official sources

- [CBIC: GST rates for goods and services](https://cbic-gst.gov.in/gst-goods-services-rates.html)
- [CGST Act, section 31: tax invoice](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html)
- [CGST Rules, rule 46: what a tax invoice must show](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html)
