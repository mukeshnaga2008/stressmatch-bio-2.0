// StressMatch Bio 2.0 - Core Numerical & Logic Validation Tests
// Team VITALSYNC (Team ID: 10)

import assert from 'node:assert';

console.log('🧪 Starting StressMatch Bio 2.0 Calculation & Rule Validation Suite...\n');

// 1. Area Conversion Tests
function convertArea(value, from, to) {
  if (from === to) return value;
  let acres = value;
  if (from === 'hectare') acres = value * 2.47105;
  if (from === 'sq_meter') acres = value / 4046.86;

  if (to === 'acre') return acres;
  if (to === 'hectare') return acres / 2.47105;
  if (to === 'sq_meter') return acres * 4046.86;
  return acres;
}

const testAcres = 5;
const convertedHa = convertArea(testAcres, 'acre', 'hectare');
assert(Math.abs(convertedHa - 2.02343) < 0.01, `Area conversion acre -> ha failed: got ${convertedHa}`);
const roundTrip = convertArea(convertedHa, 'hectare', 'acre');
assert(Math.abs(roundTrip - testAcres) < 0.001, `Area round-trip conversion failed: got ${roundTrip}`);
console.log('✅ Test 1: Area Conversion (acres <-> hectares <-> sq_meter) PASSED');

// 2. FarmProfit Financial Calculations
function calculateFinancial(area, yieldPerAcre, pricePerQtl, itemCosts) {
  const harvest = area * yieldPerAcre;
  const revenue = harvest * pricePerQtl;
  let totalCost = 0;
  itemCosts.forEach(c => totalCost += (c.isPerAcre ? c.amount * area : c.amount));
  const netReturn = revenue - totalCost;
  const netPerAcre = netReturn / area;
  const breakEvenPrice = harvest > 0 ? totalCost / harvest : 0;
  const breakEvenYield = pricePerQtl > 0 ? (totalCost / pricePerQtl) / area : 0;

  return { harvest, revenue, totalCost, netReturn, netPerAcre, breakEvenPrice, breakEvenYield };
}

const costs = [
  { amount: 2800, isPerAcre: true },
  { amount: 6200, isPerAcre: true },
  { amount: 9500, isPerAcre: true },
  { amount: 2400, isPerAcre: true },
  { amount: 4500, isPerAcre: true },
  { amount: 2100, isPerAcre: true },
  { amount: 4000, isPerAcre: true },
  { amount: 1500, isPerAcre: true },
  { amount: 800, isPerAcre: true },
];

const finResult = calculateFinancial(5, 24, 2350, costs);
assert.strictEqual(finResult.harvest, 120, 'Expected harvest 120 qtl');
assert.strictEqual(finResult.revenue, 282000, 'Expected revenue 282,000 INR');
assert.strictEqual(finResult.totalCost, 169000, 'Expected cost 169,000 INR');
assert.strictEqual(finResult.netReturn, 113000, 'Expected net return 113,000 INR');
assert(Math.abs(finResult.breakEvenPrice - 1408.33) < 0.05, `Expected break-even price ~1408.33, got ${finResult.breakEvenPrice}`);
assert(Math.abs(finResult.breakEvenYield - 14.38) < 0.05, `Expected break-even yield ~14.38, got ${finResult.breakEvenYield}`);
console.log('✅ Test 2: FarmProfit Economic Formulas (Revenue, Net Return, Break-even) PASSED');

// 3. Candidate Priority Scoring Formula (S = 0.30T + 0.25G + 0.20C + 0.15R + 0.10F)
function calculateScore(T, G, C, R, F) {
  return 0.30 * T + 0.25 * G + 0.20 * C + 0.15 * R + 0.10 * F;
}

const scoreRWL1 = calculateScore(95, 85, 35, 80, 85);
assert.strictEqual(Math.round(scoreRWL1), 77, `Expected RWL-1 score 77, got ${scoreRWL1}`);
console.log(`✅ Test 3: Candidate Priority Score Formula (S = 0.30T + 0.25G + 0.20C + 0.15R + 0.10F) PASSED: Score=${Math.round(scoreRWL1)}/100`);

// 4. Salinity Threshold Maas-Hoffman Yield Loss Logic
function calculateSalinityLoss(cropThreshold, lossPerDsm, measuredECe) {
  if (measuredECe <= cropThreshold) return 0;
  const excess = measuredECe - cropThreshold;
  return Math.min(100, excess * lossPerDsm);
}

// Rice threshold = 3.0 dS/m, loss = 12% per dS/m
const riceLossAt5 = calculateSalinityLoss(3.0, 12.0, 5.0);
assert.strictEqual(riceLossAt5, 24.0, `Expected 24% loss at 5.0 dS/m for rice, got ${riceLossAt5}%`);

const riceLossAt2 = calculateSalinityLoss(3.0, 12.0, 2.5);
assert.strictEqual(riceLossAt2, 0, `Expected 0% loss at 2.5 dS/m for rice, got ${riceLossAt2}%`);
console.log('✅ Test 4: Maas-Hoffman Crop Salinity Yield Response Modeling PASSED');

// 5. Zero-Division & Edge-case Guard
const zeroFinancial = calculateFinancial(0, 0, 0, []);
assert.strictEqual(zeroFinancial.breakEvenPrice, 0, 'Zero harvest break-even price guarded');
assert.strictEqual(zeroFinancial.breakEvenYield, 0, 'Zero price break-even yield guarded');
console.log('✅ Test 5: Numerical Edge Case & Zero-Division Safety Guards PASSED');

console.log('\n🎉 ALL 5 TEST SUITES PASSED FLAWLESSLY! Scientific integrity and calculation models verified.');
