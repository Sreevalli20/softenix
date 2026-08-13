import { Policy, HospitalEvent, Incident, AuditLog, DepartmentRisk, AppNotification } from '../types';

export const INITIAL_POLICIES: Policy[] = [
  {
    id: 'POL-001',
    name: 'Patient Identification & Verification Standard',
    department: 'Hospital Wide',
    version: 'v4.3',
    effectiveDate: '2026-01-15',
    owner: 'Quality & Patient Safety Directorate',
    riskLevel: 'CRITICAL',
    reviewStatus: 'Approved',
    lastAcknowledgement: '2026-07-28',
    acknowledgementRate: 98,
    purpose: 'To ensure positive patient identification using two unique identifiers before all clinical interventions, blood draws, diagnostic tests, and medication administrations.',
    appliesTo: ['Nursing', 'Pharmacy', 'Emergency', 'Surgery', 'Phlebotomy', 'Radiology'],
    requiredActions: [
      'Confirm at least 2 identifiers (Full Legal Name + Patient ID/MRN) verbally with patient or guardian.',
      'Scan or visually verify barcode on wristband against electronic MAR/EMR prior to procedure.',
      'Verify wristband legibility and integrity at shift handovers.',
      'Document dual verification timestamp in MAR prior to administration.'
    ],
    prohibitedActions: [
      'Do not rely solely on bed numbers, room numbers, or verbal response to "Are you Mr. Smith?".',
      'Do not administer medication if wristband is missing or unreadable.',
      'Do not bypass electronic scan verification unless in code blue cardiac arrest.'
    ],
    escalationConditions: [
      'Missing wristband on unconscious/unidentified patient.',
      'Discrepancy between wristband MRN and chart MRN.'
    ],
    evidenceRequired: ['Electronic barcode scan logs', 'Dual sign-off entry in EMR'],
    versionHistory: [
      { version: 'v4.3', date: '2026-01-15', changes: 'Updated barcode scanning compliance requirement and added secondary nurse verification for pediatric wristband replacements.', author: 'Dr. S. K. Roy (Chief Medical Officer)' },
      { version: 'v4.2', date: '2025-06-10', changes: 'Incorporated digital wristband verification in Emergency Triage.', author: 'A. Raman (Quality Director)' }
    ],
    keywords: ['patient id', 'wristband', 'mrn', 'verification', 'two identifiers', 'barcode', 'identification']
  },
  {
    id: 'POL-014',
    name: 'Medication Administration & High-Alert Drug Safety',
    department: 'Nursing & Pharmacy',
    version: 'v5.1',
    effectiveDate: '2026-02-01',
    owner: 'Chief Pharmacist & Nursing Directorate',
    riskLevel: 'CRITICAL',
    reviewStatus: 'Approved',
    lastAcknowledgement: '2026-08-01',
    acknowledgementRate: 96,
    purpose: 'Prevent adverse drug events and administration errors by enforcing strict 5-Right checks and independent double-check protocols for high-alert medications.',
    appliesTo: ['Nursing', 'Pharmacy', 'ICU', 'Pediatrics', 'Oncology'],
    requiredActions: [
      'Perform independent double-check for Insulin, Heparin, Concentrated Electrolytes, and Chemotherapy.',
      'Verify 5 Rights: Right Patient, Right Drug, Right Dose, Right Route, Right Time.',
      'Check allergy status in EMR prior to pulling medication from omnicell/dispenser.',
      'Log smart pump library selection and occlusion limits before starting IV infusion.'
    ],
    prohibitedActions: [
      'Do not override high-risk drug warnings on pyxis/dispenser without attending physician order.',
      'Do not leave prepared IV medications unattended in patient rooms.',
      'Do not administer verbal orders unless in immediate emergency resuscitation.'
    ],
    escalationConditions: [
      'Any dose calculation discrepancy exceeding 10%.',
      'Known severe drug allergy flagged during EMR order entry.'
    ],
    evidenceRequired: ['Double-check digital signature in MAR', 'Smart pump infusion log data'],
    versionHistory: [
      { version: 'v5.1', date: '2026-02-01', changes: 'Added mandatory weight-based dosing double verification for all pediatric IV drips.', author: 'Dr. V. Rao (Pharmacy Director)' }
    ],
    keywords: ['medication', 'drug', 'administration', 'insulin', 'heparin', 'high alert', 'dosing', 'allergy', 'double check', 'mar']
  },
  {
    id: 'POL-021',
    name: 'Infection Prevention, Isolation & Airborne Precautions',
    department: 'Infection Control',
    version: 'v3.4',
    effectiveDate: '2026-03-10',
    owner: 'Infection Control Officer',
    riskLevel: 'HIGH',
    reviewStatus: 'Approved',
    lastAcknowledgement: '2026-07-20',
    acknowledgementRate: 81,
    purpose: 'Standardize airborne, droplet, contact, and protective isolation workflows to halt hospital-acquired transmission.',
    appliesTo: ['Emergency', 'ICU', 'General Ward', 'Environmental Services', 'Radiology'],
    requiredActions: [
      'Place airborne isolation order in EMR within 15 minutes of suspected airborne pathogen identification.',
      'Verify negative pressure room differential pressure (-2.5 Pa minimum) before patient transfer.',
      'Affix high-visibility isolation color badge on room entryway.',
      'Don N95/PAPPE, eye protection, gown, and gloves before entering room.'
    ],
    prohibitedActions: [
      'Do not transfer unmasked airborne isolation patients through public corridors.',
      'Do not leave negative pressure room doors propped open.',
      'Do not discontinue isolation precautions without Infection Control clearance.'
    ],
    escalationConditions: [
      'Negative pressure ventilation failure alarm.',
      'Unprotected staff exposure to confirmed tuberculosis/measles case.'
    ],
    evidenceRequired: ['Infection Control e-Tag', 'Room pressure monitor audit trail'],
    versionHistory: [
      { version: 'v3.4', date: '2026-03-10', changes: 'Updated aerosol generating procedure (AGP) clearance checklist.', author: 'Dr. Meera Nair (Infection Control Lead)' }
    ],
    keywords: ['isolation', 'airborne', 'infection', 'exposure', 'n95', 'ppe', 'negative pressure', 'contact', 'droplet', 'transmission']
  },
  {
    id: 'POL-034',
    name: 'Safe Discharge & Medication Reconciliation Protocol',
    department: 'General Ward & Pharmacy',
    version: 'v4.0',
    effectiveDate: '2026-04-01',
    owner: 'Patient Continuity of Care Committee',
    riskLevel: 'HIGH',
    reviewStatus: 'Approved',
    lastAcknowledgement: '2026-08-05',
    acknowledgementRate: 91,
    purpose: 'Ensure complete, error-free discharge summaries, medication reconciliation, home care instructions, and physician follow-up scheduling before patient release.',
    appliesTo: ['Internal Medicine', 'Surgery', 'Pediatrics', 'Pharmacy', 'Case Management'],
    requiredActions: [
      'Pharmacist reconciliation of pre-admission meds vs inpatient meds vs discharge prescriptions.',
      'Provide printed discharge summary in primary language with teach-back confirmation.',
      'Verify high-risk medication post-discharge follow-up appointment within 72 hours.',
      'Document discharge checklist completion in EMR prior to billing/transport discharge trigger.'
    ],
    prohibitedActions: [
      'Do not print or hand over discharge papers without signed medical officer reconciliation.',
      'Do not discharge patients with unread critical lab results pending.'
    ],
    escalationConditions: [
      'Unresolved medication discrepancy between home meds and discharge orders.',
      'Lack of safe home environment or caregiver for vulnerable elder.'
    ],
    evidenceRequired: ['Medication Reconciliation Form sign-off', 'Teach-back comprehension audit record'],
    versionHistory: [
      { version: 'v4.0', date: '2026-04-01', changes: 'Mandated mandatory pharmacist telephone check-in 48h post-discharge for high-risk cardiac patients.', author: 'P. Sharma (Case Management Lead)' }
    ],
    keywords: ['discharge', 'medication reconciliation', 'reconciliation', 'home meds', 'follow-up', 'teach-back', 'release']
  },
  {
    id: 'POL-041',
    name: 'Inpatient Fall Prevention & Post-Fall Escalation',
    department: 'Nursing Directorate',
    version: 'v2.8',
    effectiveDate: '2025-11-20',
    owner: 'Nursing Excellence Council',
    riskLevel: 'MEDIUM',
    reviewStatus: 'Approved',
    lastAcknowledgement: '2026-06-15',
    acknowledgementRate: 99,
    purpose: 'Identify patients at risk for falls using Morse Fall Scale and execute immediate preventive interventions.',
    appliesTo: ['All Wards', 'Emergency', 'Geriatrics', 'Rehabilitation'],
    requiredActions: [
      'Conduct Morse Fall Risk Assessment upon admission, shift change, and post-sedation.',
      'Place yellow Fall Risk wristband and bed rail signs for Morse Score > 45.',
      'Ensure bed low position, wheel locks engaged, and call light within arm reach.',
      'Perform post-fall head-to-toe assessment and vital signs immediately if fall occurs.'
    ],
    prohibitedActions: [
      'Do not leave high-fall-risk patient unassisted during bathroom transfers.',
      'Do not move patient post-fall prior to cervical spine & fracture clearance if head struck.'
    ],
    escalationConditions: [
      'Fall resulting in head impact, loss of consciousness, or suspected fracture.',
      'Multiple fall incidents in same ward within 24 hours.'
    ],
    evidenceRequired: ['Shift Morse Score EMR log', 'Post-fall incident report within 2 hours'],
    versionHistory: [
      { version: 'v2.8', date: '2025-11-20', changes: 'Updated non-skid footwear policy and bed-exit motion sensor alarm guidelines.', author: 'Nurse Supt. R. Reddi' }
    ],
    keywords: ['fall', 'fall risk', 'morse', 'bed rail', 'bed height', 'transfer', 'mobility', 'post fall']
  },
  {
    id: 'POL-055',
    name: 'Emergency Escalation & Rapid Response Team Activation',
    department: 'Critical Care & Emergency',
    version: 'v6.0',
    effectiveDate: '2026-05-12',
    owner: 'Medical Emergency Committee',
    riskLevel: 'CRITICAL',
    reviewStatus: 'Approved',
    lastAcknowledgement: '2026-08-10',
    acknowledgementRate: 97,
    purpose: 'Define physiological triggers for early identification of deteriorating ward patients and rapid response team (RRT) mobilization.',
    appliesTo: ['Hospital Wide'],
    requiredActions: [
      'Calculate NEWS2 (National Early Warning Score) on every vital sign entry.',
      'Call RRT immediately for NEWS2 score >= 7 or single parameter acute trigger (SpO2 < 88%, SBP < 90, HR > 130).',
      'Initiate emergency SBAR communication with responding RRT lead within 3 minutes.',
      'Document time of activation, arrival time, and immediate stabilization interventions.'
    ],
    prohibitedActions: [
      'Do not wait for attending doctor call back if patient meets RRT activation criteria.',
      'Do not delay Code Blue call if respiratory or cardiac arrest is observed.'
    ],
    escalationConditions: [
      'NEWS2 score >= 7',
      'Unresponsive altered mental status',
      'Unresolved airway compromise'
    ],
    evidenceRequired: ['RRT Activation Log Sheet', 'NEWS2 Automated EMR Alerts'],
    versionHistory: [
      { version: 'v6.0', date: '2026-05-12', changes: 'Integrated real-time telemetry NEWS2 escalation trigger into central command dashboard.', author: 'Dr. A. Verma (ICU Lead)' }
    ],
    keywords: ['emergency', 'escalation', 'rapid response', 'rrt', 'code blue', 'news2', 'deteriorating', 'vitals', 'sbar']
  },
  {
    id: 'POL-061',
    name: 'Surgical Safety Checklist & Timeout Protocol',
    department: 'Operating Theater & Surgery',
    version: 'v3.2',
    effectiveDate: '2026-01-08',
    owner: 'Surgical Quality Board',
    riskLevel: 'CRITICAL',
    reviewStatus: 'Approved',
    lastAcknowledgement: '2026-07-01',
    acknowledgementRate: 100,
    purpose: 'Execute WHO 3-phase surgical checklist (Sign In, Time Out, Sign Out) to prevent wrong-site, wrong-procedure, or wrong-patient surgical errors.',
    appliesTo: ['Anesthesia', 'General Surgery', 'Orthopedics', 'Neurosurgery', 'OT Nursing'],
    requiredActions: [
      'Complete "Sign In" before anesthesia induction with patient identity and site marking check.',
      'Perform mandatory verbal "Time Out" right before skin incision involving surgeon, anesthetist, and circulating nurse.',
      'Conduct sponge, needle, and instrument count "Sign Out" before wound closure.',
      'Mark surgical site with indelible marker in preoperative holding area.'
    ],
    prohibitedActions: [
      'Do not commence skin incision if any member of surgical team dissents during Time Out.',
      'Do not close surgical incision if sponge/instrument count is discrepant.'
    ],
    escalationConditions: [
      'Unresolved surgical count discrepancy requiring emergency intraoperative X-ray.',
      'Unmarked surgical site on bilateral organ procedure.'
    ],
    evidenceRequired: ['WHO Surgical Safety Checklist physical and digital copy', 'Pre-op site mark verification log'],
    versionHistory: [
      { version: 'v3.2', date: '2026-01-08', changes: 'Added mandatory implant barcode scanning verification during surgical Sign In.', author: 'Dr. P. Hegde (Surgical Chair)' }
    ],
    keywords: ['surgery', 'procedure', 'checklist', 'time out', 'sign in', 'sign out', 'surgical site', 'sponge count', 'operating theater']
  },
  {
    id: 'POL-073',
    name: 'Blood Transfusion Double-Verification & Reaction Management',
    department: 'Blood Bank & Clinical Wards',
    version: 'v4.1',
    effectiveDate: '2026-02-18',
    owner: 'Transfusion Medicine Committee',
    riskLevel: 'CRITICAL',
    reviewStatus: 'Approved',
    lastAcknowledgement: '2026-07-15',
    acknowledgementRate: 95,
    purpose: 'Enforce bedside dual-registered nurse verification of blood unit tags against recipient data to eliminate acute hemolytic transfusion reactions.',
    appliesTo: ['All Clinical Wards', 'ICU', 'Emergency', 'Blood Bank'],
    requiredActions: [
      'Two licensed clinical staff must perform bedside verification of Unit Number, Blood Group, Expiry, and Recipient MRN.',
      'Record baseline vitals 15 mins prior, 15 mins after initiation, and hourly until completion.',
      'Maintain initial infusion rate at 2 mL/min for first 15 minutes while monitoring for reaction signs.',
      'Stop transfusion immediately, flush with normal saline, and return blood bag to Blood Bank upon suspected reaction.'
    ],
    prohibitedActions: [
      'Do not spike blood bag before completing two-person bedside check.',
      'Do not co-infuse medications or non-saline solutions through blood administration set.'
    ],
    escalationConditions: [
      'Temperature rise > 1°C, chills, hypotension, or dark urine during infusion.',
      'ABO mismatch notification from Blood Bank.'
    ],
    evidenceRequired: ['Transfusion Slip dual signatures', 'Post-transfusion reaction reporting form'],
    versionHistory: [
      { version: 'v4.1', date: '2026-02-18', changes: 'Shortened maximum allowable blood product out-of-refrigerator time to 30 minutes.', author: 'Dr. K. Srinivas (Blood Bank Lead)' }
    ],
    keywords: ['blood', 'transfusion', 'blood bank', 'crossmatch', 'prbc', 'hemolytic', 'reaction', 'double check', 'bedside check']
  },
  {
    id: 'POL-082',
    name: 'Incident Reporting, No-Blame Safety & Root Cause Analysis',
    department: 'Hospital Wide',
    version: 'v5.0',
    effectiveDate: '2026-03-01',
    owner: 'Quality Assurance Directorate',
    riskLevel: 'MEDIUM',
    reviewStatus: 'Approved',
    lastAcknowledgement: '2026-08-02',
    acknowledgementRate: 93,
    purpose: 'Encourage transparent, non-punitive reporting of adverse events, near-misses, and unsafe conditions to foster continuous patient safety learning.',
    appliesTo: ['All Staff Members'],
    requiredActions: [
      'Submit digital incident report within 4 hours of event occurrence or discovery.',
      'Notify direct supervisor immediately for high or critical risk events.',
      'Convene multi-disciplinary Root Cause Analysis (RCA) committee within 72 hours for sentinel events.',
      'Implement corrective action plan within 14 business days.'
    ],
    prohibitedActions: [
      'Do not alter or delete medical records following an adverse event.',
      'Do not retaliate or discipline staff for reporting a honest near-miss safety hazard.'
    ],
    escalationConditions: [
      'Sentinel event resulting in unexpected death, permanent loss of function, or severe harm.',
      'Unresolved safety hazard recurring in multiple departments.'
    ],
    evidenceRequired: ['CarePolicy EMR Incident Log', 'Formal RCA Action Tracker'],
    versionHistory: [
      { version: 'v5.0', date: '2026-03-01', changes: 'Updated near-miss classification thresholds and automated incident dashboard escalation.', author: 'A. Raman (Quality Director)' }
    ],
    keywords: ['incident', 'reporting', 'rca', 'root cause', 'near miss', 'sentinel event', 'adverse event', 'safety hazard']
  },
  {
    id: 'POL-091',
    name: 'Visitor Access Control, Security & Isolation Escort',
    department: 'Hospital Security & Administration',
    version: 'v2.1',
    effectiveDate: '2025-10-12',
    owner: 'Facilities & Security Operations',
    riskLevel: 'LOW',
    reviewStatus: 'Approved',
    lastAcknowledgement: '2026-05-18',
    acknowledgementRate: 90,
    purpose: 'Regulate visitor entry, enforce infection isolation restricted access, and maintain secure environment for pediatric, ICU, and psychiatric units.',
    appliesTo: ['Security', 'Nursing', 'Information Desk'],
    requiredActions: [
      'Issue electronic visitor pass linked to patient MRN at security gate.',
      'Enforce maximum 2 visitors per patient bed in general wards during visiting hours.',
      'Require Infection Control escort approval for visitors entering airborne isolation rooms.',
      'Maintain visitor log for ICU and NICU entries.'
    ],
    prohibitedActions: [
      'Do not allow unauthorized visitors after 20:00 without duty doctor authorization.',
      'Do not permit symptomatic/febrile visitors in immunocompromised wards.'
    ],
    escalationConditions: [
      'Uncooperative visitor refusing safety or isolation guidelines.',
      'Security breach in infant/pediatric department.'
    ],
    evidenceRequired: ['Digital Visitor Badge logs', 'Security Incident Ledger'],
    versionHistory: [
      { version: 'v2.1', date: '2025-10-12', changes: 'Added barcode scanning passes for visitor tracking.', author: 'Col. M. Singh (Retd.) Head of Security' }
    ],
    keywords: ['visitor', 'access control', 'security', 'isolation escort', 'badge', 'icu visitors', 'restricted area']
  }
];

