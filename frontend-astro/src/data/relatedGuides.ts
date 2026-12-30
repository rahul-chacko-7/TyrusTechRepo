/**
 * Blog guides that support each service page (topic clusters).
 * SeoServicePage appends these to its related links, skipping duplicates.
 */
type Guide = [label: string, href: string, text: string];

const g = {
  cost: ['Scanning charges per page', '/posts/document-digitization-services-price-cost-india', 'Per-page rates by volume and what adds to them.'],
  estimate: ['How to estimate digitization costs', '/posts/how-to-estimate-digitization-costs', 'Work out page counts, scope and budget.'],
  quality: ['Scanning quality checklist', '/posts/document-scanning-quality-checklist-india', 'What to check before accepting scanned output.'],
  dpdp: ['DPDP Act and scanned records', '/posts/dpdp-act-document-scanning-paper-records', 'Data protection when paper files become digital.'],
  scanOrStore: ['Scan or store records?', '/posts/scan-or-store-records-offsite-storage-vs-scanning', 'Storage vs scanning vs scan-on-demand.'],
  bulk: ['Bulk digitization for huge volumes', '/posts/bulk-document-digitization-huge-volume-scanning', 'Planning high-volume scanning projects.'],
  outsource: ['Outsourcing document scanning', '/posts/outsource-document-scanning-india-guide', 'What to expect from a scanning vendor.'],
  hrPlan: ['HR file digitization project plan', '/posts/hr-file-digitization-project-plan', 'Step-by-step plan for employee files.'],
  hrOnsite: ['Onsite scanning for confidential HR files', '/posts/onsite-hr-document-scanning-confidential-files', 'Keep employee files inside your office.'],
  medical: ['Medical record digitization guide', '/posts/medical-record-digitization-guide', 'MRD scanning, indexing and access.'],
  legalMedical: ['Legal and medical records checklist', '/posts/legal-and-medical-record-scanning-checklist', 'Checks for sensitive record types.'],
  banks: ['Secure scanning for banks', '/posts/secure-document-scanning-for-banks', 'KYC and loan file digitization controls.'],
  govChecklist: ['Government archive digitization checklist', '/posts/government-archive-digitization-checklist', 'Plan department archive projects.'],
  recordRoom: ['Digital record room project plan', '/posts/government-digital-record-room-project-plan', 'Set up a government digital record room.'],
  ocrCompare: ['OCR vs ICR vs OMR', '/posts/ocr-vs-icr-vs-omr-document-digitization', 'Pick the right extraction method.'],
  dataEntry: ['Data entry from scanned forms', '/posts/document-data-entry-from-scanned-forms-india', 'OCR vs manual keying and accuracy checks.'],
  aiOcr: ['AI OCR and intelligent document processing', '/posts/ai-ocr-intelligent-document-processing-india', 'Where AI extraction helps and where it needs review.'],
  dms: ['Document scanning for DMS', '/posts/document-scanning-for-dms-india', 'Prepare scans for a document management system.'],
  pdfOutput: ['PDF output for digitization', '/posts/document-digitization-services-pdf-output', 'Searchable PDF, PDF/A and file naming.'],
  archival: ['Document archival services guide', '/posts/document-archival-services-india-guide', 'Long-term digital archives in India.'],
  largeFormat: ['Large format scanning guide', '/posts/large-format-drawing-map-scanning-guide', 'A0–A2 drawings, maps and plans.'],
  smallJobs: ['Digitization for small quantities', '/posts/document-digitization-for-small-businesses-small-quantity', 'Options for small businesses and small batches.'],
  benefits: ['Benefits of document digitization', '/posts/benefits-of-document-digitization', 'Why organisations move from paper to digital.'],
  transformation: ['Digital transformation and digitization', '/posts/digital-transformation-companies-india-document-digitization', 'Where scanning fits in a wider digital programme.'],
  education: ['Education records digitization', '/industries/education', 'Student files, certificates and university archives.'],
  manufacturing: ['Manufacturing records digitization', '/industries/manufacturing', 'Drawings, QA records and plant documents.'],
  online: ['Online document digitization services', '/posts/online-document-digitization-services-india', 'Remote pickup, scanning and digital delivery.']
} satisfies Record<string, Guide>;

export const relatedGuides: Record<string, Guide[]> = {
  '/document-scanning-services-india': [g.cost, g.quality, g.scanOrStore, g.benefits],
  '/bulk-document-scanning-services': [g.bulk, g.cost, g.estimate],
  '/onsite-document-scanning-services': [g.hrOnsite, g.dpdp, g.cost],
  '/ocr-indexing-services': [g.ocrCompare, g.dataEntry, g.aiOcr],
  '/hr-document-scanning-services-india': [g.hrPlan, g.hrOnsite, g.dpdp],
  '/medical-records-scanning-services': [g.medical, g.legalMedical, g.dpdp],
  '/legal-document-scanning-services': [g.legalMedical, g.dpdp, g.quality],
  '/banking-document-scanning-services': [g.banks, g.dpdp, g.dataEntry],
  '/government-record-digitization-services': [g.govChecklist, g.recordRoom, g.largeFormat],
  '/document-archival-services-india': [g.archival, g.scanOrStore, g.pdfOutput, g.benefits, g.education],
  '/document-management-system-india': [g.dms, g.pdfOutput, g.archival, g.transformation],
  '/pdf-scanning-services-india': [g.pdfOutput, g.ocrCompare, g.smallJobs],
  '/large-format-document-scanning-services': [g.largeFormat, g.govChecklist, g.cost, g.manufacturing],
  '/ai-document-scanning-services-india': [g.aiOcr, g.ocrCompare, g.dataEntry],
  '/outsource-document-scanning-services-india': [g.outsource, g.estimate, g.quality, g.smallJobs],
  '/invoice-scanning-services-india': [g.dataEntry, g.aiOcr, g.ocrCompare, g.dms],
  '/document-conversion-services-india': [g.pdfOutput, g.online, g.smallJobs],
  '/book-bound-fragile-document-scanning': [g.archival, g.quality, g.cost]
};
