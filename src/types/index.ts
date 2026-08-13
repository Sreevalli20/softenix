export type RiskLevel = 'SAFE' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export type IncidentStatus = 'Open' | 'Investigating' | 'Action Required' | 'Resolved' | 'Closed';

export type UserRole = 
  | 'Hospital Administrator' 
  | 'Nurse Manager' 
  | 'Compliance Officer' 
  | 'Infection Control Officer' 
  | 'Quality Manager';

export interface Policy {
  id: string; // e.g. POL-001
  name: string;
  department: string;
  version: string;
  effectiveDate: string;
  owner: string;
  riskLevel: RiskLevel;
  reviewStatus: 'Approved' | 'Under Review' | 'Pending Acknowledgement' | 'Archived';
  lastAcknowledgement: string;
  acknowledgementRate: number; // percentage 0-100
  purpose: string;
  appliesTo: string[];
  requiredActions: string[];
  prohibitedActions: string[];
  escalationConditions: string[];
  evidenceRequired: string[];
  versionHistory: {
    version: string;
    date: string;
    changes: string;
    author: string;
  }[];
  keywords: string[];
}

export interface HospitalEvent {
  id: string;
  timestamp: string;
  timeAgo: string;
  department: string;
  patientId?: string; // e.g. PT-1042
  eventType: string;
  description: string;
  riskLevel: RiskLevel;
  policyId?: string;
  policyName?: string;
  reason?: string;
  recommendedAction?: string;
  status: 'ACTIVE' | 'RESOLVED' | 'UNDER_REVIEW';
  location: string;
}

export interface Incident {
  id: string; // e.g. INC-2048
  createdAt: string;
  updatedAt: string;
  department: string;
  eventType: string;
  severity: RiskLevel;
  relatedPolicyId: string;
  relatedPolicyName: string;
  description: string;
  assignedOwner: string;
  status: IncidentStatus;
  patientId?: string;
  correctiveAction?: string;
  resolutionNotes?: string;
  rootCauseTag?: string;
  auditTrailCount: number;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  actor: string;
  role: string;
  action: string;
  object: string;
  department: string;
  status: 'SUCCESS' | 'WARNING' | 'ALERT' | 'INFO';
  hash: string;
  details?: string;
}

export interface DepartmentRisk {
  id: string;
  name: string;
  riskScore: number; // 0 - 100
  trend: 'UP' | 'DOWN' | 'STABLE';
  activeRisksCount: number;
  criticalIncidentsCount: number;
  topRiskCategory: string;
  headOfDept: string;
  location: string;
}

export interface AppNotification {
  id: string;
  timestamp: string;
  type: 'CRITICAL' | 'WARNING' | 'INFO' | 'RESOLVED';
  title: string;
  message: string;
  relatedId?: string;
  relatedType?: 'incident' | 'policy' | 'event';
  read: boolean;
}

export interface SimulatorParameters {
  patientAcuity: number; // 1 (Low) to 5 (Critical)
  staffingRatio: '1:1' | '1:2' | '1:4' | '1:6';
  bedCapacity: number; // 60 to 140 (%)
  highAlertMed: boolean;
  shiftType: 'Day' | 'Night' | 'Weekend Emergency';
}

export interface SimulationResult {
  riskLevel: RiskLevel;
  calculatedRiskScore: number; // 0 to 100
  policyId: string;
  policyName: string;
  detectedCondition: string;
  recommendedWorkflow: string[];
  escalationPath: string;
  auditRequirement: string;
  complianceImpact: string;
}
