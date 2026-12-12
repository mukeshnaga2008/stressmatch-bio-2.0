import React, { useState } from 'react';
import {
  FileSpreadsheet,
  Printer,
  Download,
  CheckCircle2,
  AlertTriangle,
  Info,
  Calendar,
  Layers,
  Sprout,
  Dna,
  Coins,
  FlaskConical,
  Wheat,
  BookOpen,
  ChevronRight,
  ShieldAlert,
  ArrowRight
} from 'lucide-react';
import { store } from '../../services/store';
import { DecisionReport } from '../../types';
import { evaluateCropSuitability, detectStressMismatches } from '../../services/calculations';

interface DecisionReportsPageProps {
  navigate: (path: string) => void;
}

export const DecisionReportsPage: React.FC<DecisionReportsPageProps> = ({ navigate }) => {
  const activeFarm = store.getActiveFarm();
  const soilAssmt = activeFarm ? store.getSoilAssessmentForFarm(activeFarm.id) : undefined;
  const finScenario = activeFarm ? store.getFinancialScenarioForFarm(activeFarm.id) : undefined;
  const consortium = store.consortia[0];
  const validationPlan = store.validationPlans[0];

  const [activeTab, setActiveTab] = useState<'view_current' | 'history'>('view_current');
  const [reportTitle, setReportTitle] = useState(
    `StressMatch Bio 2.0 Unified Decision Dossier - ${activeFarm?.name || 'Farm Plot'}`
  );

  // Evaluate crop suitability for report
  const cropSuitabilityResults = store.crops.map((c) =>
    evaluateCropSuitability(c, soilAssmt, activeFarm)
  );

  // Dynamic Prioritized Action Items
  const actionItems: {
    action: string;
    reason: string;
    importance: 'Critical' | 'High' | 'Moderate' | 'Advisory';
    status: 'Pending' | 'Completed';
  }[] = [];

  if (!soilAssmt || soilAssmt.ecMethod !== 'Saturated paste extract (ECe)') {
    actionItems.push({
      action: 'Obtain Laboratory Saturated Paste ECe Measurement',
      reason: 'Current soil EC was estimated via suspension dilution. True salinity threshold matching requires standard ECe.',
      importance: 'Critical',
      status: 'Pending',
    });
  }

  if (consortium && consortium.knownCompatibilityFindings.toLowerCase().includes('untested')) {
    actionItems.push({
      action: 'Execute In Vitro Dual-Culture Cross-Streak Antagonism Assay',
      reason: 'Proposed consortium members have untested compatibility. Biological antagonism must be ruled out before nursery trials.',
      importance: 'Critical',
      status: 'Pending',
    });
  }

  if (!finScenario) {
    actionItems.push({
      action: 'Model Acreage Cultivation Economics & Break-Even Prices',
      reason: 'Financial return and cost-of-cultivation budget are missing for this parcel.',
      importance: 'High',
      status: 'Pending',
    });
  } else {
    actionItems.push({
      action: 'Review Conservative Financial Scenario Assumptions',
      reason: `Verify if break-even yield of ${finScenario.breakEvenYield.toFixed(1)} qtl/acre is achievable under stressed soil conditions.`,
      importance: 'Moderate',
      status: 'Completed',
    });
  }

  actionItems.push({
    action: 'Submit Validation Plan for Institutional Agronomic Review',
    reason: 'Controlled seedling hydro-box protocol is configured and ready for research panel clearance.',
    importance: 'High',
    status: 'Pending',
  });

  const handlePrint = () => {
    window.print();
  };

  const handleExportCsv = () => {
    const csvRows = [
      ['SECTION', 'PARAMETER', 'VALUE / FINDING'],
      ['Farm Profile', 'Farm Name', activeFarm?.name || 'N/A'],
      ['Farm Profile', 'Acreage', `${activeFarm?.totalArea || 0} ${activeFarm?.areaUnit || 'acre'}`],
      ['Soil Diagnostics', 'Soil EC', `${soilAssmt?.soilEC || 'Untested'} ${soilAssmt?.ecUnit || 'dS/m'}`],
      ['Soil Diagnostics', 'EC Method', soilAssmt?.ecMethod || 'Untested'],
      ['Soil Diagnostics', 'Soil pH', soilAssmt?.soilPH || 'Untested'],
      ['Economics', 'Expected Revenue', finScenario ? `${finScenario.currency} ${finScenario.totalRevenue}` : 'Not modeled'],
      ['Economics', 'Total Cultivation Cost', finScenario ? `${finScenario.currency} ${finScenario.totalCultivationCost}` : 'Not modeled'],
      ['Economics', 'Estimated Net Return', finScenario ? `${finScenario.currency} ${finScenario.estimatedNetReturn}` : 'Not modeled'],
      ['Consortium Hypothesis', 'Proposed Combination', consortium?.name || 'None formulated'],
      ['Validation Protocol', 'Target Variety & Setting', validationPlan ? `${validationPlan.targetVariety} in ${validationPlan.experimentalSetting}` : 'None configured'],
    ];

    const csvContent = 'data:text/csv;charset=utf-8,' + csvRows.map((e) => e.map(item => `"${item}"`).join(',')).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `stressmatch_decision_dossier.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSaveToHistory = () => {
    if (!activeFarm) return;
    store.saveDecisionReport({
      title: reportTitle,
      farmId: activeFarm.id,
      generatedDate: new Date().toISOString().split('T')[0],
      authorRole: store.currentUser?.role || 'Agronomist',
      executiveSummary: `Unified decision dossier evaluating soil salinity (~${soilAssmt?.soilEC || 'unmeasured'} dS/m), crop suitability for Rice (Oryza sativa), cultivation economics, microbial evidence screening, and controlled experimental validation.`,
      farmProfileData: activeFarm,
      soilAssessmentData: soilAssmt,
      selectedCropSuitability: cropSuitabilityResults,
      financialScenarioData: finScenario,
      selectedMicrobialCandidates: store.microbialCandidates,
      consortiumHypothesis: consortium,
      validationPlanSummary: validationPlan,
      prioritizedActionList: actionItems.map((a) => ({
        ...a,
        status: a.status as any,
      })),
      scientificReferences: store.references.map((r) => r.citationShort),
      assumptionsAndLimitations: [
        'Soil EC estimated via suspension dilution; saturated paste extract confirmation strongly recommended.',
        'Proposed consortium combination is an unvalidated biological hypothesis; cross-streak testing mandatory.',
        'Financial returns are estimates subject to regional weather and mandi price volatility.',
      ],
    });
    alert('Report saved to decision history!');
  };

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-gray-900">Unified Decision Engine & Reports</h2>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
              Integrated Dossier
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Connects soil data, crop thresholds, farm economics, and microbial validation into a single actionable dossier.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCsv}
            className="px-3.5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold rounded-xl text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={handlePrint}
            className="px-3.5 py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print Dossier</span>
          </button>
          <button
            onClick={handleSaveToHistory}
            className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <span>Save to History</span>
          </button>
        </div>
      </div>

      {/* Main Dossier Document Container */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-10 space-y-8 max-w-5xl mx-auto print:shadow-none print:border-none print:p-0">
        {/* Document Header */}
        <div className="border-b border-gray-200 pb-6 space-y-2">
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>StressMatch Bio 2.0 • Team VITALSYNC (Team ID 10)</span>
            <span>Date Generated: {new Date().toLocaleDateString()}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
            {reportTitle}
          </h1>

          <p className="text-xs text-emerald-800 font-medium">
            Subject: Integrated Soil-to-Profit Intelligence & Microbial Validation Protocol
          </p>
        </div>

        {/* Executive Summary */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
          <h3 className="font-bold text-gray-900 uppercase tracking-wider text-[11px]">
            Executive Agronomic Summary
          </h3>
          <p className="text-gray-700 leading-relaxed">
            This unified report synthesizes land characteristics for <strong>{activeFarm?.name || 'Active Farm'}</strong> ({activeFarm?.totalArea || 5.0} {activeFarm?.areaUnit || 'acres'}). Soil assessment indicates <strong>{soilAssmt?.salinityClass || 'moderate salinity'}</strong> (EC: {soilAssmt?.soilEC || 3.8} dS/m, pH: {soilAssmt?.soilPH || 7.9}). Crop matching highlights Rice (<em>Oryza sativa</em>) as viable with salt-tolerant cultivars, with financial break-even established at {finScenario?.breakEvenSellingPrice.toFixed(0) || 1408} {finScenario?.currency || 'INR'}/quintal. To alleviate seedling osmotic stress, microbial screening prioritizes endophytic strain <em>B. amyloliquefaciens RWL-1</em> paired with <em>P. putida GAP-P45</em>, supported by a 28-day controlled validation experiment plan.
          </p>
        </div>

        {/* Section 1 & 2: Farm Profile & Land Acreage */}
        <div className="space-y-3">
          <h3 className="font-bold text-gray-900 text-sm border-b border-gray-100 pb-1.5 flex items-center gap-2">
            <span>1. Farm Parcel Profile & Land Holdings</span>
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs">
            <div>
              <span className="text-gray-500 block">Location</span>
              <strong className="text-gray-900">{activeFarm?.district}, {activeFarm?.state}</strong>
            </div>
            <div>
              <span className="text-gray-500 block">Cultivated Area</span>
              <strong className="text-gray-900">{activeFarm?.totalArea} {activeFarm?.areaUnit}</strong>
            </div>
            <div>
              <span className="text-gray-500 block">Irrigation Source</span>
              <strong className="text-gray-900">{activeFarm?.irrigationType}</strong>
            </div>
            <div>
              <span className="text-gray-500 block">Planned Season</span>
              <strong className="text-gray-900">{activeFarm?.plannedSeason}</strong>
            </div>
          </div>
        </div>

        {/* Section 3 & 4: Soil Diagnostics & Missing Measurements */}
        <div className="space-y-3">
          <h3 className="font-bold text-gray-900 text-sm border-b border-gray-100 pb-1.5">
            2. Available Soil & Water Measurements vs Missing Critical Tests
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 bg-white border border-gray-200 rounded-lg">
              <span className="text-gray-500 block">Soil EC</span>
              <strong className="text-base text-gray-900">{soilAssmt?.soilEC ?? 'Untested'} {soilAssmt?.ecUnit}</strong>
              <span className="text-[10px] text-gray-400 block truncate">{soilAssmt?.ecMethod}</span>
            </div>
            <div className="p-3 bg-white border border-gray-200 rounded-lg">
              <span className="text-gray-500 block">Soil Reaction (pH)</span>
              <strong className="text-base text-gray-900">{soilAssmt?.soilPH ?? 'Untested'}</strong>
              <span className="text-[10px] text-emerald-700 block font-semibold">{soilAssmt?.phClass}</span>
            </div>
            <div className="p-3 bg-white border border-gray-200 rounded-lg">
              <span className="text-gray-500 block">Texture & Drainage</span>
              <strong className="text-sm text-gray-900 block mt-1">{soilAssmt?.soilTexture || 'Unknown'}</strong>
              <span className="text-[10px] text-gray-400 block">{soilAssmt?.drainageCondition}</span>
            </div>
            <div className="p-3 bg-white border border-gray-200 rounded-lg">
              <span className="text-gray-500 block">Irrigation Water EC</span>
              <strong className="text-base text-gray-900">{soilAssmt?.waterEC ?? 'Untested'} {soilAssmt?.waterECUnit}</strong>
              <span className="text-[10px] text-amber-700 block font-semibold truncate">{soilAssmt?.waterQualityCategory}</span>
            </div>
          </div>

          {/* Missing Critical Tests Warning */}
          {soilAssmt?.missingCriticalTests && soilAssmt.missingCriticalTests.length > 0 && (
            <div className="p-3 bg-amber-50 rounded-lg border border-amber-200 text-xs text-amber-900 space-y-1">
              <strong className="block flex items-center gap-1 font-semibold">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-700" />
                Missing Critical Diagnostic Measurements:
              </strong>
              <ul className="list-disc pl-4 space-y-0.5 text-[11px]">
                {soilAssmt.missingCriticalTests.map((m, i) => (
                  <li key={i}>{m}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Section 6 & 7: Crop Suitability & Financial Scenarios */}
        <div className="space-y-3">
          <h3 className="font-bold text-gray-900 text-sm border-b border-gray-100 pb-1.5">
            3. Crop Suitability Analysis & Cultivation Economics
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            {/* Crops summary */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <span className="font-bold text-gray-900 block">Crop Suitability Evaluation</span>
              {cropSuitabilityResults.slice(0, 3).map(({ crop, suitabilityCategory, suitabilityScore }) => (
                <div key={crop.id} className="flex items-center justify-between py-1 border-b border-gray-200 last:border-none">
                  <div>
                    <strong className="text-gray-900">{crop.commonName}</strong>
                    <span className="text-[10px] text-gray-500 block">Threshold: {crop.salinityThresholdECe} dS/m</span>
                  </div>
                  <span className="font-bold text-[11px] text-emerald-800">
                    {suitabilityCategory} ({suitabilityScore}/100)
                  </span>
                </div>
              ))}
            </div>

            {/* Financial summary */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <span className="font-bold text-gray-900 block">Financial Cultivation Projections</span>
              {finScenario ? (
                <div className="space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Gross Expected Revenue:</span>
                    <strong className="text-emerald-800">{finScenario.currency} {finScenario.totalRevenue.toLocaleString()}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Total Cultivation Cost:</span>
                    <strong className="text-slate-800">{finScenario.currency} {finScenario.totalCultivationCost.toLocaleString()}</strong>
                  </div>
                  <div className="flex justify-between border-t border-gray-200 pt-1 font-bold">
                    <span>Estimated Net Return:</span>
                    <span className="text-teal-800">{finScenario.currency} {finScenario.estimatedNetReturn.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-[11px] text-gray-500 pt-0.5">
                    <span>Break-even Selling Price:</span>
                    <span>{finScenario.currency} {finScenario.breakEvenSellingPrice.toFixed(0)} / quintal</span>
                  </div>
                </div>
              ) : (
                <p className="text-gray-500 italic">No financial scenario modeled yet.</p>
              )}
            </div>
          </div>
        </div>

        {/* Section 8, 9, 10, 11: Microbial Evidence & Consortium Hypothesis */}
        <div className="space-y-3">
          <h3 className="font-bold text-gray-900 text-sm border-b border-gray-100 pb-1.5">
            4. Microbial Screening & Proposed Consortium Hypothesis
          </h3>

          {consortium ? (
            <div className="p-4 bg-purple-50/60 rounded-xl border border-purple-200 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-purple-950 text-sm">{consortium.name}</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-purple-100 text-purple-800">
                  Formulated Combination
                </span>
              </div>

              <div className="space-y-1 text-gray-700">
                <strong className="block text-gray-900">Complementary Traits:</strong>
                <ul className="list-disc pl-5 space-y-0.5 text-[11px]">
                  {consortium.complementaryTraitsIdentified.map((t, i) => (
                    <li key={i}>{t}</li>
                  ))}
                </ul>
              </div>

              <div className="p-3 bg-white rounded-lg border border-purple-200 space-y-1">
                <strong className="text-amber-900 block text-[11px] flex items-center gap-1">
                  <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
                  Hypothesis Uncertainty Statement:
                </strong>
                <p className="text-[11px] text-gray-700 italic">
                  “Proposed consortium hypothesis — biological compatibility and plant benefit have not yet been established.”
                </p>
                <p className="text-[11px] text-gray-500">
                  {consortium.knownCompatibilityFindings}
                </p>
              </div>
            </div>
          ) : (
            <p className="text-xs text-gray-500 italic">No consortium hypothesis formulated yet.</p>
          )}
        </div>

        {/* Section 12: Experimental Validation Plan Summary */}
        <div className="space-y-3">
          <h3 className="font-bold text-gray-900 text-sm border-b border-gray-100 pb-1.5">
            5. Proposed Controlled Experimental Validation Structure
          </h3>

          {validationPlan ? (
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3 text-xs">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <div>
                  <span className="text-gray-500 text-[11px] block">Target Variety</span>
                  <strong className="text-gray-900">{validationPlan.targetVariety}</strong>
                </div>
                <div>
                  <span className="text-gray-500 text-[11px] block">Saline Treatment</span>
                  <strong className="text-gray-900 truncate block">{validationPlan.stressIntensityAndMethod}</strong>
                </div>
                <div>
                  <span className="text-gray-500 text-[11px] block">Setting</span>
                  <strong className="text-gray-900">{validationPlan.experimentalSetting}</strong>
                </div>
                <div>
                  <span className="text-gray-500 text-[11px] block">Duration</span>
                  <strong className="text-gray-900">{validationPlan.durationDays} Days (Seedling)</strong>
                </div>
              </div>

              <div className="space-y-1">
                <strong className="text-gray-900 block">Treatments & Controls Configured ({validationPlan.treatments.length}):</strong>
                <div className="flex flex-wrap gap-2 pt-0.5">
                  {validationPlan.treatments.map((t) => (
                    <span key={t.id} className="px-2 py-0.5 bg-white border border-gray-200 rounded text-[11px] text-gray-700">
                      <strong>{t.treatmentName}:</strong> {t.stressCondition} ({t.replicateCount} pots)
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-1 text-[11px] text-gray-500 italic">
                Label: Proposed protocol for expert review — not a validated laboratory protocol.
              </div>
            </div>
          ) : (
            <p className="text-xs text-gray-500 italic">Validation plan pending configuration.</p>
          )}
        </div>

        {/* Section 13: Recommended Next Actions (Unified Decision Engine) */}
        <div className="space-y-3">
          <h3 className="font-bold text-gray-900 text-sm border-b border-gray-100 pb-1.5 flex items-center justify-between">
            <span>6. Prioritized Next Actions ("What to do next")</span>
            <span className="text-xs text-emerald-800 font-semibold">Rule-Based Recommendations</span>
          </h3>

          <div className="space-y-2 text-xs">
            {actionItems.map((item, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl border border-gray-200 bg-white flex items-start justify-between gap-3"
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <strong className="text-gray-900">{item.action}</strong>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      item.importance === 'Critical' ? 'bg-red-100 text-red-800' :
                      item.importance === 'High' ? 'bg-amber-100 text-amber-800' :
                      'bg-slate-100 text-slate-700'
                    }`}>
                      {item.importance}
                    </span>
                  </div>
                  <p className="text-gray-600 text-[11px] leading-snug">{item.reason}</p>
                </div>

                <span className={`text-[11px] font-semibold shrink-0 px-2 py-0.5 rounded ${
                  item.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-600'
                }`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* References Section */}
        <div className="pt-4 border-t border-gray-200 space-y-2 text-xs text-gray-500">
          <span className="font-bold text-gray-900 block">Scientific References Cited:</span>
          <ol className="list-decimal pl-5 space-y-1 text-[11px]">
            <li>Khan et al. (2020), “Plant growth-promoting endophytic bacteria augment growth and salinity tolerance in rice plants.” <em>Plant Biology</em>. https://doi.org/10.1111/plb.13124</li>
            <li>Kumar et al. (2020), “Plant Growth-Promoting Bacteria: Biological Tools for the Mitigation of Salinity Stress in Plants.” <em>Frontiers in Microbiology</em>. https://doi.org/10.3389/fmicb.2020.01216</li>
            <li>Kibret et al. (2024), “Plant growth-promoting rhizobacteria mitigate drought and salinity stresses, and improve physiological and agronomic performances in crops: A systematic review.” <em>CABI Reviews</em>. https://hdl.handle.net/20.500.11766/70014</li>
          </ol>
        </div>

        {/* Mandatory Signature & Disclaimer */}
        <div className="pt-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <div>
            <span>Prepared by Team VITALSYNC (Team ID: 10)</span>
            <p className="text-[10px]">Mukesh M • Kanishha M • Mugil P S</p>
          </div>
          <span className="text-[10px] text-right">
            Confidential Agronomic & Biotechnological Working Dossier
          </span>
        </div>
      </div>
    </div>
  );
};
