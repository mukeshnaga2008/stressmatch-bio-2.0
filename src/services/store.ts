// StressMatch Bio 2.0 - Central State & Persistence Store
// Team VITALSYNC (Team ID: 10)

import {
  UserProfile,
  Farm,
  SoilAssessment,
  CropRecord,
  FinancialScenario,
  MicrobialCandidate,
  ResearchReference,
  ProposedConsortium,
  ValidationPlan,
  DecisionReport,
  NotificationItem,
} from '../types';

import {
  DEMO_USER,
  DEMO_FARM,
  DEMO_SOIL_ASSESSMENT,
  DEMO_FINANCIAL_SCENARIO,
  DEMO_PROPOSED_CONSORTIUM,
  DEMO_VALIDATION_PLAN,
  SEED_CROPS,
  SEED_MICROBIAL_CANDIDATES,
  SEED_REFERENCES,
  SEED_NOTIFICATIONS,
} from '../data/seedData';

const STORAGE_KEYS = {
  CURRENT_USER: 'smb_current_user',
  FARMS: 'smb_farms',
  ACTIVE_FARM_ID: 'smb_active_farm_id',
  SOIL_ASSESSMENTS: 'smb_soil_assessments',
  FINANCIAL_SCENARIOS: 'smb_financial_scenarios',
  MICROBIAL_CANDIDATES: 'smb_microbial_candidates',
  REFERENCES: 'smb_references',
  CONSORTIA: 'smb_consortia',
  VALIDATION_PLANS: 'smb_validation_plans',
  DECISION_REPORTS: 'smb_decision_reports',
  NOTIFICATIONS: 'smb_notifications',
  IS_DEMO_MODE: 'smb_is_demo_mode',
};

// Safe localStorage access
function loadStorage<T>(key: string, fallback: T): T {
  try {
    const item = localStorage.getItem(key);
    if (!item) return fallback;
    return JSON.parse(item) as T;
  } catch (err) {
    console.error(`Error loading ${key} from localStorage:`, err);
    return fallback;
  }
}

function saveStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error(`Error saving ${key} to localStorage:`, err);
  }
}

export class AppStore {
  private static instance: AppStore;
  private listeners: Set<() => void> = new Set();

  currentUser: UserProfile | null = null;
  isDemoMode = false;
  farms: Farm[] = [];
  activeFarmId: string | null = null;
  soilAssessments: SoilAssessment[] = [];
  crops: CropRecord[] = SEED_CROPS;
  financialScenarios: FinancialScenario[] = [];
  microbialCandidates: MicrobialCandidate[] = [];
  references: ResearchReference[] = [];
  consortia: ProposedConsortium[] = [];
  validationPlans: ValidationPlan[] = [];
  decisionReports: DecisionReport[] = [];
  notifications: NotificationItem[] = [];

  private constructor() {
    this.init();
  }

  static getInstance(): AppStore {
    if (!AppStore.instance) {
      AppStore.instance = new AppStore();
    }
    return AppStore.instance;
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    this.listeners.forEach((l) => l());
  }

  private init() {
    const user = loadStorage<UserProfile | null>(STORAGE_KEYS.CURRENT_USER, null);
    if (user) {
      this.currentUser = user;
      this.isDemoMode = loadStorage<boolean>(STORAGE_KEYS.IS_DEMO_MODE, false);
      this.farms = loadStorage<Farm[]>(STORAGE_KEYS.FARMS, []);
      this.activeFarmId = loadStorage<string | null>(STORAGE_KEYS.ACTIVE_FARM_ID, null);
      this.soilAssessments = loadStorage<SoilAssessment[]>(STORAGE_KEYS.SOIL_ASSESSMENTS, []);
      this.financialScenarios = loadStorage<FinancialScenario[]>(STORAGE_KEYS.FINANCIAL_SCENARIOS, []);
      this.microbialCandidates = loadStorage<MicrobialCandidate[]>(STORAGE_KEYS.MICROBIAL_CANDIDATES, SEED_MICROBIAL_CANDIDATES);
      this.references = loadStorage<ResearchReference[]>(STORAGE_KEYS.REFERENCES, SEED_REFERENCES);
      this.consortia = loadStorage<ProposedConsortium[]>(STORAGE_KEYS.CONSORTIA, []);
      this.validationPlans = loadStorage<ValidationPlan[]>(STORAGE_KEYS.VALIDATION_PLANS, []);
      this.decisionReports = loadStorage<DecisionReport[]>(STORAGE_KEYS.DECISION_REPORTS, []);
      this.notifications = loadStorage<NotificationItem[]>(STORAGE_KEYS.NOTIFICATIONS, []);
    } else {
      // Initialize with unauthenticated state
      this.microbialCandidates = SEED_MICROBIAL_CANDIDATES;
      this.references = SEED_REFERENCES;
    }
  }

