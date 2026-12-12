// StressMatch Bio 2.0 - Scientific Calculations & Logic Engines
// Team VITALSYNC (Team ID: 10)

import {
  SoilAssessment,
  CropRecord,
  CropSuitabilityResult,
  FinancialScenario,
  CostItem,
  MicrobialCandidate,
  StressMismatchFlag,
  CandidateScoreBreakdown,
  Farm,
} from '../types';

// Area Conversions
export function convertArea(value: number, from: 'acre' | 'hectare' | 'sq_meter', to: 'acre' | 'hectare' | 'sq_meter'): number {
  if (from === to) return value;
  // Standardize to acres first
  let acres = value;
  if (from === 'hectare') acres = value * 2.47105;
  if (from === 'sq_meter') acres = value / 4046.86;

  if (to === 'acre') return acres;
  if (to === 'hectare') return acres / 2.47105;
  if (to === 'sq_meter') return acres * 4046.86;
  return acres;
}

// Soil Assessment Evaluation
export function evaluateSoilAssessment(
  assessment: Partial<SoilAssessment>,
  farm?: Farm
): {
  salinityClass: 'Non-saline' | 'Slightly saline' | 'Moderately saline' | 'Strongly saline' | 'Undetermined';
  phClass: 'Acidic' | 'Neutral' | 'Moderately alkaline' | 'Strongly alkaline / sodic risk' | 'Undetermined';
  identifiedConstraints: string[];
  missingCriticalTests: string[];
} {
  const constraints: string[] = [];
  const missing: string[] = [];

  // Salinity Evaluation
  let salinityClass: 'Non-saline' | 'Slightly saline' | 'Moderately saline' | 'Strongly saline' | 'Undetermined' = 'Undetermined';
  if (assessment.soilEC !== undefined && assessment.soilEC !== null) {
    const ec = assessment.soilEC;
    const method = assessment.ecMethod || 'Unknown';

    let estimatedECe = ec;
    if (method.includes('1:2.5')) {
      estimatedECe = ec * 1.8; // Approximate multiplier for medium-heavy soils
      constraints.push(`Soil EC measured by 1:2.5 suspension (${ec} dS/m). Equivalent saturated paste ECe estimated at ~${estimatedECe.toFixed(1)} dS/m.`);
    } else if (method.includes('1:5')) {
      estimatedECe = ec * 3.0;
      constraints.push(`Soil EC measured by 1:5 suspension (${ec} dS/m). Equivalent saturated paste ECe estimated at ~${estimatedECe.toFixed(1)} dS/m.`);
    }

    if (estimatedECe < 2.0) {
      salinityClass = 'Non-saline';
    } else if (estimatedECe < 4.0) {
      salinityClass = 'Slightly saline';
      constraints.push(`Mild salinity detected (${estimatedECe.toFixed(1)} dS/m ECe equiv). Sensitive legumes and vegetables may experience 10-25% yield decline.`);
    } else if (estimatedECe < 8.0) {
      salinityClass = 'Moderately saline';
      constraints.push(`Moderate salinity detected (${estimatedECe.toFixed(1)} dS/m ECe equiv). Conventional rice cultivars may show 20-50% yield reduction without salt-tolerant genetics or microbial priming.`);
    } else {
      salinityClass = 'Strongly saline';
      constraints.push(`Severe salinity detected (${estimatedECe.toFixed(1)} dS/m ECe equiv). Only specialized halophytes or extreme salt-tolerant cultivars can survive without extensive drainage leaching.`);
    }
  } else {
    missing.push('Soil Electrical Conductivity (EC) not tested. Salinity level is undetermined.');
  }

  // pH Evaluation
  let phClass: 'Acidic' | 'Neutral' | 'Moderately alkaline' | 'Strongly alkaline / sodic risk' | 'Undetermined' = 'Undetermined';
  if (assessment.soilPH !== undefined && assessment.soilPH !== null) {
    const ph = assessment.soilPH;
    if (ph < 6.0) {
      phClass = 'Acidic';
      constraints.push(`Acidic soil (pH ${ph}). Risk of aluminum/manganese toxicity and reduced phosphorus availability.`);
    } else if (ph <= 7.5) {
      phClass = 'Neutral';
    } else if (ph <= 8.5) {
      phClass = 'Moderately alkaline';
      constraints.push(`Moderately alkaline soil (pH ${ph}). Micronutrient availability (Zinc, Iron) and soluble phosphorus are restricted.`);
    } else {
      phClass = 'Strongly alkaline / sodic risk';
      constraints.push(`High soil pH (${ph}) indicates severe sodicity / alkali hazard. Soil structure dispersion and poor hydraulic conductivity expected.`);
    }
  } else {
    missing.push('Soil pH not tested. Soil reaction and nutrient availability undetermined.');
  }

  // Texture and Organic Carbon
  if (!assessment.soilTexture || assessment.soilTexture === 'Unknown') {
    missing.push('Soil texture classification missing. Water retention and aeration capacity cannot be verified.');
  }

  if (assessment.organicCarbonPct !== undefined && assessment.organicCarbonPct !== null) {
    if (assessment.organicCarbonPct < 0.5) {
      constraints.push(`Low organic carbon (${assessment.organicCarbonPct}%). Native microbial population and cation exchange capacity are severely compromised.`);
    }
  } else {
    missing.push('Soil Organic Carbon (% OC) not tested. Biological activity baseline is unknown.');
  }

  // Water Quality
  if (assessment.waterEC !== undefined && assessment.waterEC !== null) {
    if (assessment.waterEC > 2.0) {
      constraints.push(`Irrigation water EC (${assessment.waterEC} dS/m) is high. Continuous irrigation will deposit additional salts into the root zone unless adequate drainage leaching occurs.`);
    }
  } else {
    missing.push('Irrigation water EC not measured. Salinity accumulation through irrigation cannot be assessed.');
  }

  // Critical standard checks
  if (assessment.ecMethod !== 'Saturated paste extract (ECe)') {
    missing.push('Standard Saturated Paste Extract (ECe) measurement recommended for definitive salinity diagnosis.');
  }

  return {
    salinityClass,
    phClass,
    identifiedConstraints: constraints,
    missingCriticalTests: missing,
  };
}

