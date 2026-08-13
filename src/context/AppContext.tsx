import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { 
  Policy, 
  HospitalEvent, 
  Incident, 
  AuditLog, 
  DepartmentRisk, 
  AppNotification, 
  UserRole,
  RiskLevel,
  IncidentStatus
} from '../types';
import { 
  INITIAL_POLICIES, 
  INITIAL_EVENTS, 
  INITIAL_INCIDENTS, 
  INITIAL_AUDIT_LOGS, 
  INITIAL_NOTIFICATIONS, 
  INITIAL_DEPARTMENTS 
} from '../data/mockData';
import { generateEventFromSimulatorType, runPolicyRuleEngine } from '../engine/policyEngine';
import confetti from 'canvas-confetti';

interface AppContextType {
  // State
  policies: Policy[];
  events: HospitalEvent[];
  incidents: Incident[];
  auditLogs: AuditLog[];
  notifications: AppNotification[];
  departments: DepartmentRisk[];
  currentRole: UserRole;
  selectedHospital: string;
  isLiveStreaming: boolean;
  searchQuery: string;
  isSearchOpen: boolean;
  activeTab: string;
  demoMode: boolean;
  isJudgeDemoRunning: boolean;
  judgeDemoStep: number;
  selectedPolicyForExplorer: Policy | null;
  selectedIncidentForWorkspace: Incident | null;
  unreadNotifCount: number;

  // Actions
  setActiveTab: (tab: string) => void;
  setCurrentRole: (role: UserRole) => void;
  setSelectedHospital: (hosp: string) => void;
  setIsSearchOpen: (open: boolean) => void;
  setSearchQuery: (query: string) => void;
  setSelectedPolicyForExplorer: (policy: Policy | null) => void;
  setSelectedIncidentForWorkspace: (incident: Incident | null) => void;
  
  // Business logic methods
  addEvent: (event: HospitalEvent) => void;
  resolveEvent: (eventId: string) => void;
  createIncidentFromEvent: (event: HospitalEvent) => Incident;
  createNewIncident: (incidentData: Partial<Incident>) => Incident;
  updateIncidentStatus: (incidentId: string, status: IncidentStatus, notes?: string, correctiveAction?: string) => void;
  acknowledgePolicy: (policyId: string, staffName?: string, staffRole?: string) => void;
  broadcastPolicyAckReminder: (policyId: string) => void;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  toggleLiveStreaming: () => void;
  resetDemoData: () => void;
  