  // Auth Methods
  loginDemoUser() {
    this.currentUser = { ...DEMO_USER };
    this.isDemoMode = true;
    this.farms = [{ ...DEMO_FARM }];
    this.activeFarmId = DEMO_FARM.id;
    this.soilAssessments = [{ ...DEMO_SOIL_ASSESSMENT }];
    this.financialScenarios = [{ ...DEMO_FINANCIAL_SCENARIO }];
    this.microbialCandidates = [...SEED_MICROBIAL_CANDIDATES];
    this.references = [...SEED_REFERENCES];
    this.consortia = [{ ...DEMO_PROPOSED_CONSORTIUM }];
    this.validationPlans = [{ ...DEMO_VALIDATION_PLAN }];
    this.notifications = [...SEED_NOTIFICATIONS];
    this.decisionReports = [];

    this.persistAll();
    this.notify();
  }

  login(email: string, _password?: string): boolean {
    if (!email) return false;
    const existingUser = loadStorage<UserProfile | null>(STORAGE_KEYS.CURRENT_USER, null);
    if (existingUser && existingUser.email === email) {
      this.currentUser = existingUser;
    } else {
      this.currentUser = {
        id: `usr-${Date.now()}`,
        name: email.split('@')[0],
        email,
        role: 'Farmer',
        preferredLanguage: 'en',
        defaultUnit: 'acre',
        defaultCurrency: 'INR',
        onboardingCompleted: false,
        createdAt: new Date().toISOString(),
      };
      // Fresh user starts with empty farms unless they load demo
      this.farms = [];
      this.activeFarmId = null;
      this.soilAssessments = [];
      this.financialScenarios = [];
      this.microbialCandidates = [...SEED_MICROBIAL_CANDIDATES];
      this.references = [...SEED_REFERENCES];
      this.consortia = [];
      this.validationPlans = [];
      this.decisionReports = [];
      this.notifications = [];
    }

    this.isDemoMode = false;
    this.persistAll();
    this.notify();
    return true;
  }

  signup(name: string, email: string, role: UserProfile['role'], organization?: string): boolean {
    this.currentUser = {
      id: `usr-${Date.now()}`,
      name,
      email,
      role,
      organization,
      preferredLanguage: 'en',
      defaultUnit: 'acre',
      defaultCurrency: 'INR',
      onboardingCompleted: false,
      createdAt: new Date().toISOString(),
    };
    this.isDemoMode = false;
    this.farms = [];
    this.activeFarmId = null;
    this.soilAssessments = [];
    this.financialScenarios = [];
    this.microbialCandidates = [...SEED_MICROBIAL_CANDIDATES];
    this.references = [...SEED_REFERENCES];
    this.consortia = [];
    this.validationPlans = [];
    this.decisionReports = [];
    this.notifications = [];

    this.persistAll();
    this.notify();
    return true;
  }

  logout() {
    this.currentUser = null;
    this.isDemoMode = false;
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    localStorage.removeItem(STORAGE_KEYS.IS_DEMO_MODE);
    this.notify();
  }

  resetDemoData() {
    this.loginDemoUser();
  }

  updateProfile(updates: Partial<UserProfile>) {
    if (!this.currentUser) return;
    this.currentUser = { ...this.currentUser, ...updates };
    saveStorage(STORAGE_KEYS.CURRENT_USER, this.currentUser);
    this.notify();
  }

  // Farm Operations
  getActiveFarm(): Farm | undefined {
    return this.farms.find((f) => f.id === this.activeFarmId) || this.farms[0];
  }

