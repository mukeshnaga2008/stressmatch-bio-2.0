// StressMatch Bio 2.0 - Core Domain Models & Types
// Team VITALSYNC (Team ID: 10)

export type UserRole = 'Farmer' | 'Researcher' | 'Student' | 'Agronomist' | 'Other';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  organization?: string;
  preferredLanguage: string;
  defaultUnit: 'acre' | 'hectare' | 'sq_meter';
  defaultCurrency: 'INR' | 'USD' | 'EUR' | 'GBP';
  defaultFarmId?: string;
  onboardingCompleted: boolean;
  createdAt: string;
}

export interface FarmPlot {
  id: string;
  plotName: string;
  area: number; // in farm's unit
  soilType?: string;
  currentCrop?: string;
  notes?: string;
}

export interface Farm {
  id: string;
  userId: string;
  name: string;
  country: string;
  state: string;
  district: string;
  village?: string;
  totalArea: number;
  areaUnit: 'acre' | 'hectare' | 'sq_meter';
  currentCrop?: string;
  plannedSeason: string;
  irrigationType: 'Canal' | 'Borewell/Tubewell' | 'Drip' | 'Rainfed' | 'Tank' | 'Other';
  waterAvailability: 'Abundant' | 'Moderate' | 'Scarce' | 'Seasonal';
  soilType?: string;
  knownSalinityConcern: boolean;
  knownDroughtConcern: boolean;
  notes?: string;
  plots: FarmPlot[];
  isArchived?: boolean;
  createdAt: string;
  updatedAt: string;
}

export type SoilTexture = 
  | 'Clay' 
  | 'Clay Loam' 
  | 'Loam' 
  | 'Sandy Loam' 
  | 'Silty Clay Loam' 
  | 'Silty Loam' 
  | 'Sand' 
  | 'Unknown';

export type ECUnit = 'dS/m' | 'mS/cm' | 'µS/cm' | 'mmhos/cm';
export type ECMethod = '1:2.5 soil-water suspension' | '1:5 soil-water suspension' | 'Saturated paste extract (ECe)' | 'Field probe / in-situ' | 'Unknown';

export interface SoilAssessment {
  id: string;
  farmId: string;
  assessmentDate: string;
  testSource: string; // e.g. "KVK Soil Testing Lab", "Self-kit", "Synthetic Demo Data"
  isSyntheticDemo?: boolean;

  // Primary Chemical Measurements
  soilPH?: number; // e.g. 7.8
  soilEC?: number; // e.g. 3.4
  ecUnit: ECUnit;
  ecMethod: ECMethod;

  // Physical & Biological
  soilTexture: SoilTexture;
  organicCarbonPct?: number; // % organic carbon, e.g. 0.55
  nitrogenKgHa?: number; // Available N in kg/ha
  phosphorusKgHa?: number; // Available P in kg/ha
  potassiumKgHa?: number; // Available K in kg/ha
  drainageCondition: 'Well-drained' | 'Moderately drained' | 'Poorly drained' | 'Waterlogged' | 'Unknown';

  // Irrigation Water Assessment
  waterEC?: number; // Water EC
  waterECUnit: ECUnit;
  waterQualityCategory: 'Good (< 0.75 dS/m)' | 'Moderate Saline (0.75 - 2.0 dS/m)' | 'High Saline (2.0 - 4.0 dS/m)' | 'Hazardous (> 4.0 dS/m)' | 'Unknown';

  // Derived Diagnostic Flags & Explanations
  salinityClass: 'Non-saline' | 'Slightly saline' | 'Moderately saline' | 'Strongly saline' | 'Undetermined';
  phClass: 'Acidic' | 'Neutral' | 'Moderately alkaline' | 'Strongly alkaline / sodic risk' | 'Undetermined';
  identifiedConstraints: string[];
  missingCriticalTests: string[];
  notes?: string;
  createdAt: string;
}

export interface CropRecord {
  id: string;
  commonName: string;
  scientificName: string;
  suitableClimate: string;
  typicalDurationDays: number; // e.g. 125
  soilPreferences: string;
  salinityThresholdECe: number; // in dS/m where yield decline starts
  salinityYieldLossPerDsm: number; // % yield loss per dS/m above threshold
  droughtTolerance: 'High' | 'Moderate' | 'Low';
  waterRequirementMm: number; // e.g. 1100 mm for rice
  suitableSeasons: string[];
  marketPotential: 'High' | 'Moderate' | 'Niche';
  verifiedSource: string;
  isScientificDemonstration?: boolean;
  limitations: string;
  isVerified: boolean;
}

export interface CropSuitabilityResult {
  crop: CropRecord;
  suitabilityCategory: 'Highly Suitable' | 'Moderately Suitable' | 'Marginal / High Risk' | 'Not Recommended' | 'Insufficient Data';
  suitabilityScore: number; // 0 - 100
  positiveFactors: string[];
  constraintsAndRisks: string[];
  missingInformation: string[];
  sourceBasis: string;
  reasoning: string;
}

