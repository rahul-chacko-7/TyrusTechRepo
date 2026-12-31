/**
 * Unique, city-specific copy for the city hubs and the indexable city x service pages.
 * Keeps location pages from being near-duplicates of each other (target: under 40%
 * shared text). Facts here are general to the city and the type of work; do not add
 * client names, project numbers or local offices unless the owner confirms them.
 */
export type CityCopy = {
  overview: string;
  triggers: string[];
  planning: string[];
  faqs: [string, string][];
};

export const cityContent: Record<string, CityCopy> = {
  bangalore: {
    overview:
      'Bangalore record rooms look different from most Indian cities. Global capability centres, IT services firms and start-ups produce contracts, statements of work, vendor onboarding packs and employee files in large numbers, while the city also has a dense cluster of multi-speciality hospitals in areas such as Bannerghatta Road, Whitefield and Hebbal. Many teams are moving records into SharePoint, a DMS or an HRMS, so the scanning brief is rarely just “make PDFs”: folder structure, file naming and index fields have to match the target system from day one.',
    triggers: [
      'Office moves or consolidation between tech parks, where cartons cannot travel to the new floor',
      'Audit or due-diligence requests that need contracts and HR files searchable in days',
      'Hospital MRD rooms running out of space as patient volumes grow',
      'DMS, SharePoint or HRMS migrations that need clean, indexed input'
    ],
    planning: [
      'Agree the target system (DMS, SharePoint, HRMS, EMR) first, then design index fields and folder names to import without rework.',
      'Split active files from archive cartons: active files are often scanned onsite in short batches so teams are never without them.',
      'For employee files, decide whether each document type becomes a separate PDF (offer letter, KYC, payslips) or one combined file per employee.'
    ],
    faqs: [
      [
        'Can you scan files at our office in Whitefield, Electronic City or Manyata Tech Park?',
        'Yes. Onsite scanning can be set up inside your premises in any Bangalore tech park or hospital, with scanners, operators and a daily batch log, so files never leave the building.'
      ],
      [
        'Can scanned files go straight into SharePoint or our DMS?',
        'Yes. Output can be delivered with the folder structure, file names and metadata CSV your DMS or SharePoint import needs, so your IT team does not have to rename files.'
      ],
      [
        'How fast can a Bangalore project start?',
        'After you share volume, record type and location, a sample batch and a written per-page price usually come first; the main project starts once scope and index fields are signed off.'
      ]
    ]
  },
  mumbai: {
    overview:
      'Mumbai is India’s financial centre, so a large share of scanning demand comes from banks, NBFCs, insurers, broking houses and the legal and CA firms that serve them. These records are spread across branches in Mumbai, Navi Mumbai and Thane, and they carry regulatory retention rules. Humidity during the monsoon also matters: older files stored in branch basements are often brittle, stuck together or mould-affected, which changes how much preparation each carton needs before it reaches the scanner.',
    triggers: [
      'Branch closures or consolidation that leave cartons of KYC and loan files behind',
      'Regulatory inspections that ask for customer files on short notice',
      'Insurance claim and policy archives that need retrieval by policy number',
      'High commercial rent in BKC, Lower Parel and Nariman Point making paper storage expensive'
    ],
    planning: [
      'Index banking and insurance files by account, loan or policy number so audit retrieval is a search, not a hunt.',
      'Assess monsoon-damaged or fragile cartons separately; they need slower preparation and sometimes flatbed scanning.',
      'Plan pickups by location cluster (South Mumbai, western suburbs, Navi Mumbai, Thane) to keep chain of custody simple.'
    ],
    faqs: [
      [
        'Do you handle KYC and loan files for banks and NBFCs in Mumbai?',
        'Yes. KYC, account opening and loan files can be scanned and indexed by customer ID, account or loan number, with a batch-wise handover log for audit.'
      ],
      [
        'Our older files are damaged by humidity. Can they still be scanned?',
        'Usually yes. Stuck, brittle or mould-affected pages are separated during preparation and scanned on flatbed or overhead scanners; these batches are quoted separately because they take longer.'
      ],
      [
        'Can scanning be done inside our branch or office?',
        'Yes. Onsite scanning is common for financial records in Mumbai because files often cannot leave regulated premises.'
      ]
    ]
  },
  'delhi-ncr': {
    overview:
      'Delhi NCR combines two very different kinds of record rooms. In Delhi itself, central ministries, PSUs, courts and municipal bodies hold registers, files and land records going back decades, often bound or fragile and sometimes in Hindi. In Gurugram and Noida, corporate headquarters and back offices hold contracts, HR files and finance records that need fast, searchable access. Projects here usually need a clear security plan, because many government and PSU archives cannot leave the building.',
    triggers: [
      'e-Office and digital record-room programmes in government departments and PSUs',
      'Court or tribunal matters that require old files to be produced quickly',
      'Corporate head-office moves between Gurugram, Noida and Delhi',
      'Bilingual Hindi–English registers that need indexing by file number and year'
    ],
    planning: [
      'For government and PSU archives, plan onsite scanning with department staff supervising file movement in and out of the record room.',
      'Confirm early whether Hindi OCR is needed or whether manual indexing of file number, subject and year is enough.',
      'Bound registers and old land records need overhead or book scanning; separate them from loose files in the estimate.'
    ],
    faqs: [
      [
        'Do you scan government and PSU records in Delhi?',
        'Yes. Government registers, department files and land records can be scanned onsite in the record room, indexed by file number, subject, year or department.'
      ],
      [
        'Can Hindi documents be made searchable?',
        'Hindi printed text can be OCR-processed, but accuracy depends on print quality. For handwritten or old registers, manual indexing of key fields is usually more reliable; this is confirmed on a sample.'
      ],
      [
        'Do you work in Gurugram and Noida as well?',
        'Yes. Corporate offices across Gurugram, Noida, Faridabad and Ghaziabad are covered with onsite or pickup-based projects.'
      ]
    ]
  },
  chennai: {
    overview:
      'Chennai’s records are shaped by manufacturing. The automotive and engineering corridor around Sriperumbudur, Oragadam and Ambattur generates engineering drawings, quality records, PPAP files and supplier documents, many of them in mixed sizes from A4 to A0. Chennai is also a major healthcare destination, so hospital MRD files are a second large category. A scanning plan here often has to handle large-format drawings and standard office files in the same project.',
    triggers: [
      'Customer or certification audits (IATF, ISO) that need quality records retrievable by part number',
      'Plant consolidation or ERP/PLM migration that needs drawings in digital form',
      'Hospital MRD backlogs and medico-legal retrieval requests',
      'Education institutions digitizing student and examination records'
    ],
    planning: [
      'Separate A0–A2 drawings from A4 files at the start; they use different scanners and are priced differently.',
      'Index manufacturing records by part number, drawing number, revision and supplier so they match ERP or PLM fields.',
      'Plan plant visits around shift timings when onsite scanning happens near the shop floor.'
    ],
    faqs: [
      [
        'Can you scan engineering drawings and large maps in Chennai?',
        'Yes. Large-format drawings up to A0 can be scanned to PDF or TIFF and named by drawing number and revision.'
      ],
      [
        'Do you serve plants in Sriperumbudur, Oragadam and Ambattur?',
        'Yes. Industrial areas around Chennai are covered with onsite scanning or scheduled pickups.'
      ],
      [
        'Can Tamil documents be digitized?',
        'Tamil documents can be scanned and indexed. Tamil OCR quality depends on print quality, so it is tested on a sample before the full project.'
      ]
    ]
  },
  hyderabad: {
    overview:
      'Hyderabad’s scanning work comes from three strong sectors: pharmaceutical and life-sciences companies with regulated batch and quality records, IT and global capability centres around HITEC City and Gachibowli, and a large hospital network. Pharma documentation brings strict expectations on completeness, page order and audit trails, while IT companies mostly need HR, contract and finance files searchable inside their DMS. Telangana government departments add registers and citizen records to the mix.',
    triggers: [
      'Regulatory or customer audits that need batch records and SOP archives retrievable',
      'Moving HR and contract files from campus record rooms into a DMS or HRMS',
      'Hospital MRD digitization for faster medico-legal retrieval',
      'Government digitization drives for department registers'
    ],
    planning: [
      'For regulated pharma records, agree page-count checks, sequence verification and a signed batch report for every carton.',
      'Use employee ID and document type as the minimum index for HR files from IT companies.',
      'Telugu or bilingual documents should be tested on a sample to decide between OCR and manual indexing.'
    ],
    faqs: [
      [
        'Do you scan pharma batch records and quality documents?',
        'Yes. Batch records, SOPs and quality files can be scanned with page-count reconciliation and batch reports so completeness can be shown during audits.'
      ],
      [
        'Can you work inside our HITEC City or Gachibowli campus?',
        'Yes. Onsite scanning inside office campuses is common for HR and contract files that cannot leave the premises.'
      ],
      [
        'Can Telugu documents be indexed?',
        'Yes. Telugu and bilingual documents can be scanned and indexed; OCR suitability is confirmed on a sample first.'
      ]
    ]
  },
  pune: {
    overview:
      'Pune is a manufacturing and engineering city first: automotive OEMs and suppliers in Chakan, Pimpri-Chinchwad and Ranjangaon produce drawings, quality and supplier records, while Hinjewadi and Kharadi host IT companies with large HR and contract archives. The city also has many colleges and universities with student and examination records. Projects often mix engineering drawings, shop-floor documents and office files, so the scanning plan needs more than one index structure.',
    triggers: [
      'Automotive quality audits that need inspection and supplier records by part number',
      'IT office moves in Hinjewadi or Kharadi with cartons of HR files',
      'University and college admissions or examination archives',
      'ERP or PLM projects that need legacy drawings digitized'
    ],
    planning: [
      'Run drawings and shop-floor records as a separate stream from office files, each with its own index fields.',
      'For plants in Chakan or Ranjangaon, onsite scanning avoids moving controlled documents off site.',
      'Student records are usually indexed by enrolment number, year and course so they match the university system.'
    ],
    faqs: [
      [
        'Do you scan automotive and engineering records in Pune?',
        'Yes. Drawings, inspection reports, PPAP and supplier files can be scanned and indexed by part number, revision or supplier.'
      ],
      [
        'Can you scan files at our plant in Chakan or Pimpri-Chinchwad?',
        'Yes. Onsite scanning can be set up at plants and industrial offices around Pune.'
      ],
      [
        'Do you digitize student and university records?',
        'Yes. Admission files, mark sheets and examination records can be scanned and indexed by enrolment number, year and course.'
      ]
    ]
  },
  kochi: {
    overview:
      'Kochi and the wider Kerala region have a strong healthcare sector, large education institutions, port and shipping businesses, and many cooperative banks and government offices. Records here are often bilingual, with Malayalam and English on the same file, and the coastal climate means older paper is frequently affected by humidity. Tyrus is headquartered in Kerala, so Kochi and nearby districts are close to home for project planning.',
    triggers: [
      'Hospital MRD rooms and medico-legal retrieval requests',
      'Cooperative bank and NBFC branch files needing KYC digitization',
      'Shipping, port and logistics records with long retention needs',
      'College and university certificate and examination archives'
    ],
    planning: [
      'Test Malayalam or mixed-language pages on a sample to decide what can be OCR-searchable and what needs manual indexing.',
      'Humidity-affected files need careful separation and drying before scanning; plan extra preparation time.',
      'Cooperative bank records are usually indexed by member or account number and branch.'
    ],
    faqs: [
      [
        'Can Malayalam documents be digitized?',
        'Yes. Malayalam and bilingual documents can be scanned and indexed. Malayalam OCR depends on print quality, so it is checked on a sample first.'
      ],
      [
        'Do you cover hospitals and banks across Kerala?',
        'Yes. Projects can be planned in Kochi, Ernakulam and other Kerala districts, onsite or with secure pickup.'
      ],
      [
        'Where is Tyrus based?',
        'Tyrus Technologies is headquartered in Kottayam, Kerala, and runs scanning projects across India.'
      ]
    ]
  },
  coimbatore: {
    overview:
      'Coimbatore and Tiruppur form one of India’s biggest textile and engineering clusters, with spinning mills, garment exporters, pump and motor manufacturers and foundries. Their records are long-running: purchase and export files, invoices, quality certificates, employee records and machine manuals. The city also has a large hospital and education sector. Most projects here are about clearing old cartons from mill and factory offices and making invoices and export documents retrievable for audits.',
    triggers: [
      'Export documentation and invoice archives needed for audits and buyer compliance',
      'Mill or factory office space being reclaimed from old cartons',
      'Employee and PF/ESI records that must be retained and retrieved',
      'Hospital and college record digitization'
    ],
    planning: [
      'Index invoices and export files by invoice number, buyer and date so audit retrieval is quick.',
      'Separate machine manuals and drawings from office files; they often need large-format or book scanning.',
      'Plan visits to mills in Tiruppur and surrounding areas as onsite batches to avoid moving cartons.'
    ],
    faqs: [
      [
        'Do you scan textile and export documents?',
        'Yes. Export files, invoices, packing lists and certificates can be scanned and indexed by invoice number, buyer or date.'
      ],
      [
        'Do you cover Tiruppur and nearby industrial areas?',
        'Yes. Coimbatore, Tiruppur and surrounding industrial areas are covered with onsite scanning or scheduled pickups.'
      ],
      [
        'Can old employee and PF records be digitized?',
        'Yes. Employee, PF and ESI records can be scanned and indexed by employee ID or name for retention and retrieval.'
      ]
    ]
  }
};

