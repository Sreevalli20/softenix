import { Policy, RiskLevel, SimulationResult, HospitalEvent, SimulatorParameters } from '../types';
import { INITIAL_POLICIES } from '../data/mockData';

export function runPolicyRuleEngine(
  inputScenario: string, 
  policies: Policy[] = INITIAL_POLICIES,
  params?: SimulatorParameters
): SimulationResult {
  const text = inputScenario.toLowerCase();

  // Keyword score dictionary
  let matchedPolicy: Policy | null = null;
  let highestScore = 0;

  for (const policy of policies) {
    let score = 0;
    for (const kw of policy.keywords) {
      if (text.includes(kw.toLowerCase())) {
        score += 2;
      }
    }
    if (score > highestScore) {
      highestScore = score;
      matchedPolicy = policy;
    }
  }

  // Fallback default policy if low keyword match
  if (!matchedPolicy || highestScore < 1) {
    if (text.includes('med') || text.includes('drug') || text.includes('dose') || text.includes('pill') || text.includes('insulin') || text.includes('fentanyl') || text.includes('narcotic')) {
      matchedPolicy = policies.find(p => p.id === 'POL-014') || policies[0];
    } else if (text.includes('isolat') || text.includes('airborne') || text.includes('mask') || text.includes('tb') || text.includes('infection') || text.includes('clean')) {
      matchedPolicy = policies.find(p => p.id === 'POL-021') || policies[0];
    } else if (text.includes('discharge') || text.includes('home') || text.includes('reconcil')) {
      matchedPolicy = policies.find(p => p.id === 'POL-034') || policies[0];
    } else if (text.includes('fall') || text.includes('rail') || text.includes('bed') || text.includes('slip') || text.includes('sedat')) {
      matchedPolicy = policies.find(p => p.id === 'POL-041') || policies[0];
    } else if (text.includes('surge') || text.includes('incision') || text.includes('ot') || text.includes('timeout') || text.includes('operat') || text.includes('laparotomy')) {
      matchedPolicy = policies.find(p => p.id === 'POL-061') || policies[0];
    } else if (text.includes('blood') || text.includes('transfus') || text.includes('prbc') || text.includes('plasma')) {
      matchedPolicy = policies.find(p => p.id === 'POL-073') || policies[0];
    } else {
      matchedPolicy = policies.find(p => p.id === 'POL-001') || policies[0];
    }
  }

  // Base Risk Severity & Conditions
  let riskLevel: RiskLevel = 'HIGH';
  let baseScore = 65;
  let detectedCondition = '';
  let recommendedWorkflow: string[] = [];
  let escalationPath = '';
  let auditRequirement = '';
  let complianceImpact = '';

  switch (matchedPolicy.id) {
    case 'POL-014':
      riskLevel = text.includes('insulin') || text.includes('heparin') || text.includes('fentanyl') || text.includes('chemo') ? 'CRITICAL' : 'HIGH';
      baseScore = riskLevel === 'CRITICAL' ? 88 : 72;
      detectedCondition = 'High-alert medication administration variance, unverified dose, or barcode bypass detected.';
      recommendedWorkflow = [
        'Pause medication administration immediately.',
        'Perform mandatory 2-nurse independent dosage and 5-Right verification on Pyxis.',
        'Check patient MAR allergy status and wristband barcode.',
        'Document variance and double-check signatures in EMR.'
      ];
      escalationPath = 'Notify Ward Charge Nurse & Duty Pharmacist if dosage discrepancy > 5%.';
      auditRequirement = 'Log double-verification digital signature and pyxis timestamp to central audit ledger.';
      complianceImpact = 'Prevents potential Adverse Drug Event (ADE) under National Patient Safety Goal 3.';
      break;

    case 'POL-021':
      riskLevel = 'CRITICAL';
      baseScore = 92;
      detectedCondition = 'Potential airborne or transmissible infection exposure event without active isolation protocol.';
      recommendedWorkflow = [
        'Halt patient movement/transport through public corridors.',
        'Apply fit-tested N95 mask to patient immediately and move to Negative Pressure Bay.',
        'Affix high-visibility Airborne Isolation Badge at room entrance.',
        'Initiate staff exposure contact tracing log.'
      ];
      escalationPath = 'Notify Infection Control Officer immediately; alert Environmental Services for negative pressure sanitization.';
      auditRequirement = 'Record e-Tag isolation status change and room pressure differential monitoring log.';
      complianceImpact = 'Prevents hospital-acquired exposure cluster and regulatory non-compliance citations.';
      break;

    case 'POL-034':
      riskLevel = text.includes('high risk') || text.includes('anticoagulant') ? 'CRITICAL' : 'MEDIUM';
      baseScore = riskLevel === 'CRITICAL' ? 82 : 52;
      detectedCondition = 'Incomplete pharmacist medication reconciliation prior to discharge order completion.';
      recommendedWorkflow = [
        'Place administrative hold on final discharge summary issuance.',
        'Assign urgent discharge medication reconciliation to clinical pharmacist.',
        'Verify pre-admission vs discharge medication list for drug interactions.',
        'Provide written discharge instructions and teach-back verification.'
      ];
      escalationPath = 'Escalate to Nursing Supervisor if pharmacist review delayed past 30 minutes.';
      auditRequirement = 'Store signed Medication Reconciliation Form and pharmacist clearance in EMR.';
      complianceImpact = 'Reduces 30-day hospital readmission risk by up to 34%.';
      break;

    case 'POL-041':
      riskLevel = text.includes('head') || text.includes('unassisted') || text.includes('sedat') ? 'HIGH' : 'MEDIUM';
      baseScore = riskLevel === 'HIGH' ? 76 : 48;
      detectedCondition = 'High fall-risk patient intervention gap, disabled motion alarm, or post-fall protocol trigger.';
      recommendedWorkflow = [
        'Engage bed rail motion sensor alarm and lower bed to lowest position.',
        'Affix yellow Fall Risk wristband and door signage.',
        'Ensure call bell within immediate reach and apply non-skid socks.',
        'Conduct Morse Fall Re-assessment.'
      ];
      escalationPath = 'Notify Physical Therapy and Geriatric Care team for high-risk mobility consult.';
      auditRequirement = 'Record shift Morse Fall Score and fall precaution checklist entry.';
      complianceImpact = 'Maintains zero-avoidable-inpatient-falls safety benchmark.';
      break;

    case 'POL-061':
      riskLevel = 'CRITICAL';
      baseScore = 94;
      detectedCondition = 'Surgical safety checklist, pre-incision Time Out verification omission, or sterile breach.';
      recommendedWorkflow = [
        'Stop surgical preparation or skin incision.',
        'Re-verify surgical site marking with attending surgeon in holding area.',
        'Convene full surgical team (Surgeon, Anesthetist, Scrub Nurse) for verbal Time Out.',
        'Confirm correct patient, site, procedure, and implant availability.'
      ];
      escalationPath = 'Notify Surgical Quality Chair immediately if site mark is missing or sterile drape compromised.';
      auditRequirement = 'File completed 3-phase WHO Surgical Checklist with surgeon and anesthetist digital signatures.';
      complianceImpact = 'Guarantees zero wrong-site or wrong-procedure surgical events.';
      break;

    case 'POL-073':
      riskLevel = 'CRITICAL';
      baseScore = 95;
      detectedCondition = 'Blood product bedside double-verification gap or transfusion reaction indicator.';
      recommendedWorkflow = [
        'Halt transfusion infusion immediately if active.',
        'Perform mandatory dual-RN bedside check of blood bag unit tag vs recipient MRN.',
        'Check baseline vitals and monitor for fever, chills, or hypotension.',
        'Keep IV line open with 0.9% Normal Saline.'
      ];
      escalationPath = 'Alert Blood Bank Director and Medical Officer immediately if mismatch or reaction observed.';
      auditRequirement = 'Log Transfusion Verification Slip signatures and post-transfusion vital sign logs.';
      complianceImpact = 'Prevents acute hemolytic transfusion reactions and blood bank audit citations.';
      break;

    default:
      riskLevel = 'HIGH';
      baseScore = 65;
      detectedCondition = `Operational exception detected regarding ${matchedPolicy.name}.`;
      recommendedWorkflow = [
        `Review core guidelines under policy ${matchedPolicy.id}.`,
        'Verify two patient identifiers and clinical orders.',
        'Document variance in EMR incident log.',
        'Notify responsible clinical supervisor.'
      ];
      escalationPath = 'Notify Quality & Compliance Officer if unresolved within 15 minutes.';
      auditRequirement = 'Record event timestamp and supervisor sign-off in audit log.';
      complianceImpact = `Ensures adherence to ${matchedPolicy.name} standard operational procedures.`;
      break;
  }

  // Adjust score based on custom scenario parameters
  let calculatedRiskScore = baseScore;
  if (params) {
    // Acuity adjustment (+ 4 per level above 2)
    calculatedRiskScore += (params.patientAcuity - 2) * 5;

    // Staffing pressure
    if (params.staffingRatio === '1:4') calculatedRiskScore += 8;
    if (params.staffingRatio === '1:6') calculatedRiskScore += 16;

    // Bed capacity overcrowding
    if (params.bedCapacity > 100) calculatedRiskScore += Math.round((params.bedCapacity - 100) * 0.4);

    // High alert med
    if (params.highAlertMed) calculatedRiskScore += 10;

    // Shift type
    if (params.shiftType === 'Night') calculatedRiskScore += 6;
    if (params.shiftType === 'Weekend Emergency') calculatedRiskScore += 12;

    // Bound between 10 and 99
    calculatedRiskScore = Math.min(99, Math.max(10, calculatedRiskScore));

    // Dynamic Risk Level update based on calculated score
    if (calculatedRiskScore >= 85) {
      riskLevel = 'CRITICAL';
      if (!recommendedWorkflow.some(w => w.includes('Command Center'))) {
        recommendedWorkflow.unshift('CRITICAL ESCALATION: Notify Hospital Operations Command Center immediately.');
      }
    } else if (calculatedRiskScore >= 65) {
      riskLevel = 'HIGH';
    } else if (calculatedRiskScore >= 40) {
      riskLevel = 'MEDIUM';
    } else {
      riskLevel = 'LOW';
    }
  }

  return {
    riskLevel,
    calculatedRiskScore,
    policyId: matchedPolicy.id,
    policyName: matchedPolicy.name,
    detectedCondition,
    recommendedWorkflow,
    escalationPath,
    auditRequirement,
    complianceImpact
  };
}

