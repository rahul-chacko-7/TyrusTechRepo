---
layout: ../../layouts/BlogPostLayout.astro
title: "Document data entry from scanned forms: OCR, manual keying and accuracy checks"
date: 2026-11-28
category: Data capture
excerpt: How scanned forms, registers and applications become Excel or database records — when OCR is enough, when manual keying is needed, how double entry works, and how to write a data entry brief.
seoTitle: "Document Data Entry Services India | Scanned Forms"
seoDescription: "Turn scanned forms and registers into Excel or database records: OCR vs manual keying, double-entry checks, field design, handwriting and how to brief a vendor."
---
**Document data entry turns scanned forms, registers and applications into structured records in Excel, CSV or a database.** OCR reads clean printed fields automatically, people key handwritten or messy fields, and a second check catches errors before the data reaches your system.

Scanning gives you an image. Data entry gives you rows and columns you can search, filter and import. This guide explains how the two fit together and how to brief a vendor so the output matches what your system needs.

## When do you need data entry, not just scanning?

Scanning with indexing is enough when people only need to **find and view** a file, for example by employee ID or patient number. You need full data entry when you need to **use the values** inside the document:

- importing customer or member details into a CRM
- building a searchable register from handwritten ledgers
- migrating application forms into a new software system
- analysing survey or inspection forms
- reconciling invoices or vouchers against accounts

## OCR, ICR and manual keying

| Method | Works best for | Typical limits |
| --- | --- | --- |
| OCR | Printed and typed text, clean forms | Struggles with poor print, stamps over text, unusual layouts |
| ICR | Neat handwriting in boxed fields | Needs samples and human review; weak on cursive |
| OMR | Checkboxes and bubbles | Only reads marks, not text |
| Manual keying | Handwriting, old registers, mixed languages, damaged pages | Slower, needs quality checks |

Most real projects combine them. For example, OCR captures the printed form number, OMR reads tick boxes, and an operator keys the handwritten name and address. Read more in [OCR vs ICR vs OMR](/posts/ocr-vs-icr-vs-omr-document-digitization).

## How accuracy is controlled

### Double entry

Two operators key the same field independently. The system compares the two values and sends mismatches to a supervisor. This is the standard method for high-value fields such as account numbers, amounts and dates.

### Validation rules

Rules catch impossible values as they are keyed:

- dates must be valid and in range
- PIN codes must have six digits
- mobile numbers must have ten digits
- amounts must match a total field
- mandatory fields cannot be blank

### Sample audits

A reviewer checks a random sample from each batch against the image. If errors exceed the agreed limit, the batch is reworked.

### Exceptions list

Fields that cannot be read, for example torn or illegible, are marked as exceptions rather than guessed. You get a list to resolve with the source department.

## Writing a data entry brief

A clear brief prevents most rework. Include:

1. **Sample documents**, at least 20 to 30 real pages covering good and bad examples.
2. **Field list** with the exact column name, format and whether it is mandatory.
3. **Output format**: Excel, CSV, or your system's import template.
4. **Rules for unclear values**: leave blank, mark as illegible, or flag.
5. **Language and script**: English only, or Hindi, Malayalam, Tamil, Kannada and other regional scripts.
6. **Accuracy target and checking method**: which fields need double entry.
7. **Personal data handling**: who can see the data and how it is delivered. See our guide to the [DPDP Act and scanned records](/posts/dpdp-act-document-scanning-paper-records).

## Example field design

| Column | Format | Mandatory | Check |
| --- | --- | --- | --- |
| form_number | Text | Yes | Unique |
| applicant_name | Text, as written | Yes | Double entry |
| date_of_birth | DD-MM-YYYY | Yes | Valid date, age range |
| mobile | 10 digits | No | Digit count |
| pin_code | 6 digits | Yes | Digit count |
| scheme_selected | Fixed list | Yes | OMR plus review |
| image_file | File name | Yes | Links row to scan |

Always keep a column that links each row to its scanned image, so anyone can open the source page in one click.

## What affects cost

- Number of fields per page, more than the number of pages
- Handwritten vs printed fields
- Double entry on how many fields
- Languages and scripts
- Turnaround time

Simple index fields are usually included in scanning. Full form data entry is priced per field or per record after a sample review. For scanning rates see [cost per page](/posts/document-digitization-services-price-cost-india).

## Frequently asked questions

### Can OCR alone capture data from our forms?

For clean, printed, consistent forms, often yes, with a review step. For handwriting, old registers or varying layouts, manual keying or a mix is more reliable.

### How do you handle regional languages?

Tell us the scripts in the brief. Fields in regional languages can be keyed by trained operators, and output can be in the original script or transliterated, as you prefer.

### Can data entry be done without the documents leaving our office?

Yes. Scanning and data entry can be done [onsite](/onsite-document-scanning-services), or files can be scanned onsite and keyed remotely from images under access controls.

### Do you provide the data in our software's format?

Yes. Share your import template and we will match column names and formats so the file loads directly.

## Plan your data capture project

Send sample pages and your field list, and Tyrus will suggest the right mix of OCR and keying with a written quote. See [OCR and indexing services](/ocr-indexing-services) and [data capture](/services/data-capture-ocr).