// Crop Suitability Engine
export function evaluateCropSuitability(
  crop: CropRecord,
  soil: SoilAssessment | undefined,
  farm: Farm | undefined,
  userPriorities: {
    lowWaterPreference?: boolean;
    shortDurationPreference?: boolean;
    highReturnPreference?: boolean;
  } = {}
): CropSuitabilityResult {
  const positiveFactors: string[] = [];
  const constraintsAndRisks: string[] = [];
  const missingInformation: string[] = [];

  let score = 75; // baseline starting score

  if (!soil || !farm) {
    return {
      crop,
      suitabilityCategory: 'Insufficient Data',
      suitabilityScore: 0,
      positiveFactors: [],
      constraintsAndRisks: ['No active farm or completed soil assessment selected.'],
      missingInformation: ['Farm details and SoilSense assessment required to calculate crop suitability.'],
      sourceBasis: crop.verifiedSource,
      reasoning: 'Insufficient farm and soil information for a reliable comparison. Enter soil EC and water data first.',
    };
  }

  // 1. Salinity check
  if (soil.soilEC !== undefined) {
    let effectiveECe = soil.soilEC;
    if (soil.ecMethod && soil.ecMethod.includes('1:2.5')) effectiveECe = soil.soilEC * 1.8;
    if (soil.ecMethod && soil.ecMethod.includes('1:5')) effectiveECe = soil.soilEC * 3.0;

    if (effectiveECe <= crop.salinityThresholdECe) {
      score += 15;
      positiveFactors.push(`Soil salinity (~${effectiveECe.toFixed(1)} dS/m) is within tolerance threshold (${crop.salinityThresholdECe} dS/m). No salinity-induced yield loss expected.`);
    } else {
      const excessEC = effectiveECe - crop.salinityThresholdECe;
      const estimatedLoss = Math.min(100, excessEC * crop.salinityYieldLossPerDsm);
      score -= Math.round(estimatedLoss * 0.6);
      constraintsAndRisks.push(`Soil salinity (~${effectiveECe.toFixed(1)} dS/m) exceeds threshold (${crop.salinityThresholdECe} dS/m). Estimated potential yield loss of ~${estimatedLoss.toFixed(0)}% based on Maas-Hoffman / FAO guidelines.`);
    }
  } else {
    missingInformation.push('Soil EC measurement missing. Salinity risk cannot be precisely determined.');
  }

  // 2. Water and Irrigation check
  if (farm.waterAvailability === 'Abundant' || farm.irrigationType === 'Canal') {
    if (crop.waterRequirementMm > 900) {
      score += 10;
      positiveFactors.push(`Water availability (${farm.waterAvailability}, ${farm.irrigationType}) matches high water demand (${crop.waterRequirementMm} mm).`);
    }
  } else if (farm.waterAvailability === 'Scarce' || farm.irrigationType === 'Rainfed') {
    if (crop.droughtTolerance === 'Low') {
      score -= 25;
      constraintsAndRisks.push(`Crop has low drought tolerance and requires ${crop.waterRequirementMm} mm of water, but farm reports ${farm.waterAvailability} water availability.`);
    } else {
      score += 15;
      positiveFactors.push(`Crop demonstrates ${crop.droughtTolerance} drought resilience, well suited to ${farm.waterAvailability} water conditions.`);
    }
  }

  // 3. Soil Texture check
  if (soil.soilTexture) {
    if (crop.id === 'crop-rice' && (soil.soilTexture === 'Clay' || soil.soilTexture === 'Clay Loam')) {
      score += 10;
      positiveFactors.push(`Soil texture (${soil.soilTexture}) has excellent water holding and puddling capability suitable for flooded paddy.`);
    } else if (crop.id === 'crop-finger-millet' && (soil.soilTexture === 'Clay' || soil.drainageCondition === 'Waterlogged')) {
      score -= 15;
      constraintsAndRisks.push(`Finger millet requires well-drained lighter soils; heavy clay or waterlogged soils impede root respiration.`);
    }
  }

  // 4. User priorities
  if (userPriorities.lowWaterPreference && crop.waterRequirementMm < 600) {
    score += 5;
    positiveFactors.push('Aligns with user preference for low water requirement crops.');
  }
  if (userPriorities.shortDurationPreference && crop.typicalDurationDays < 90) {
    score += 5;
    positiveFactors.push(`Short crop duration (${crop.typicalDurationDays} days) reduces exposure to late-season environmental stresses.`);
  }

  // Clamp score
  score = Math.max(10, Math.min(100, score));

  let suitabilityCategory: 'Highly Suitable' | 'Moderately Suitable' | 'Marginal / High Risk' | 'Not Recommended' | 'Insufficient Data';
  if (score >= 80) suitabilityCategory = 'Highly Suitable';
  else if (score >= 60) suitabilityCategory = 'Moderately Suitable';
  else if (score >= 40) suitabilityCategory = 'Marginal / High Risk';
  else suitabilityCategory = 'Not Recommended';

  const reasoning = `${crop.commonName} scored ${score}/100. Evaluation considers current salinity (~${soil.soilEC || 'unmeasured'} dS/m), irrigation access (${farm.irrigationType}), and crop thresholds.`;

  return {
    crop,
    suitabilityCategory,
    suitabilityScore: score,
    positiveFactors,
    constraintsAndRisks,
    missingInformation,
    sourceBasis: crop.verifiedSource,
    reasoning,
  };
}