export function generateCustomHospitalScenario(options: {
  department: string;
  incidentType: string;
  complexity: 'Standard' | 'Multi-Department Compound' | 'Sentinel Emergency';
  keywords?: string;
}): {
  title: string;
  scenarioText: string;
  department: string;
  category: string;
  stepByStepDetails: string[];
} {
  const dept = options.department || 'Emergency Department';
  const type = options.incidentType || 'Medication Administration';
  const comp = options.complexity || 'Multi-Department Compound';
  const kw = options.keywords || '';

  let title = `${type} Variance in ${dept}`;
  let category = `${type} + ${comp}`;
  let scenarioText = '';
  let stepByStepDetails: string[] = [];

  if (type.toLowerCase().includes('medication')) {
    scenarioText = `High-alert medication order issued in ${dept} during high shift turnover. ${
      kw ? `Involving ${kw}. ` : ''
    }Pyxis dispenser barcode scanner failed, resulting in manual overrides. Dual-RN verification sign-off was bypassed due to staff shortage.`;
    stepByStepDetails = [
      '18:15 - Order placed in EMR during shift turnover.',
      '18:22 - Barcode scanner timeout; manual Pyxis override engaged.',
      '18:28 - Independent second nurse check unverified.',
      '18:32 - Policy Pulse™ flagged high-alert dosage discrepancy.'
    ];
  } else if (type.toLowerCase().includes('infection') || type.toLowerCase().includes('isolation')) {
    scenarioText = `Patient presenting to ${dept} with respiratory symptoms and potential airborne pathogen. ${
      kw ? `Notes: ${kw}. ` : ''
    }Negative pressure room pressure differential dropped below threshold (-0.8 Pa), and patient transport through main hallway occurred without active isolation e-Tag.`;
    stepByStepDetails = [
      '14:00 - Patient triaged in ED waiting room.',
      '14:12 - Negative pressure ventilation sensor triggered low differential pressure alarm.',
      '14:20 - Transport initiated across corridor without fit-tested N95 escort.',
      '14:25 - Infection Control Sentinel locked transport order.'
    ];
  } else if (type.toLowerCase().includes('surgical') || type.toLowerCase().includes('timeout')) {
    scenarioText = `Emergency procedure scheduled in ${dept}. ${
      kw ? `Details: ${kw}. ` : ''
    }Surgical site marking was unverified in pre-op holding area. Pre-incision WHO Surgical Timeout omitted due to rapid emergency prep.`;
    stepByStepDetails = [
      '09:10 - Patient wheeled into operating bay.',
      '09:18 - Pre-op holding site mark unverified on consent form.',
      '09:22 - Anesthesia started without full team WHO Timeout.',
      '09:24 - Surgical Safety Sentinel halted prep phase.'
    ];
  } else {
    scenarioText = `Clinical workflow exception detected in ${dept} under ${comp} conditions. ${
      kw ? `Focus area: ${kw}. ` : ''
    }Shift handoff communication missed critical patient risk score update, resulting in unmonitored transfer.`;
    stepByStepDetails = [
      '20:00 - Shift handoff completed without verbal checklist confirmation.',
      '20:15 - Patient acuity score updated in EMR without nurse alert ACK.',
      '20:30 - Patient transfer initiated without mandatory escort.',
      '20:35 - CarePolicy AI flagged multi-department protocol gap.'
    ];
  }

  return {
    title,
    scenarioText,
    department: dept,
    category,
    stepByStepDetails
  };
}