export interface CostItem {
  id: string;
  category: 'Seed' | 'Fertilizer' | 'Labour' | 'Irrigation & Energy' | 'Machinery' | 'Crop Protection' | 'Harvesting' | 'Transport & Market' | 'Land Rent' | 'Other';
  label: string;
  amount: number; // per acre or total
  isPerAcre: boolean;
}

export interface FinancialScenario {
  id: string;
  farmId: string;
  cropName: string;
  cultivatedArea: number; // in farm unit
  areaUnit: 'acre' | 'hectare' | 'sq_meter';
  currency: string;
  expectedYieldPerUnit: number; // e.g. 22 quintals/acre or 55 bags/acre
  yieldUnitName: string; // e.g. "quintals" or "kg" or "tons"
  sellingPricePerUnit: number; // price per quintal/kg
  costItems: CostItem[];
  sourceAndDateNotes: string;

  // Calculated values
  totalHarvest: number;
  totalRevenue: number;
  totalCultivationCost: number;
  estimatedNetReturn: number;
  netReturnPerAreaUnit: number;
  breakEvenSellingPrice: number;
  breakEvenYield: number;

  // Scenario Variations
  scenarios: {
    conservative: { yield: number; price: number; cost: number; netReturn: number };
    baseline: { yield: number; price: number; cost: number; netReturn: number };
    optimistic: { yield: number; price: number; cost: number; netReturn: number };
  };

  createdAt: string;
}

export type EvidenceStatus = 
  | 'Primary experimental evidence'
  | 'Review-level evidence'
  | 'Indirect or related evidence'
  | 'Insufficient evidence'
  | 'Compatibility untested'
  | 'Validation required';

export interface MicrobialCandidate {
  id: string;
  candidateName: string; // e.g. "RWL-1"
  exactStrainId: string; // e.g. "Bacillus amyloliquefaciens strain RWL-1"
  species: string; // e.g. "Bacillus amyloliquefaciens"
  microbialGroup: 'Endophytic Bacteria' | 'Rhizobacteria (PGPR)' | 'Actinobacteria' | 'Fungi / Trichoderma' | 'Cyanobacteria' | 'Arbuscular Mycorrhizal Fungi';
  sourcePublication: string; // Citation string
  doiOrUrl: string;
  cropStudied: string; // e.g. "Rice"
  scientificCropName: string; // e.g. "Oryza sativa L."
  stressTypeStudied: 'Salinity' | 'Drought' | 'Combined Salinity & Drought' | 'Osmotic' | 'Nutrient Deficient';
  stressIntensityReported: string; // e.g. "150 mM NaCl (approx 15 dS/m)"
  experimentalEnvironment: 'Laboratory (In-vitro / Petri)' | 'Growth Chamber' | 'Greenhouse Pot Trial' | 'Field Microplot' | 'Open Field Trial';
  growthStageStudied: 'Germination & Seedling' | 'Vegetative' | 'Reproductive / Grain filling' | 'Whole cycle';
  
  // Documented Traits (with explicit evidence states)
  traits: {
    accDeaminase: 'Documented Positive' | 'Documented Negative' | 'Unknown';
    exopolysaccharideProduction: 'Documented Positive' | 'Documented Negative' | 'Unknown';
    phosphateSolubilization: 'Documented Positive' | 'Documented Negative' | 'Unknown';
    phytohormoneProductionIAA: 'Documented Positive' | 'Documented Negative' | 'Unknown';
    antioxidantEnzymeStimulation: 'Documented Positive' | 'Documented Negative' | 'Unknown';
    osmoprotectantProlineAccumulation: 'Documented Positive' | 'Documented Negative' | 'Unknown';
    sodiumIonExclusionNaKHomeostasis: 'Documented Positive' | 'Documented Negative' | 'Unknown';
    siderophoreProduction: 'Documented Positive' | 'Documented Negative' | 'Unknown';
  };

  measuredOutcomes: string; // e.g. "+31% shoot biomass, -42% endogenous ethylene, higher chlorophyll"
  experimentalDesign: string; // e.g. "Completely Randomized Design (CRD), n=5 biological replicates"
  controlGroupDescribed: string; // e.g. "Uninoculated stressed (150mM NaCl) and uninoculated unstressed control"
  replicationDetails: string; // e.g. "5 replicates per treatment, repeated twice"
  durationDays: number; // e.g. 21 days post-transplant
  compatibilityEvidenceNote: string; // e.g. "Untested with other co-inoculants in cited study"
  biosafetyInformation: 'BSL-1 (Generally Regarded As Safe / Non-pathogenic)' | 'Requires Strain-Level Pathogenicity Screening' | 'Incomplete Biosafety Documentation';
  importantLimitations: string; // e.g. "Greenhouse pot trial; field persistence in native microbiome unverified."
  dataConfidenceRating: 'High (Primary peer-reviewed study with controls)' | 'Moderate (Related model crop or in vitro)' | 'Low (Review mention only)';
  exactPageOrTableRef: string; // e.g. "Table 2, Fig 4 (Khan et al. 2020)"
  evidenceStatus: EvidenceStatus;
  reviewerNotes: string;
}