// Financial Calculator
export function calculateFinancialScenario(
  cultivatedArea: number,
  areaUnit: 'acre' | 'hectare' | 'sq_meter',
  expectedYieldPerUnit: number,
  sellingPricePerUnit: number,
  costItems: CostItem[],
  currency = 'INR'
): {
  totalHarvest: number;
  totalRevenue: number;
  totalCultivationCost: number;
  estimatedNetReturn: number;
  netReturnPerAreaUnit: number;
  breakEvenSellingPrice: number;
  breakEvenYield: number;
  scenarios: {
    conservative: { yield: number; price: number; cost: number; netReturn: number };
    baseline: { yield: number; price: number; cost: number; netReturn: number };
    optimistic: { yield: number; price: number; cost: number; netReturn: number };
  };
} {
  const totalHarvest = Math.max(0, cultivatedArea * expectedYieldPerUnit);
  const totalRevenue = Math.max(0, totalHarvest * sellingPricePerUnit);

  let totalCost = 0;
  costItems.forEach((item) => {
    if (item.isPerAcre) {
      totalCost += item.amount * cultivatedArea;
    } else {
      totalCost += item.amount;
    }
  });

  const estimatedNetReturn = totalRevenue - totalCost;
  const netReturnPerAreaUnit = cultivatedArea > 0 ? estimatedNetReturn / cultivatedArea : 0;
  
  // Guard against division by zero
  const breakEvenSellingPrice = totalHarvest > 0 ? totalCost / totalHarvest : 0;
  const breakEvenYield = sellingPricePerUnit > 0 ? (totalCost / sellingPricePerUnit) / (cultivatedArea > 0 ? cultivatedArea : 1) : 0;

  // Scenario Variations
  // Conservative: -20% yield, -10% price, +10% cost
  const consYield = expectedYieldPerUnit * 0.8;
  const consPrice = sellingPricePerUnit * 0.9;
  const consCost = totalCost * 1.1;
  const consRevenue = (consYield * cultivatedArea) * consPrice;
  const consNet = consRevenue - consCost;

  // Baseline
  const baseNet = estimatedNetReturn;

  // Optimistic: +15% yield, +10% price, -5% cost
  const optYield = expectedYieldPerUnit * 1.15;
  const optPrice = sellingPricePerUnit * 1.1;
  const optCost = totalCost * 0.95;
  const optRevenue = (optYield * cultivatedArea) * optPrice;
  const optNet = optRevenue - optCost;

  return {
    totalHarvest,
    totalRevenue,
    totalCultivationCost: totalCost,
    estimatedNetReturn,
    netReturnPerAreaUnit,
    breakEvenSellingPrice,
    breakEvenYield,
    scenarios: {
      conservative: { yield: consYield, price: consPrice, cost: consCost, netReturn: consNet },
      baseline: { yield: expectedYieldPerUnit, price: sellingPricePerUnit, cost: totalCost, netReturn: baseNet },
      optimistic: { yield: optYield, price: optPrice, cost: optCost, netReturn: optNet },
    },
  };
}