  // Judge Demo
  startJudgeDemo: () => void;
  stopJudgeDemo: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'carepolicy_ai_v1_state';

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Load initial state from LocalStorage or defaults
  const loadInitialState = () => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          policies: parsed.policies || INITIAL_POLICIES,
          events: parsed.events || INITIAL_EVENTS,
          incidents: parsed.incidents || INITIAL_INCIDENTS,
          auditLogs: parsed.auditLogs || INITIAL_AUDIT_LOGS,
          notifications: parsed.notifications || INITIAL_NOTIFICATIONS,
          departments: parsed.departments || INITIAL_DEPARTMENTS,
          currentRole: parsed.currentRole || 'Hospital Administrator',
          selectedHospital: parsed.selectedHospital || 'Asterion General Hospital (Main Campus) - Hyderabad'
        };
      }
    } catch (e) {
      console.warn('Could not parse localStorage, falling back to mockData', e);
    }
    return {
      policies: INITIAL_POLICIES,
      events: INITIAL_EVENTS,
      incidents: INITIAL_INCIDENTS,
      auditLogs: INITIAL_AUDIT_LOGS,
      notifications: INITIAL_NOTIFICATIONS,
      departments: INITIAL_DEPARTMENTS,
      currentRole: 'Hospital Administrator' as UserRole,
      selectedHospital: 'Asterion General Hospital (Main Campus) - Hyderabad'
    };
  };

  const initial = loadInitialState();

  const [policies, setPolicies] = useState<Policy[]>(initial.policies);
  const [events, setEvents] = useState<HospitalEvent[]>(initial.events);
  const [incidents, setIncidents] = useState<Incident[]>(initial.incidents);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(initial.auditLogs);
  const [notifications, setNotifications] = useState<AppNotification[]>(initial.notifications);
  const [departments, setDepartments] = useState<DepartmentRisk[]>(initial.departments);
  const [currentRole, setCurrentRole] = useState<UserRole>(initial.currentRole);
  const [selectedHospital, setSelectedHospital] = useState<string>(initial.selectedHospital);

  const [activeTab, setActiveTab] = useState<string>('landing');
  const [isLiveStreaming, setIsLiveStreaming] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [demoMode, setDemoMode] = useState<boolean>(true);
  const [isJudgeDemoRunning, setIsJudgeDemoRunning] = useState<boolean>(false);
  const [judgeDemoStep, setJudgeDemoStep] = useState<number>(0);

  const [selectedPolicyForExplorer, setSelectedPolicyForExplorer] = useState<Policy | null>(null);
  const [selectedIncidentForWorkspace, setSelectedIncidentForWorkspace] = useState<Incident | null>(null);

  // Sync state to localStorage
  useEffect(() => {
    try {
      const stateToSave = {
        policies,
        events,
        incidents,
        auditLogs,
        notifications,
        departments,
        currentRole,
        selectedHospital
      };
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(stateToSave));
    } catch (e) {
      console.error('Failed to save to localStorage', e);
    }
  }, [policies, events, incidents, auditLogs, notifications, departments, currentRole, selectedHospital]);

  // Recalculate department risk scores based on active high/critical events & open incidents
  useEffect(() => {
    setDepartments(prevDepts => {
      return prevDepts.map(dept => {
        const deptEvents = events.filter(e => e.department.toLowerCase().includes(dept.name.toLowerCase().split(' ')[0].toLowerCase()) && e.status === 'ACTIVE');
        const deptIncidents = incidents.filter(i => i.department.toLowerCase().includes(dept.name.toLowerCase().split(' ')[0].toLowerCase()) && i.status !== 'Closed' && i.status !== 'Resolved');

        const criticalEvents = deptEvents.filter(e => e.riskLevel === 'CRITICAL').length;
        const highEvents = deptEvents.filter(e => e.riskLevel === 'HIGH').length;
        const openIncidents = deptIncidents.length;

        let baseScore = 20;
        baseScore += criticalEvents * 25 + highEvents * 15 + openIncidents * 12;
        if (baseScore > 98) baseScore = 98;

        return {
          ...dept,
          riskScore: Math.round(baseScore),
          activeRisksCount: deptEvents.length,
          criticalIncidentsCount: deptIncidents.filter(i => i.severity === 'CRITICAL').length
        };
      });
    });
  }, [events, incidents]);

  // Handle live event stream timer
  useEffect(() => {
    if (!isLiveStreaming) return;

    const types: Array<'Medication' | 'Isolation' | 'Discharge' | 'FallRisk' | 'Surgery' | 'Emergency'> = [
      'Medication', 'Isolation', 'Discharge', 'FallRisk', 'Surgery', 'Emergency'
    ];

    const timer = setInterval(() => {
      const randomType = types[Math.floor(Math.random() * types.length)];
      const newEvt = generateEventFromSimulatorType(randomType);
      addEvent(newEvt);
    }, 7000);

    return () => clearInterval(timer);
  }, [isLiveStreaming]);

  // Auto audit log generator helper
  const logAuditEntry = (action: string, object: string, dept: string, status: 'SUCCESS' | 'WARNING' | 'ALERT' | 'INFO', details?: string) => {
    const randomHash = Math.random().toString(36).substring(2, 8) + Math.random().toString(36).substring(2, 8);
    const newAudit: AuditLog = {
      id: `AUD-${Math.floor(8800 + Math.random() * 1000)}`,
      timestamp: new Date().toISOString(),
      actor: currentRole === 'Hospital Administrator' ? 'Operations Controller' : currentRole,
      role: currentRole,
      action,
      object,
      department: dept,
      status,
      hash: randomHash,
      details
    };
    setAuditLogs(prev => [newAudit, ...prev]);
  };

  const addEvent = (newEvent: HospitalEvent) => {
    setEvents(prev => [newEvent, ...prev.slice(0, 49)]); // keep latest 50

    // Log audit
    logAuditEntry(
      'POLICY_PULSE_EVENT_DETECTED',
      `Event ${newEvent.id} (${newEvent.eventType})`,
      newEvent.department,
      newEvent.riskLevel === 'CRITICAL' ? 'ALERT' : newEvent.riskLevel === 'HIGH' ? 'WARNING' : 'INFO',
      newEvent.description
    );

    // Create Notification if HIGH or CRITICAL
    if (newEvent.riskLevel === 'HIGH' || newEvent.riskLevel === 'CRITICAL') {
      const newNotif: AppNotification = {
        id: `NOTIF-${Date.now()}`,
        timestamp: new Date().toISOString(),
        type: newEvent.riskLevel === 'CRITICAL' ? 'CRITICAL' : 'WARNING',
        title: `${newEvent.riskLevel} Risk: ${newEvent.eventType}`,
        message: `${newEvent.description} Policy matched: ${newEvent.policyName || 'General Policy'}.`,
        relatedId: newEvent.id,
        relatedType: 'event',
        read: false
      };
      setNotifications(prev => [newNotif, ...prev]);
    }
  };

  const resolveEvent = (eventId: string) => {
    setEvents(prev => prev.map(e => e.id === eventId ? { ...e, status: 'RESOLVED' as const } : e));
    const target = events.find(e => e.id === eventId);
    if (target) {
      logAuditEntry('EVENT_MARKED_RESOLVED', `Event ${eventId}`, target.department, 'SUCCESS', 'Operational guidance completed.');
    }
  };

  const createIncidentFromEvent = (event: HospitalEvent): Incident => {
    const incidentId = `INC-${Math.floor(2050 + Math.random() * 900)}`;
    const newInc: Incident = {
      id: incidentId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      department: event.department,
      eventType: event.eventType,
      severity: event.riskLevel,
      relatedPolicyId: event.policyId || 'POL-001',
      relatedPolicyName: event.policyName || 'General Safety Policy',
      description: event.description,
      assignedOwner: `${currentRole} Lead`,
      status: 'Open',
      patientId: event.patientId,
      correctiveAction: event.recommendedAction,
      auditTrailCount: 2
    };

    setIncidents(prev => [newInc, ...prev]);
    logAuditEntry('INCIDENT_CREATED', `Incident ${incidentId}`, event.department, 'WARNING', `Created from event ${event.id}`);

    // Add notification
    const newNotif: AppNotification = {
      id: `NOTIF-${Date.now()}`,
      timestamp: new Date().toISOString(),
      type: 'WARNING',
      title: `Incident ${incidentId} Created`,
      message: `Assigned to ${currentRole} Lead in ${event.department}.`,
      relatedId: incidentId,
      relatedType: 'incident',
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);

    return newInc;
  };

  const createNewIncident = (data: Partial<Incident>): Incident => {
    const incidentId = `INC-${Math.floor(2100 + Math.random() * 900)}`;
    const newInc: Incident = {
      id: incidentId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      department: data.department || 'General Ward',
      eventType: data.eventType || 'Manual Incident Report',
      severity: data.severity || 'HIGH',
      relatedPolicyId: data.relatedPolicyId || 'POL-082',
      relatedPolicyName: data.relatedPolicyName || 'Incident Reporting Policy',
      description: data.description || 'Manual incident logged by operations team.',
      assignedOwner: data.assignedOwner || currentRole,
      status: 'Open',
      patientId: data.patientId || `PT-${Math.floor(1000 + Math.random() * 8999)}`,
      correctiveAction: data.correctiveAction || 'Investigating operational variance.',
      auditTrailCount: 1
    };

    setIncidents(prev => [newInc, ...prev]);
    logAuditEntry('INCIDENT_MANUAL_CREATED', `Incident ${incidentId}`, newInc.department, 'WARNING', newInc.description);
    return newInc;
  };

  const updateIncidentStatus = (
    incidentId: string, 
    status: IncidentStatus, 
    notes?: string, 
    correctiveAction?: string
  ) => {
    setIncidents(prev => prev.map(inc => {
      if (inc.id === incidentId) {
        return {
          ...inc,
          status,
          updatedAt: new Date().toISOString(),
          resolutionNotes: notes || inc.resolutionNotes,
          correctiveAction: correctiveAction || inc.correctiveAction,
          auditTrailCount: inc.auditTrailCount + 1
        };
      }
      return inc;
    }));

    const inc = incidents.find(i => i.id === incidentId);
    if (inc) {
      logAuditEntry(
        `INCIDENT_STATUS_${status.toUpperCase().replace(/\s+/g, '_')}`,
        `Incident ${incidentId}`,
        inc.department,
        status === 'Resolved' || status === 'Closed' ? 'SUCCESS' : 'INFO',
        `Status updated to ${status}. ${notes ? `Notes: ${notes}` : ''}`
      );
    }
  };

  const acknowledgePolicy = (policyId: string, staffName?: string, staffRole?: string) => {
    const actorName = staffName || 'Dr. Sarah Chen';
    const actorRole = staffRole || currentRole;

    setPolicies(prev => prev.map(p => {
      if (p.id === policyId) {
        const newRate = Math.min(100, p.acknowledgementRate + 3);
        return {
          ...p,
          acknowledgementRate: newRate,
          lastAcknowledgement: new Date().toISOString().split('T')[0]
        };
      }
      return p;
    }));

    const pol = policies.find(p => p.id === policyId);
    if (pol) {
      logAuditEntry(
        'POLICY_ACKNOWLEDGED_BY_STAFF',
        `Policy ${policyId} (${pol.name})`,
        pol.department,
        'SUCCESS',
        `Digital signature verified for ${actorName} (${actorRole}). Policy acknowledgment recorded.`
      );

      // Trigger notification confirmation
      const newNotif: AppNotification = {
        id: `NOTIF-${Date.now()}`,
        timestamp: new Date().toISOString(),
        type: 'RESOLVED',
        title: `Policy ${policyId} Acknowledged`,
        message: `${actorName} (${actorRole}) digitally signed and confirmed adherence to ${pol.name}.`,
        relatedId: policyId,
        relatedType: 'policy',
        read: false
      };
      setNotifications(prev => [newNotif, ...prev]);
    }
  };

  const broadcastPolicyAckReminder = (policyId: string) => {
    const pol = policies.find(p => p.id === policyId);
    if (!pol) return;

    logAuditEntry(
      'POLICY_ACK_BROADCAST_SENT',
      `Policy ${policyId} (${pol.name})`,
      pol.department,
      'WARNING',
      `Broadcasted high-priority policy acknowledgment reminder to all ${pol.department} staff.`
    );

    const newNotif: AppNotification = {
      id: `NOTIF-${Date.now()}`,
      timestamp: new Date().toISOString(),
      type: 'WARNING',
      title: `Low Ack Rate Alert: ${pol.name}`,
      message: `Policy ${pol.id} acknowledgment rate is currently ${pol.acknowledgementRate}%. Reminder broadcasted to ${pol.department} staff.`,
      relatedId: policyId,
      relatedType: 'policy',
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const toggleLiveStreaming = () => {
    setIsLiveStreaming(prev => !prev);
  };

  const resetDemoData = () => {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    setPolicies(INITIAL_POLICIES);
    setEvents(INITIAL_EVENTS);
    setIncidents(INITIAL_INCIDENTS);
    setAuditLogs(INITIAL_AUDIT_LOGS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setDepartments(INITIAL_DEPARTMENTS);
    setCurrentRole('Hospital Administrator');
    setSelectedHospital('Asterion General Hospital (Main Campus) - Hyderabad');
    setIsLiveStreaming(false);
  };

  // Automated Judge Demo script (60-90s interactive walk-through)
  const startJudgeDemo = () => {
    setIsJudgeDemoRunning(true);
    setJudgeDemoStep(1);
    setActiveTab('command-center');

    // Step 1: Command Center view (0 - 5s)
    setTimeout(() => {
      setJudgeDemoStep(2); // Trigger Medication Exception event
      const medEvt = generateEventFromSimulatorType('Medication');
      medEvt.description = 'DEMO TRIGGER: Unverified Heparin IV dose initiated in Ward 4B for PT-1042';
      addEvent(medEvt);
    }, 4000);

    // Step 2: Navigate to Live Event Stream & highlight event (5 - 10s)
    setTimeout(() => {
      setJudgeDemoStep(3);
      setActiveTab('event-stream');
    }, 9000);

    // Step 3: Auto-create Incident from event (10 - 15s)
    setTimeout(() => {
      setJudgeDemoStep(4);
      const demoEvt = events[0] || generateEventFromSimulatorType('Medication');
      const inc = createIncidentFromEvent(demoEvt);
      setSelectedIncidentForWorkspace(inc);
      setActiveTab('incident-workspace');
    }, 14000);

    // Step 4: Move incident through stages (15 - 20s)
    setTimeout(() => {
      setJudgeDemoStep(5);
      if (incidents.length > 0) {
        updateIncidentStatus(incidents[0].id, 'Action Required', 'Nurse double-check performed, dose recalculated.', 'Verified by senior pharmacist.');
      }
    }, 19000);

    // Step 5: Resolve Incident & show Audit log (20 - 25s)
    setTimeout(() => {
      setJudgeDemoStep(6);
      if (incidents.length > 0) {
        updateIncidentStatus(incidents[0].id, 'Resolved', 'Corrective protocol complete. Zero patient harm confirmed.', 'EMR MAR verification logged.');
      }
      setActiveTab('audit-timeline');
    }, 24000);

    // Step 6: View Analytics & celebrate (25 - 30s)
    setTimeout(() => {
      setJudgeDemoStep(7);
      setActiveTab('analytics');
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }, 29000);

    // End Judge Demo (35s)
    setTimeout(() => {
      setIsJudgeDemoRunning(false);
      setJudgeDemoStep(0);
    }, 35000);
  };

  const stopJudgeDemo = () => {
    setIsJudgeDemoRunning(false);
    setJudgeDemoStep(0);
  };

  const unreadNotifCount = notifications.filter(n => !n.read).length;

  return (
    <AppContext.Provider value={{
      policies,
      events,
      incidents,
      auditLogs,
      notifications,
      departments,
      currentRole,
      selectedHospital,
      isLiveStreaming,
      searchQuery,
      isSearchOpen,
      activeTab,
      demoMode,
      isJudgeDemoRunning,
      judgeDemoStep,
      selectedPolicyForExplorer,
      selectedIncidentForWorkspace,
      unreadNotifCount,

      setActiveTab,
      setCurrentRole,
      setSelectedHospital,
      setIsSearchOpen,
      setSearchQuery,
      setSelectedPolicyForExplorer,
      setSelectedIncidentForWorkspace,

      addEvent,
      resolveEvent,
      createIncidentFromEvent,
      createNewIncident,
      updateIncidentStatus,
      acknowledgePolicy,
      broadcastPolicyAckReminder,
      markNotificationAsRead,
      markAllNotificationsAsRead,
      toggleLiveStreaming,
      resetDemoData,

      startJudgeDemo,
      stopJudgeDemo
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