export interface StressMismatchFlag {
  category: 'Crop Mismatch' | 'Stress Type Mismatch' | 'Stress Intensity Mismatch' | 'Environment Mismatch' | 'Growth Stage Mismatch' | 'Biosafety Flag' | 'Compatibility Gap';
  severity: 'Critical' | 'Warning' | 'Informational';
  description: string;
  recommendation: string;
}

export interface CandidateScoreBreakdown {
  targetStressScore: number; // T: 0-100
  plantGrowthScore: number; // G: 0-100
  compatibilityScore: number; // C: 0-100
  repeatabilityScore: number; // R: 0-100
  feasibilityScore: number; // F: 0-100
  overallScore: number; // S = 0.30T + 0.25G + 0.20C + 0.15R + 0.10F
  evidenceCompletenessPct: number; // 0-100% of required fields actually documented
  biosafetyClearance: boolean;
}

export interface ProposedConsortium {
  id: string;
  name: string;
  targetCrop: string;
  targetStress: string;
  selectedCandidateIds: string[];
  rationale: string;
  complementaryTraitsIdentified: string[];
  knownCompatibilityFindings: string;
  potentialBiologicalRisks: string[];
  missingEvidenceGaps: string[];
  recommendedLaboratoryCompatibilityTests: string[];
  recommendedPlantValidationExperiment: string;
  hypothesisLabel: string; // "Proposed consortium hypothesis — biological compatibility and plant benefit have not yet been established."
  createdAt: string;
}

export interface ValidationTreatment {
  id: string;
  treatmentName: string;
  category: 'Unstressed Control' | 'Stressed Control (No Microbe)' | 'Single Candidate Treatment' | 'Consortium Treatment' | 'Standard Reference Treatment';
  inoculantDetails: string;
  stressCondition: string;
  replicateCount: number;
  purposeRationale: string;
}

export interface ValidationPlan {
  id: string;
  targetCrop: string;
  targetVariety: string;
  targetStress: string;
  stressIntensityAndMethod: string; // e.g. "120 mM NaCl hydroponic / pot drench with electrical conductivity check"
  consortiumOrCandidateId?: string;
  consortiumName?: string;
  experimentalSetting: 'Laboratory / Hydroponics' | 'Growth Chamber' | 'Greenhouse Pots' | 'Confined Net-house' | 'Field Microplots';
  growthStage: 'Seedling stage (0-21 days)' | 'Vegetative tillering' | 'Panicle initiation' | 'Full reproductive cycle';
  availableEquipment: string[];
  durationDays: number;
  replicationCapacity: number; // e.g. 4-6 biological replicates per treatment
  researchQuestion: string;
  hypothesisStatement: string;
  objectives: string[];
  treatments: ValidationTreatment[];
  measurementSchedule: {
    dayInterval: string;
    measurements: string[];
  }[];
  primaryOutcomes: string[];
  dataRecordingTemplateHeaders: string[];
  statisticalAnalysisApproach: string; // e.g. "One-way ANOVA followed by Tukey's HSD test (p < 0.05)"
  biosafetyChecklist: { item: string; verified: boolean }[];
  predefinedSuccessCriteria: string;
  limitations: string;
  followUpDecisionPoints: string;
  isDraft: boolean;
  createdAt: string;
}

export interface DecisionReport {
  id: string;
  title: string;
  farmId: string;
  generatedDate: string;
  authorRole: string;
  executiveSummary: string;
  farmProfileData: Partial<Farm>;
  soilAssessmentData?: Partial<SoilAssessment>;
  selectedCropSuitability?: CropSuitabilityResult[];
  financialScenarioData?: Partial<FinancialScenario>;
  selectedMicrobialCandidates?: MicrobialCandidate[];
  mismatchAnalysisFlags?: StressMismatchFlag[];
  consortiumHypothesis?: ProposedConsortium;
  validationPlanSummary?: Partial<ValidationPlan>;
  prioritizedActionList: {
    action: string;
    reason: string;
    importance: 'Critical' | 'High' | 'Moderate' | 'Advisory';
    status: 'Pending' | 'Completed' | 'Dismissed';
  }[];
  scientificReferences: string[];
  assumptionsAndLimitations: string[];
  createdAt: string;
}

export interface ResearchReference {
  id: string;
  citationShort: string; // "Khan et al. (2020)"
  title: string;
  authors: string;
  journal: string;
  year: number;
  doi: string;
  url: string;
  targetCrop: string;
  targetStress: string;
  candidateStrains: string[];
  keyFindings: string;
  studyLimitations: string;
  relevantPagesTablesFigures: string;
  isPeerReviewed: boolean;
  isCoreReference: boolean;
}

export interface NotificationItem {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'warning' | 'info' | 'action_needed' | 'success';
  routeLink: string;
  isRead: boolean;
  createdAt: string;
}