  setActiveFarmId(farmId: string) {
    this.activeFarmId = farmId;
    saveStorage(STORAGE_KEYS.ACTIVE_FARM_ID, farmId);
    this.notify();
  }

  addFarm(farmData: Omit<Farm, 'id' | 'userId' | 'createdAt' | 'updatedAt'>): Farm {
    const newFarm: Farm = {
      ...farmData,
      id: `farm-${Date.now()}`,
      userId: this.currentUser?.id || 'anon',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.farms.push(newFarm);
    if (!this.activeFarmId) {
      this.activeFarmId = newFarm.id;
    }
    saveStorage(STORAGE_KEYS.FARMS, this.farms);
    saveStorage(STORAGE_KEYS.ACTIVE_FARM_ID, this.activeFarmId);
    this.notify();
    return newFarm;
  }

  updateFarm(id: string, updates: Partial<Farm>) {
    this.farms = this.farms.map((f) => (f.id === id ? { ...f, ...updates, updatedAt: new Date().toISOString() } : f));
    saveStorage(STORAGE_KEYS.FARMS, this.farms);
    this.notify();
  }

  deleteFarm(id: string) {
    this.farms = this.farms.filter((f) => f.id !== id);
    if (this.activeFarmId === id) {
      this.activeFarmId = this.farms.length > 0 ? this.farms[0].id : null;
      saveStorage(STORAGE_KEYS.ACTIVE_FARM_ID, this.activeFarmId);
    }
    // Also remove associated records
    this.soilAssessments = this.soilAssessments.filter((s) => s.farmId !== id);
    this.financialScenarios = this.financialScenarios.filter((f) => f.farmId !== id);
    this.decisionReports = this.decisionReports.filter((d) => d.farmId !== id);

    saveStorage(STORAGE_KEYS.FARMS, this.farms);
    saveStorage(STORAGE_KEYS.SOIL_ASSESSMENTS, this.soilAssessments);
    saveStorage(STORAGE_KEYS.FINANCIAL_SCENARIOS, this.financialScenarios);
    saveStorage(STORAGE_KEYS.DECISION_REPORTS, this.decisionReports);
    this.notify();
  }

  // Soil Assessments
  getSoilAssessmentForFarm(farmId: string): SoilAssessment | undefined {
    return this.soilAssessments.find((s) => s.farmId === farmId);
  }

  saveSoilAssessment(assessmentData: Omit<SoilAssessment, 'id' | 'createdAt'>): SoilAssessment {
    const existingIndex = this.soilAssessments.findIndex((s) => s.farmId === assessmentData.farmId);
    let savedAssessment: SoilAssessment;

    if (existingIndex >= 0) {
      savedAssessment = {
        ...this.soilAssessments[existingIndex],
        ...assessmentData,
      };
      this.soilAssessments[existingIndex] = savedAssessment;
    } else {
      savedAssessment = {
        ...assessmentData,
        id: `soil-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      this.soilAssessments.push(savedAssessment);
    }

    saveStorage(STORAGE_KEYS.SOIL_ASSESSMENTS, this.soilAssessments);
    this.notify();
    return savedAssessment;
  }

  // Financial Scenarios
  getFinancialScenarioForFarm(farmId: string): FinancialScenario | undefined {
    return this.financialScenarios.find((f) => f.farmId === farmId);
  }

  saveFinancialScenario(scenarioData: Omit<FinancialScenario, 'id' | 'createdAt'>): FinancialScenario {
    const existingIndex = this.financialScenarios.findIndex((f) => f.farmId === scenarioData.farmId);
    let savedScenario: FinancialScenario;

    if (existingIndex >= 0) {
      savedScenario = {
        ...this.financialScenarios[existingIndex],
        ...scenarioData,
      };
      this.financialScenarios[existingIndex] = savedScenario;
    } else {
      savedScenario = {
        ...scenarioData,
        id: `fin-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      this.financialScenarios.push(savedScenario);
    }

    saveStorage(STORAGE_KEYS.FINANCIAL_SCENARIOS, this.financialScenarios);
    this.notify();
    return savedScenario;
  }

  // Microbial Candidates
  addMicrobialCandidate(candidate: Omit<MicrobialCandidate, 'id'>): MicrobialCandidate {
    const newCandidate: MicrobialCandidate = {
      ...candidate,
      id: `microbe-custom-${Date.now()}`,
    };
    this.microbialCandidates.push(newCandidate);
    saveStorage(STORAGE_KEYS.MICROBIAL_CANDIDATES, this.microbialCandidates);
    this.notify();
    return newCandidate;
  }

  // Research References
  addReference(reference: Omit<ResearchReference, 'id'>): ResearchReference {
    const newRef: ResearchReference = {
      ...reference,
      id: `ref-custom-${Date.now()}`,
    };
    this.references.push(newRef);
    saveStorage(STORAGE_KEYS.REFERENCES, this.references);
    this.notify();
    return newRef;
  }

  // Consortia
  saveProposedConsortium(consortiumData: Omit<ProposedConsortium, 'id' | 'createdAt'>): ProposedConsortium {
    const newConsortium: ProposedConsortium = {
      ...consortiumData,
      id: `consortium-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    this.consortia.push(newConsortium);
    saveStorage(STORAGE_KEYS.CONSORTIA, this.consortia);
    this.notify();
    return newConsortium;
  }

  // Validation Plans
  saveValidationPlan(planData: Omit<ValidationPlan, 'id' | 'createdAt'>): ValidationPlan {
    const newPlan: ValidationPlan = {
      ...planData,
      id: `plan-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    this.validationPlans.push(newPlan);
    saveStorage(STORAGE_KEYS.VALIDATION_PLANS, this.validationPlans);
    this.notify();
    return newPlan;
  }

  // Decision Reports
  saveDecisionReport(reportData: Omit<DecisionReport, 'id' | 'createdAt'>): DecisionReport {
    const newReport: DecisionReport = {
      ...reportData,
      id: `report-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    this.decisionReports.push(newReport);
    saveStorage(STORAGE_KEYS.DECISION_REPORTS, this.decisionReports);
    this.notify();
    return newReport;
  }

  // Notifications
  markNotificationRead(id: string) {
    this.notifications = this.notifications.map((n) => (n.id === id ? { ...n, isRead: true } : n));
    saveStorage(STORAGE_KEYS.NOTIFICATIONS, this.notifications);
    this.notify();
  }

  dismissNotification(id: string) {
    this.notifications = this.notifications.filter((n) => n.id !== id);
    saveStorage(STORAGE_KEYS.NOTIFICATIONS, this.notifications);
    this.notify();
  }

  // Backup and Export
  exportAllDataJson(): string {
    const bundle = {
      user: this.currentUser,
      farms: this.farms,
      soilAssessments: this.soilAssessments,
      financialScenarios: this.financialScenarios,
      consortia: this.consortia,
      validationPlans: this.validationPlans,
      decisionReports: this.decisionReports,
      exportedAt: new Date().toISOString(),
      version: 'StressMatch Bio 2.0 (Team VITALSYNC)',
    };
    return JSON.stringify(bundle, null, 2);
  }

  private persistAll() {
    saveStorage(STORAGE_KEYS.CURRENT_USER, this.currentUser);
    saveStorage(STORAGE_KEYS.IS_DEMO_MODE, this.isDemoMode);
    saveStorage(STORAGE_KEYS.FARMS, this.farms);
    saveStorage(STORAGE_KEYS.ACTIVE_FARM_ID, this.activeFarmId);
    saveStorage(STORAGE_KEYS.SOIL_ASSESSMENTS, this.soilAssessments);
    saveStorage(STORAGE_KEYS.FINANCIAL_SCENARIOS, this.financialScenarios);
    saveStorage(STORAGE_KEYS.MICROBIAL_CANDIDATES, this.microbialCandidates);
    saveStorage(STORAGE_KEYS.REFERENCES, this.references);
    saveStorage(STORAGE_KEYS.CONSORTIA, this.consortia);
    saveStorage(STORAGE_KEYS.VALIDATION_PLANS, this.validationPlans);
    saveStorage(STORAGE_KEYS.DECISION_REPORTS, this.decisionReports);
    saveStorage(STORAGE_KEYS.NOTIFICATIONS, this.notifications);
  }
}

export const store = AppStore.getInstance();