export function generateEventFromSimulatorType(
  type: 'Medication' | 'Isolation' | 'Discharge' | 'FallRisk' | 'Surgery' | 'Emergency' | 'Custom',
  customInput?: string
): HospitalEvent {
  const timestamp = new Date().toISOString();
  const id = `EVT-${Math.floor(1000 + Math.random() * 9000)}`;

  switch (type) {
    case 'Medication':
      return {
        id,
        timestamp,
        timeAgo: 'Just now',
        department: 'Ward 4B',
        patientId: `PT-${Math.floor(1000 + Math.random() * 8999)}`,
        eventType: 'Medication Verification Exception',
        description: 'High-alert IV medication pulled from dispenser without dual nurse barcode scan.',
        riskLevel: 'HIGH',
        policyId: 'POL-014',
        policyName: 'Medication Administration Safety',
        reason: 'Independent double-check and barcode verification incomplete before administration.',
        recommendedAction: 'Pause infusion setup. Conduct dual-RN barcode and dosage verification immediately.',
        status: 'ACTIVE',
        location: 'Bed 418 - Ward 4B'
      };

    case 'Isolation':
      return {
        id,
        timestamp,
        timeAgo: 'Just now',
        department: 'Emergency Department',
        patientId: `PT-${Math.floor(1000 + Math.random() * 8999)}`,
        eventType: 'Airborne Infection Exposure Risk',
        description: 'Patient presenting with suspected airborne symptoms moved without e-Isolation tag.',
        riskLevel: 'CRITICAL',
        policyId: 'POL-021',
        policyName: 'Infection Prevention & Isolation',
        reason: 'Infection control isolation protocol not engaged at triage.',
        recommendedAction: 'Immediately apply e-Tag isolation order and move patient to Negative Pressure Bay 3.',
        status: 'ACTIVE',
        location: 'Triage Waiting Room - ED'
      };

    case 'Discharge':
      return {
        id,
        timestamp,
        timeAgo: 'Just now',
        department: 'Ward 3A',
        patientId: `PT-${Math.floor(1000 + Math.random() * 8999)}`,
        eventType: 'Discharge Med Reconciliation Pending',
        description: 'Discharge transport called but pharmacist medication reconciliation incomplete.',
        riskLevel: 'MEDIUM',
        policyId: 'POL-034',
        policyName: 'Safe Discharge Policy',
        reason: 'Required medication reconciliation step unverified in EMR.',
        recommendedAction: 'Hold discharge release until clinical pharmacist signs off reconciliation.',
        status: 'ACTIVE',
        location: 'Bed 312 - Ward 3A'
      };

    case 'FallRisk':
      return {
        id,
        timestamp,
        timeAgo: 'Just now',
        department: 'General Ward 2C',
        patientId: `PT-${Math.floor(1000 + Math.random() * 8999)}`,
        eventType: 'Fall Risk Assessment Spike',
        description: 'Morse Fall Score reassessment calculated at 75 following sedation dose.',
        riskLevel: 'HIGH',
        policyId: 'POL-041',
        policyName: 'Fall Prevention Policy',
        reason: 'High fall risk score threshold exceeded without bed rail motion alarm enabled.',
        recommendedAction: 'Enable bed motion alarm, lower bed height, and apply yellow risk wristband.',
        status: 'ACTIVE',
        location: 'Bed 205 - Ward 2C'
      };

    case 'Surgery':
      return {
        id,
        timestamp,
        timeAgo: 'Just now',
        department: 'Surgery OT-2',
        patientId: `PT-${Math.floor(1000 + Math.random() * 8999)}`,
        eventType: 'Surgical Timeout Discrepancy',
        description: 'Pre-incision checklist missing confirmation of surgical site marking.',
        riskLevel: 'CRITICAL',
        policyId: 'POL-061',
        policyName: 'Surgical Safety Checklist',
        reason: 'Indelible surgical site mark unverified prior to skin incision.',
        recommendedAction: 'Halt procedure. Confirm site marking with operating surgeon before skin incision.',
        status: 'ACTIVE',
        location: 'Operating Theater 2'
      };

    case 'Emergency':
      return {
        id,
        timestamp,
        timeAgo: 'Just now',
        department: 'ICU / Critical Care',
        patientId: `PT-${Math.floor(1000 + Math.random() * 8999)}`,
        eventType: 'NEWS2 Physiological Escalation Alert',
        description: 'NEWS2 score spiked to 8 (SpO2 86%, HR 135) triggering Rapid Response Protocol.',
        riskLevel: 'CRITICAL',
        policyId: 'POL-055',
        policyName: 'Emergency Escalation & Rapid Response',
        reason: 'Physiological deterioration parameters exceeded threshold.',
        recommendedAction: 'Mobilize Rapid Response Team immediately. Prepare emergency airway cart.',
        status: 'ACTIVE',
        location: 'ICU Bed 08'
      };

    default: {
      const scenarioText = customInput || 'Custom operational event logged in hospital system.';
      const res = runPolicyRuleEngine(scenarioText);
      return {
        id,
        timestamp,
        timeAgo: 'Just now',
        department: 'General Ward',
        patientId: `PT-${Math.floor(1000 + Math.random() * 8999)}`,
        eventType: `Simulated Scenario (${res.policyId})`,
        description: scenarioText,
        riskLevel: res.riskLevel,
        policyId: res.policyId,
        policyName: res.policyName,
        reason: res.detectedCondition,
        recommendedAction: res.recommendedWorkflow[0] || 'Follow standard hospital policy.',
        status: 'ACTIVE',
        location: 'Asterion Clinical Unit'
      };
    }
  }
}