export const INITIAL_DEPARTMENTS: DepartmentRisk[] = [
  {
    id: 'DEP-ICU',
    name: 'Intensive Care Unit (ICU)',
    riskScore: 82,
    trend: 'UP',
    activeRisksCount: 4,
    criticalIncidentsCount: 1,
    topRiskCategory: 'Medication Administration & Telemetry Alert',
    headOfDept: 'Dr. A. Verma',
    location: 'Building A - Floor 3'
  },
  {
    id: 'DEP-EMERGENCY',
    name: 'Emergency Department',
    riskScore: 71,
    trend: 'STABLE',
    activeRisksCount: 3,
    criticalIncidentsCount: 1,
    topRiskCategory: 'Airborne Isolation & Triage Delay',
    headOfDept: 'Dr. K. Swaminathan',
    location: 'Building B - Ground Floor'
  },
  {
    id: 'DEP-SURGERY',
    name: 'Surgery & Operating Theater',
    riskScore: 39,
    trend: 'DOWN',
    activeRisksCount: 1,
    criticalIncidentsCount: 0,
    topRiskCategory: 'Surgical Timeout Verification',
    headOfDept: 'Dr. P. Hegde',
    location: 'Building A - Floor 2'
  },
  {
    id: 'DEP-WARD-4B',
    name: 'General Ward (4B & 3A)',
    riskScore: 54,
    trend: 'UP',
    activeRisksCount: 2,
    criticalIncidentsCount: 0,
    topRiskCategory: 'Discharge Med Reconciliation & Fall Risk',
    headOfDept: 'Nurse Supt. R. Reddi',
    location: 'Building C - Floor 4'
  },
  {
    id: 'DEP-PHARMACY',
    name: 'Central Pharmacy',
    riskScore: 28,
    trend: 'STABLE',
    activeRisksCount: 0,
    criticalIncidentsCount: 0,
    topRiskCategory: 'High-Alert Dispensing Double Check',
    headOfDept: 'Dr. V. Rao',
    location: 'Building B - Basement 1'
  },
  {
    id: 'DEP-PEDIATRICS',
    name: 'Pediatric Care & NICU',
    riskScore: 32,
    trend: 'DOWN',
    activeRisksCount: 1,
    criticalIncidentsCount: 0,
    topRiskCategory: 'Weight-Based Dosing Check',
    headOfDept: 'Dr. Sunita Rao',
    location: 'Building C - Floor 2'
  },
  {
    id: 'DEP-LABORATORY',
    name: 'Central Pathology & Lab',
    riskScore: 22,
    trend: 'STABLE',
    activeRisksCount: 0,
    criticalIncidentsCount: 0,
    topRiskCategory: 'Specimen Labeling Verification',
    headOfDept: 'Dr. D. Mukherjee',
    location: 'Building B - Floor 1'
  },
  {
    id: 'DEP-RADIOLOGY',
    name: 'Radiology & Imaging',
    riskScore: 18,
    trend: 'STABLE',
    activeRisksCount: 0,
    criticalIncidentsCount: 0,
    topRiskCategory: 'Pregnancy & Contrast Verification',
    headOfDept: 'Dr. M. Chawla',
    location: 'Building A - Ground Floor'
  }
];