// Stress-Mismatch Detector
export function detectStressMismatches(
  candidate: MicrobialCandidate,
  targetCropName = 'Rice',
  targetStress = 'Salinity',
  targetStressIntensityDsm = 4.0,
  targetEnvironment = 'Greenhouse / Field'
): StressMismatchFlag[] {
  const flags: StressMismatchFlag[] = [];

  // 1. Crop Mismatch
  const candidateCrop = candidate.cropStudied.toLowerCase();
  const targetCrop = targetCropName.toLowerCase();
  if (!candidateCrop.includes(targetCrop)) {
    flags.push({
      category: 'Crop Mismatch',
      severity: 'Warning',
      description: `Study investigated '${candidate.cropStudied}' (${candidate.scientificCropName}), not target crop '${targetCropName}'.`,
      recommendation: `Root exudates and endophytic colonization mechanisms differ between plant families. Treat evidence as indirect until validated on ${targetCropName}.`,
    });
  }

  // 2. Stress Type Mismatch
  const candidateStress = candidate.stressTypeStudied.toLowerCase();
  const targetStressLower = targetStress.toLowerCase();
  if (!candidateStress.includes(targetStressLower)) {
    flags.push({
      category: 'Stress Type Mismatch',
      severity: 'Critical',
      description: `Candidate was tested against '${candidate.stressTypeStudied}', whereas target farm stress is '${targetStress}'.`,
      recommendation: `Microbial physiological response to drought or nutrient deficiency does not guarantee ion homeostasis under salinity. Separate testing required.`,
    });
  }

  // 3. Stress Intensity Mismatch
  if (candidate.stressIntensityReported) {
    if (candidate.stressIntensityReported.includes('150 mM') && targetStressIntensityDsm < 5.0) {
      flags.push({
        category: 'Stress Intensity Mismatch',
        severity: 'Informational',
        description: `Study tested high laboratory concentration (150 mM NaCl ≈ 15 dS/m), whereas target farm presents mild-moderate field salinity (~${targetStressIntensityDsm} dS/m).`,
        recommendation: `Candidate has proven resilience under extreme salt shock; strain efficacy under lower chronic field salinity should be confirmed.`,
      });
    } else if (candidate.stressIntensityReported.includes('80 mM') && targetStressIntensityDsm > 10.0) {
      flags.push({
        category: 'Stress Intensity Mismatch',
        severity: 'Warning',
        description: `Candidate was documented only up to 80 mM NaCl, while target soil exhibits extreme salinity (> 10 dS/m).`,
        recommendation: `Candidate may fail to colonize or express ACC deaminase activity at target field salinity levels.`,
      });
    }
  }

  // 4. Environment Mismatch
  if (candidate.experimentalEnvironment.includes('Laboratory') || candidate.experimentalEnvironment.includes('Petri')) {
    flags.push({
      category: 'Environment Mismatch',
      severity: 'Critical',
      description: `Evidence derived solely from laboratory in vitro or sterile seedling tube assays.`,
      recommendation: `In vitro bacterial traits (e.g. auxin or EPS production) frequently fail to replicate in natural soil with microbial competition and physical matrix effects.`,
    });
  }

  // 5. Growth Stage Mismatch
  if (candidate.growthStageStudied === 'Germination & Seedling') {
    flags.push({
      category: 'Growth Stage Mismatch',
      severity: 'Informational',
      description: `Candidate evaluated only during early seedling stage (0-28 days); reproductive stage protection (panicle emergence / grain filling) is unverified.`,
      recommendation: `Plan whole-cycle or reproductive stage validation if grain yield protection is the primary goal.`,
    });
  }

  // 6. Biosafety Flag
  if (candidate.biosafetyInformation.includes('Pathogenicity Screening') || candidate.biosafetyInformation.includes('Incomplete')) {
    flags.push({
      category: 'Biosafety Flag',
      severity: 'Critical',
      description: `Biosafety documentation is incomplete or requires strain-level pathogenicity screening.`,
      recommendation: `Must complete institutional biosafety clearance (BSL-1 compliance) and plant pathogenicity assays before greenhouse or field propagation.`,
    });
  }

  // 7. Compatibility Gap
  if (candidate.compatibilityEvidenceNote.toLowerCase().includes('untested') || candidate.compatibilityEvidenceNote.toLowerCase().includes('required')) {
    flags.push({
      category: 'Compatibility Gap',
      severity: 'Warning',
      description: `Compatibility with other potential co-inoculants has not been experimentally determined.`,
      recommendation: `Perform in vitro cross-streak dual culture assays before formulating into a consortium.`,
    });
  }

  return flags;
}