/** Unique copy for the city x service pages that stay indexable. */
export const cityServiceContent: Record<string, { lead: string; points: string[]; faqs: [string, string][] }> = {
  'bangalore/document-scanning-services': {
    lead:
      'This page is for Bangalore teams that want a scanning vendor for a defined job: a record room, a set of employee files, a hospital MRD backlog or a box of contracts. You tell us the volume and where the files are; we scan, check and index them, and hand back searchable files in the structure your system expects.',
    points: [
      'Standard A4/legal office files scanned at 300 dpi, black-and-white or colour as needed',
      'Searchable PDF with OCR, plus an Excel/CSV index for every file',
      'Onsite scanning inside tech parks and hospitals when files cannot leave',
      'File names and folders matched to SharePoint, DMS or HRMS import rules'
    ],
    faqs: [
      [
        'What is the minimum volume for a Bangalore scanning job?',
        'There is no fixed minimum, but per-page price falls as volume rises. Small jobs are usually scanned offsite; large or confidential jobs onsite.'
      ],
      [
        'How are pages counted?',
        'Page-counting rules (single or double-sided, blank backs, attachments) are written into the quote before work starts, so the invoice matches what you agreed.'
      ]
    ]
  },
  'mumbai/document-scanning-services': {
    lead:
      'Mumbai scanning jobs are usually about regulated records: KYC, loan, policy and client files that must stay complete and traceable. This page covers the standard scanning service for those files, offsite under controlled custody or onsite inside your branch or office.',
    points: [
      'Customer-wise or policy-wise PDFs indexed by account, loan or policy number',
      'Batch logs and handover reports for audit and inspection',
      'Separate handling for monsoon-damaged or fragile files',
      'Pickup planned by location cluster across Mumbai, Navi Mumbai and Thane'
    ],
    faqs: [
      [
        'Can you keep the original file order exactly as it is?',
        'Yes. Page order is preserved and checked, and each customer or policy file becomes its own PDF unless you ask otherwise.'
      ],
      [
        'What happens to the paper after scanning?',
        'Files are returned as agreed in the project plan. Paper is destroyed only on your written instruction, after you have checked the digital files.'
      ]
    ]
  },
  'delhi-ncr/document-scanning-services': {
    lead:
      'In Delhi NCR this service is used both by government and PSU record rooms and by corporate offices in Gurugram and Noida. The work is the same: prepare, scan, check and index. What changes is security: government archives are scanned onsite under department supervision, while corporate files can also move offsite under a chain-of-custody log.',
    points: [
      'Onsite scanning in government and PSU record rooms with file-movement registers',
      'Indexing by file number, subject, department and year for government files',
      'Hindi and bilingual records assessed on a sample for OCR suitability',
      'Corporate files from Gurugram and Noida scanned onsite or with secure pickup'
    ],
    faqs: [
      [
        'Can our department staff supervise the scanning?',
        'Yes. Onsite projects in government offices can work inside the record room, with department staff controlling which files go to the scanner each day.'
      ],
      [
        'Do you provide a file-wise index?',
        'Yes. Every project includes an Excel or CSV index with the agreed fields, so each scanned file can be found by number, subject or year.'
      ]
    ]
  },
  'chennai/bulk-document-scanning': {
    lead:
      'Bulk scanning in Chennai is usually about clearing a backlog: a plant office full of cartons, a hospital MRD store, or a college archive. The goal is throughput with control: high-speed scanners, batch tracking, quality checks on every batch and a clear daily output target.',
    points: [
      'High-speed production scanners for loose A4 and legal pages',
      'Carton-wise and batch-wise tracking from pickup to return',
      'Daily output targets agreed at the start and reported each day',
      'Drawings and bound registers routed to large-format or book scanners'
    ],
    faqs: [
      [
        'How many pages a day can a bulk project in Chennai handle?',
        'Throughput depends on paper condition and preparation; it is agreed after a sample batch and written into the project plan with a daily target.'
      ],
      [
        'Do we need to sort the files before handing them over?',
        'No. Preparation (removing staples, sorting, flattening and batching) is part of the service and priced in the per-page rate.'
      ]
    ]
  },
  'chennai/onsite-document-scanning': {
    lead:
      'Onsite scanning in Chennai suits plants, hospitals and offices whose files cannot leave the premises: controlled quality documents, patient records or confidential HR files. Scanners and trained operators are set up in a room you allocate, and every file that goes to the scanner is logged in and out.',
    points: [
      'Scanner station set up in a room you allocate, often near the record room',
      'In/out register for every file, signed off each day',
      'Work timed around plant shifts or hospital OPD hours',
      'Digital files delivered on your secure drive or server, not ours'
    ],
    faqs: [
      [
        'What do you need from us for onsite scanning?',
        'A room with power and a table, a contact person who issues files, and network or storage access if files are to be saved directly to your systems.'
      ],
      [
        'Can onsite scanning work around plant shifts?',
        'Yes. Scanning hours can be matched to shift timings or office hours so normal work is not disturbed.'
      ]
    ]
  },
  'chennai/pdf-scanning-services': {
    lead:
      'PDF scanning in Chennai is for teams that mainly want clean, searchable PDFs: an office converting old files, a firm digitizing contracts or a college scanning certificates. The focus is the output format: searchable PDF, PDF/A for long-term archives, sensible file names and a size that opens quickly.',
    points: [
      'Searchable PDF (OCR) so text inside the file can be found',
      'PDF/A for records that must stay readable for many years',
      'File naming by number, name or date so files sort correctly',
      'Compression tuned so large files still open quickly on email and DMS'
    ],
    faqs: [
      [
        'What is the difference between PDF and PDF/A?',
        'PDF/A is an archival version of PDF that embeds fonts and avoids features that may not open in future, so it is preferred for long-term records.'
      ],
      [
        'Can Tamil text inside the PDF be searchable?',
        'Printed Tamil can often be OCR-processed; quality is checked on a sample before the full job.'
      ]
    ]
  }
};