export const INITIAL_EVENTS: HospitalEvent[] = [
  {
    id: 'EVT-9081',
    timestamp: new Date(Date.now() - 2 * 60000).toISOString(),
    timeAgo: '2 mins ago',
    department: 'Ward 4B',
    patientId: 'PT-1042',
    eventType: 'Medication Verification Exception',
    description: 'Medication administration attempted before wristband dual barcode verification.',
    riskLevel: 'HIGH',
    policyId: 'POL-014',
    policyName: 'Medication Administration Safety',
    reason: 'Two-identifier verification was required before medication administration.',
    recommendedAction: 'Pause further administration, verify patient identity with 2 parameters, document variance, notify responsible clinician.',
    status: 'ACTIVE',
    location: 'Bed 412 - Ward 4B'
  },
  {
    id: 'EVT-9080',
    timestamp: new Date(Date.now() - 5 * 60000).toISOString(),
    timeAgo: '5 mins ago',
    department: 'Emergency Department',
    patientId: 'PT-1188',
    eventType: 'Isolation Order Pending',
    description: 'Patient with suspected airborne infection transferred without isolation status updated in central board.',
    riskLevel: 'CRITICAL',
    policyId: 'POL-021',
    policyName: 'Infection Prevention / Isolation Policy',
    reason: 'Potential airborne exposure event in non-negative pressure triage hallway.',
    recommendedAction: 'Activate airborne isolation protocol immediately, move patient to Negative Pressure Bay 3, notify infection control officer.',
    status: 'ACTIVE',
    location: 'Triage Bay 2 - ED'
  },
  {
    id: 'EVT-9079',
    timestamp: new Date(Date.now() - 11 * 60000).toISOString(),
    timeAgo: '11 mins ago',
    department: 'Ward 3A',
    patientId: 'PT-2091',
    eventType: 'Discharge Med Reconciliation Incomplete',
    description: 'Discharge order created but pharmacist medication reconciliation incomplete.',
    riskLevel: 'MEDIUM',
    policyId: 'POL-034',
    policyName: 'Safe Discharge Policy',
    reason: 'High-risk cardiovascular medication discharge script unverified against home admission log.',
    recommendedAction: 'Hold discharge paperwork handoff until pharmacist completes 3-way medication reconciliation.',
    status: 'ACTIVE',
    location: 'Bed 308 - Ward 3A'
  },
  {
    id: 'EVT-9078',
    timestamp: new Date(Date.now() - 18 * 60000).toISOString(),
    timeAgo: '18 mins ago',
    department: 'Ward 2C',
    patientId: 'PT-3055',
    eventType: 'Fall-Risk Assessment Completed',
    description: 'Morse Fall Assessment completed (Score 65). Yellow wristband and bed rail alarms activated.',
    riskLevel: 'SAFE',
    policyId: 'POL-041',
    policyName: 'Fall Prevention Policy',
    reason: 'Routine compliance check verified successfully.',
    recommendedAction: 'Maintain current fall precautions and non-skid footwear protocol.',
    status: 'RESOLVED',
    location: 'Bed 214 - Ward 2C'
  },
  {
    id: 'EVT-9077',
    timestamp: new Date(Date.now() - 32 * 60000).toISOString(),
    timeAgo: '32 mins ago',
    department: 'Surgery OT-3',
    patientId: 'PT-1092',
    eventType: 'Surgical Timeout Sign-In Complete',
    description: 'WHO Surgical Checklist Timeout completed before incision for laparoscopic cholecystectomy.',
    riskLevel: 'SAFE',
    policyId: 'POL-061',
    policyName: 'Surgical Safety Checklist',
    reason: 'All 3 surgical checklist milestones verified by surgeon, anesthetist, and head scrub nurse.',
    recommendedAction: 'Proceed with surgical procedure under standard protocol.',
    status: 'RESOLVED',
    location: 'OT-3 - Building A'
  }
];