// Prototype Evidence-Priority Score: S = 0.30T + 0.25G + 0.20C + 0.15R + 0.10F
export function calculateCandidateScore(
  candidate: MicrobialCandidate,
  targetCrop = 'Rice',
  targetStress = 'Salinity'
): CandidateScoreBreakdown {
  // T: Target stress evidence (0-100)
  let T = 40;
  if (candidate.stressTypeStudied.toLowerCase().includes(targetStress.toLowerCase())) T += 35;
  if (candidate.traits.accDeaminase === 'Documented Positive') T += 15;
  if (candidate.traits.osmoprotectantProlineAccumulation === 'Documented Positive') T += 10;
  T = Math.min(100, T);

  // G: Plant growth evidence (0-100)
  let G = 30;
  if (candidate.cropStudied.toLowerCase().includes(targetCrop.toLowerCase())) G += 40;
  if (candidate.traits.phytohormoneProductionIAA === 'Documented Positive') G += 15;
  if (candidate.traits.phosphateSolubilization === 'Documented Positive') G += 15;
  G = Math.min(100, G);

  // C: Compatibility evidence (0-100)
  let C = 30;
  if (candidate.compatibilityEvidenceNote.toLowerCase().includes('compatible')) C += 50;
  else if (candidate.compatibilityEvidenceNote.toLowerCase().includes('antagonistic')) C = 10;
  else C = 35; // untested
  C = Math.min(100, C);

  // R: Repeatability across relevant experiments (0-100)
  let R = 30;
  if (candidate.experimentalDesign.includes('CRD') || candidate.experimentalDesign.includes('Randomized')) R += 25;
  if (candidate.replicationDetails.includes('5') || candidate.replicationDetails.includes('repeated')) R += 25;
  if (candidate.dataConfidenceRating.includes('High')) R += 20;
  R = Math.min(100, R);

  // F: Feasibility of further validation (0-100)
  let F = 50;
  if (candidate.biosafetyInformation.includes('BSL-1')) F += 35;
  else F -= 20;
  if (candidate.microbialGroup === 'Endophytic Bacteria' || candidate.microbialGroup === 'Rhizobacteria (PGPR)') F += 15;
  F = Math.max(10, Math.min(100, F));

  // Weighted Score
  const overallScore = Math.round(0.30 * T + 0.25 * G + 0.20 * C + 0.15 * R + 0.10 * F);

  // Evidence Completeness
  let documentedTraitsCount = 0;
  const traitValues = Object.values(candidate.traits);
  traitValues.forEach((val) => {
    if (val !== 'Unknown') documentedTraitsCount++;
  });
  const traitCompleteness = (documentedTraitsCount / traitValues.length) * 50;
  const metaCompleteness = (candidate.exactStrainId ? 15 : 0) + (candidate.doiOrUrl ? 15 : 0) + (candidate.replicationDetails ? 10 : 0) + (candidate.exactPageOrTableRef ? 10 : 0);
  const evidenceCompletenessPct = Math.round(traitCompleteness + metaCompleteness);

  const biosafetyClearance = candidate.biosafetyInformation.includes('BSL-1');

  return {
    targetStressScore: T,
    plantGrowthScore: G,
    compatibilityScore: C,
    repeatabilityScore: R,
    feasibilityScore: F,
    overallScore,
    evidenceCompletenessPct,
    biosafetyClearance,
  };
}