export const INITIAL_INCIDENTS: Incident[] = [
  {
    id: 'INC-2048',
    createdAt: new Date(Date.now() - 45 * 60000).toISOString(),
    updatedAt: new Date(Date.now() - 10 * 60000).toISOString(),
    department: 'Ward 4B',
    eventType: 'Medication Administration Variance',
    severity: 'HIGH',
    relatedPolicyId: 'POL-014',
    relatedPolicyName: 'Medication Administration Safety',
    description: 'IV Heparin infusion started without mandatory independent second-nurse dosage check on pyxis dispenser.',
    assignedOwner: 'Nurse Supt. R. Reddi',
    status: 'Action Required',
    patientId: 'PT-1042',
    correctiveAction: 'Infusion temporarily paused; second senior nurse conducted weight-based recalculation. Patient vitals stable, blood coagulation panel ordered.',
    resolutionNotes: 'Staff re-educated on POL-014 double-check mandate for anticoagulants.',
    rootCauseTag: 'Process Bypass',
    auditTrailCount: 4
  },
  {
    id: 'INC-2049',
    createdAt: new Date(Date.now() - 120 * 60000).toISOString(),
    updatedAt: new Date(Date.now() - 25 * 60000).toISOString(),
    department: 'Emergency Department',
    severity: 'CRITICAL',
    eventType: 'Airborne Isolation Delay',
    relatedPolicyId: 'POL-021',
    relatedPolicyName: 'Infection Prevention & Isolation',
    description: 'Patient presenting with hemoptysis and night sweats waited 42 minutes in general waiting room before airborne tag was applied.',
    assignedOwner: 'Dr. Meera Nair (Infection Control)',
    status: 'Investigating',
    patientId: 'PT-1188',
    correctiveAction: 'Patient placed in negative pressure Bay 3. Contact tracing initiated for 6 staff members in triage waiting room.',
    rootCauseTag: 'Triage Communication Gap',
    auditTrailCount: 6
  },
  {
    id: 'INC-2050',
    createdAt: new Date(Date.now() - 360 * 60000).toISOString(),
    updatedAt: new Date(Date.now() - 90 * 60000).toISOString(),
    department: 'Ward 3A',
    severity: 'MEDIUM',
    eventType: 'Discharge Reconciliation Omission',
    relatedPolicyId: 'POL-034',
    relatedPolicyName: 'Safe Discharge Policy',
    description: 'Discharge summary handed over without clarifying post-op oral anticoagulant titration schedule.',
    assignedOwner: 'P. Sharma (Case Management)',
    status: 'Resolved',
    patientId: 'PT-2091',
    correctiveAction: 'Clinical pharmacist contacted patient prior to hospital exit, reviewed medication schedule, and issued corrected printed discharge wallet.',
    resolutionNotes: 'Discharge workflow hard stop implemented in EMR requiring digital signature from clinical pharmacist.',
    rootCauseTag: 'EMR Workflow Hard-Stop Missing',
    auditTrailCount: 8
  }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'AUD-8801',
    timestamp: new Date(Date.now() - 2 * 60000).toISOString(),
    actor: 'CarePolicy Risk Engine v4.2',
    role: 'System Engine',
    action: 'RISK_ENGINE_TRIGGERED',
    object: 'Policy POL-014 (Medication Safety)',
    department: 'Ward 4B',
    status: 'ALERT',
    hash: '8f92a1c0d4e5',
    details: 'Flagged missing wristband scan during IV Heparin setup for PT-1042.'
  },
  {
    id: 'AUD-8800',
    timestamp: new Date(Date.now() - 10 * 60000).toISOString(),
    actor: 'Nurse Supt. R. Reddi',
    role: 'Nurse Manager',
    action: 'INCIDENT_CREATED',
    object: 'Incident INC-2048',
    department: 'Ward 4B',
    status: 'WARNING',
    hash: '7c31b9d2e1f4',
    details: 'Log incident INC-2048: Medication Administration Variance in Ward 4B.'
  },
  {
    id: 'AUD-8799',
    timestamp: new Date(Date.now() - 15 * 60000).toISOString(),
    actor: 'Dr. Meera Nair',
    role: 'Infection Control Officer',
    action: 'POLICY_ACK_REQUESTED',
    object: 'Policy POL-021 v3.4',
    department: 'Emergency',
    status: 'INFO',
    hash: '3a12e5f8b9d0',
    details: 'Broadcast mandatory policy re-acknowledgement request to all ED Triage staff.'
  },
  {
    id: 'AUD-8798',
    timestamp: new Date(Date.now() - 25 * 60000).toISOString(),
    actor: 'Dr. K. Swaminathan',
    role: 'Hospital Administrator',
    action: 'DEPARTMENT_RISK_UPDATED',
    object: 'Emergency Dept (Risk Score 71)',
    department: 'Emergency',
    status: 'WARNING',
    hash: '5d88c2f1a3e7',
    details: 'Risk score auto-calculated from active airborne exposure alert.'
  },
  {
    id: 'AUD-8797',
    timestamp: new Date(Date.now() - 40 * 60000).toISOString(),
    actor: 'System Auto-Auditor',
    role: 'System Engine',
    action: 'HASH_VERIFICATION_PASS',
    object: 'Audit Block #8796',
    department: 'Asterion Main',
    status: 'SUCCESS',
    hash: '9e01f4c7b2a6',
    details: 'Tamper-evident blockchain ledger state verified 100% intact.'
  }
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'NOTIF-101',
    timestamp: new Date(Date.now() - 2 * 60000).toISOString(),
    type: 'CRITICAL',
    title: 'Airborne Isolation Exception in ED',
    message: 'Patient PT-1188 transferred without airborne tag in ED. Immediate action required under POL-021.',
    relatedId: 'EVT-9080',
    relatedType: 'event',
    read: false
  },
  {
    id: 'NOTIF-102',
    timestamp: new Date(Date.now() - 10 * 60000).toISOString(),
    type: 'WARNING',
    title: 'Incident Action Required',
    message: 'Incident INC-2048 (Ward 4B Medication Variance) assigned to Nurse Supt. Reddi.',
    relatedId: 'INC-2048',
    relatedType: 'incident',
    read: false
  },
  {
    id: 'NOTIF-103',
    timestamp: new Date(Date.now() - 45 * 60000).toISOString(),
    type: 'INFO',
    title: 'Policy v4.3 Policy Ack Gap',
    message: '14 clinical users in Ward 4B have pending acknowledgements for POL-001.',
    relatedId: 'POL-001',
    relatedType: 'policy',
    read: true
  }
];

export const PRESET_SIMULATOR_SCENARIOS = [
  {
    id: 'SCEN-1',
    title: 'Surgical Contamination & Emergency Consent Override',
    department: 'Operating Theater & ED',
    scenarioText: 'Patient admitted via ED with active internal bleeding requires emergency laparotomy. Pre-op antibiotic timing exceeded 60 mins, sterile drape breach occurred during rapid intubation, and emergency consent form was signed without second attending physician witness.',
    category: 'Surgical + Infection + Legal Consent'
  },
  {
    id: 'SCEN-2',
    title: 'Pediatric High-Alert Dosage Mismatch & Off-Label Infusion',
    department: 'Pediatric ICU & Pharmacy',
    scenarioText: 'Weight-based IV insulin order calculated on outdated weight record (14kg vs 18kg). Pyxis barcode scan bypassed due to scanner failure, and telemetry cardiac alarm was silenced for 12 minutes during shift handoff.',
    category: 'Pediatrics + Medication + Telemetry'
  },
  {
    id: 'SCEN-3',
    title: 'Isolation Ward Breach, ICU Bed Shortage & Transport Failure',
    department: 'Emergency & ICU & Radiology',
    scenarioText: 'Patient with active open-cavity pulmonary TB transferred through main public hallway due to 125% ICU bed saturation. Negative pressure bay pressure differential lost (-0.8 Pa), and escort staff lacked fit-tested N95 respirators.',
    category: 'Infection + Capacity + Safety'
  },
  {
    id: 'SCEN-4',
    title: 'Controlled Substance Discrepancy & Verbal Order Handoff',
    department: 'General Ward 4B & Pharmacy',
    scenarioText: 'Night shift Pyxis narcotic audit revealed 4 ampoules of Fentanyl unverified. On-call physician issued unverified verbal order for IV hydromorphone without written EMR sign-off within 2 hours, and dual-RN waste signature was omitted.',
    category: 'Narcotics + Verbal Order + Handoff'
  },
  {
    id: 'SCEN-5',
    title: 'ED Overcrowding, Triage Delay & Unverified Blood Transfusion',
    department: 'Emergency & Blood Bank',
    scenarioText: 'Emergency Department at 140% capacity with 45-minute Triage Level 1 assessment delay. Packed Red Blood Cells (PRBC) unit administered without mandatory two-nurse bedside wristband barcode verification or baseline vital signs.',
    category: 'Triage + Blood Safety + Capacity'
  },
  {
    id: 'SCEN-6',
    title: 'Post-Sedation High Fall-Risk & Delayed Head Assessment',
    department: 'General Ward 3A',
    scenarioText: 'Patient post-endoscopy under conscious sedation with Morse Fall Score 75 attempted unassisted transfer to commode. Bedside motion alarm was disabled, resulting in an unwitnessed fall. Post-fall neurological check delayed by 35 minutes.',
    category: 'Fall Safety + Sedation + Post-Event'
  }
];