// Decision Readiness Indicator
export function calculateDecisionReadiness(
  farm?: Farm,
  soil?: SoilAssessment,
  cropsCompared = false,
  financialSaved = false,
  microbesScreened = false
): {
  status: 'Incomplete' | 'Ready for preliminary comparison' | 'Ready for a more detailed review';
  score: number; // 0-100
  criteriaMet: { label: string; passed: boolean }[];
  missingItems: string[];
} {
  const criteria = [
    { label: 'Registered Farm Profile', passed: !!farm && !!farm.id },
    { label: 'Completed Soil pH and EC Tests', passed: !!soil && soil.soilPH !== undefined && soil.soilEC !== undefined },
    { label: 'Standard EC Method Specified (e.g. Saturated Paste ECe or 1:2.5)', passed: !!soil && soil.ecMethod !== 'Unknown' },
    { label: 'Crop Suitability Evaluated', passed: cropsCompared },
    { label: 'Farm Budget / Cultivation Economics Configured', passed: financialSaved },
    { label: 'Microbial Candidates Screened for Target Stress', passed: microbesScreened },
  ];

  const passedCount = criteria.filter((c) => c.passed).length;
  const score = Math.round((passedCount / criteria.length) * 100);

  const missingItems: string[] = [];
  criteria.forEach((c) => {
    if (!c.passed) missingItems.push(c.label);
  });

  let status: 'Incomplete' | 'Ready for preliminary comparison' | 'Ready for a more detailed review' = 'Incomplete';
  if (score >= 80) status = 'Ready for a more detailed review';
  else if (score >= 50) status = 'Ready for preliminary comparison';
  else status = 'Incomplete';

  return {
    status,
    score,
    criteriaMet: criteria,
    missingItems,
  };
}
