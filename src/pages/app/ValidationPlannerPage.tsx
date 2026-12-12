import React, { useState } from 'react';
import {
  ClipboardList,
  Save,
  Printer,
  CheckCircle2,
  AlertTriangle,
  FlaskConical,
  BookOpen,
  ShieldCheck,
  Download,
  Plus,
  Trash2,
  Calendar,
  Layers
} from 'lucide-react';
import { store } from '../../services/store';
import { ValidationPlan, ValidationTreatment } from '../../types';

interface ValidationPlannerPageProps {
  navigate: (path: string) => void;
}

export const ValidationPlannerPage: React.FC<ValidationPlannerPageProps> = ({ navigate }) => {
  const existingPlan = store.validationPlans[0];

  const [cropVariety, setCropVariety] = useState(existingPlan?.targetVariety || 'CSR-27 (Salt-tolerant) & IR-64 (Sensitive control)');
  const [stressIntensity, setStressIntensity] = useState(existingPlan?.stressIntensityAndMethod || '120 mM NaCl in modified Yoshida solution (daily EC check at 25°C)');
  const [setting, setSetting] = useState<ValidationPlan['experimentalSetting']>(existingPlan?.experimentalSetting || 'Greenhouse Pots');
  const [duration, setDuration] = useState<number>(existingPlan?.durationDays || 28);
  const [replicates, setReplicates] = useState<number>(existingPlan?.replicationCapacity || 5);
  const [consortiumName, setConsortiumName] = useState(existingPlan?.consortiumName || 'RWL-1 + GAP-P45 Bioprotection Consortium');

  const [treatments, setTreatments] = useState<ValidationTreatment[]>(
    existingPlan?.treatments || [
      {
        id: 't-1',
        treatmentName: 'T1: Unstressed Control',
        category: 'Unstressed Control',
        inoculantDetails: 'Sterile 0.85% saline solution (mock)',
        stressCondition: '0 mM NaCl (EC < 1.0 dS/m)',
        replicateCount: 5,
        purposeRationale: 'Establishes maximum biological growth potential under non-saline baseline.',
      },
      {
        id: 't-2',
        treatmentName: 'T2: Stressed Control (No Microbe)',
        category: 'Stressed Control (No Microbe)',
        inoculantDetails: 'Sterile 0.85% saline solution (mock)',
        stressCondition: '120 mM NaCl (~11.8 dS/m)',
        replicateCount: 5,
        purposeRationale: 'Quantifies net damage caused by 120 mM salt stress without microbial support.',
      },
      {
        id: 't-3',
        treatmentName: 'T3: RWL-1 Monoculture',
        category: 'Single Candidate Treatment',
        inoculantDetails: 'B. amyloliquefaciens RWL-1 (10^8 CFU/mL)',
        stressCondition: '120 mM NaCl',
        replicateCount: 5,
        purposeRationale: 'Isolates single-strain efficacy of RWL-1 for comparison.',
      },
      {
        id: 't-4',
        treatmentName: 'T4: GAP-P45 Monoculture',
        category: 'Single Candidate Treatment',
        inoculantDetails: 'P. putida GAP-P45 (10^8 CFU/mL)',
        stressCondition: '120 mM NaCl',
        replicateCount: 5,
        purposeRationale: 'Isolates single-strain efficacy of GAP-P45 for comparison.',
      },
      {
        id: 't-5',
        treatmentName: 'T5: RWL-1 + GAP-P45 Consortium',
        category: 'Consortium Treatment',
        inoculantDetails: '1:1 ratio (total 10^8 CFU/mL blend)',
        stressCondition: '120 mM NaCl',
        replicateCount: 5,
        purposeRationale: 'Tests core hypothesis: whether combination outperforms single inoculants.',
      },
    ]
  );

  const [biosafetyChecks, setBiosafetyChecks] = useState([
    { item: 'Strain identities verified by 16S rRNA gene sequencing', verified: true },
    { item: 'Both candidate strains confirmed as BSL-1 non-pathogenic environmental isolates', verified: true },
    { item: 'Autoclave disposal protocol defined for spent bacterial cultures (121°C for 20 min)', verified: true },
    { item: 'Zero transfer of unsterilized soil or drainage leachate to municipal waterways', verified: true },
  ]);

  const [saveSuccess, setSaveSuccess] = useState(false);

  const toggleBiosafety = (index: number) => {
    const updated = [...biosafetyChecks];
    updated[index].verified = !updated[index].verified;
    setBiosafetyChecks(updated);
  };

  const handleSavePlan = () => {
    store.saveValidationPlan({
      targetCrop: 'Rice (Oryza sativa L.)',
      targetVariety: cropVariety,
      targetStress: 'Salinity',
      stressIntensityAndMethod: stressIntensity,
      consortiumName,
      experimentalSetting: setting,
      growthStage: 'Seedling stage (0-21 days)',
      availableEquipment: [
        'Calibrated Electrical Conductivity meter',
        'SPAD-502 Chlorophyll Meter',
        'Analytical balance (0.1 mg)',
        'Forced-air drying oven (70°C)',
        'Flame photometer (Na+/K+)',
      ],
      durationDays: duration,
      replicationCapacity: replicates,
      researchQuestion: `Does co-inoculation of ${consortiumName} confer significantly higher seedling dry biomass and K+/Na+ ion selectivity under ${stressIntensity} than single inoculants?`,
      hypothesisStatement: `If candidate strains are non-antagonistic, their co-inoculation will synergistically reduce ethylene stress and root Na+ absorption.`,
      objectives: [
        'Confirm in vitro non-antagonism prior to seed inoculation.',
        'Quantify germination rate and seedling vigor index under salt stress.',
        'Measure shoot and root dry weight at 14 and 28 days post-sowing.',
        'Determine shoot Na+ and K+ content to calculate potassium-to-sodium selectivity.',
      ],
      treatments,
      measurementSchedule: [
        { dayInterval: 'Day 0', measurements: ['OD600 density check', 'Inoculant CFU/mL confirmation', 'Seed plating'] },
        { dayInterval: 'Day 7', measurements: ['Germination percentage (%)', 'Radicle & coleoptile length'] },
        { dayInterval: 'Day 14', measurements: ['SPAD chlorophyll index', 'Seedling height', 'Leaf tip burn scale'] },
        { dayInterval: 'Day 28', measurements: ['Shoot/root fresh & dry biomass', 'Tissue Na+/K+ ratio', 'Rhizosphere CFU count'] },
      ],
      primaryOutcomes: [
        'Shoot Dry Biomass (g/pot)',
        'Root Surface Area & Length',
        'SPAD Chlorophyll Index',
        'Shoot K+/Na+ Ratio',
      ],
      dataRecordingTemplateHeaders: [
        'Pot_ID',
        'Treatment_Code',
        'Replicate_No',
        'Day7_Germ_Pct',
        'Day14_Height_cm',
        'Day14_SPAD',
        'Day28_Shoot_DW_g',
        'Day28_Root_DW_g',
        'Na_mg_g',
        'K_mg_g',
        'K_Na_Ratio',
      ],
      statisticalAnalysisApproach: 'One-Way ANOVA followed by Tukey’s HSD post-hoc test (p < 0.05).',
      biosafetyChecklist: biosafetyChecks,
      predefinedSuccessCriteria: 'Consortium achieves statistically significant (p < 0.05) increase in shoot dry weight (>= 20% over stressed control) and higher K+/Na+ ratio than either single strain.',
      limitations: 'Pot trial excludes native multi-species microbial competition and weather extremes.',
      followUpDecisionPoints: 'If antagonism occurs in vitro, stop experiment. If single strain outperforms consortium, investigate competitive inhibition.',
      isDraft: false,
    });

    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-gray-900">Validation Planner</h2>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
              Rice Salinity Protocol Architect
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Design controlled experimental treatments, replication capacity, sampling timelines, and biosafety protocols.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {saveSuccess && (
            <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> Protocol Saved!
            </span>
          )}
          <button
            onClick={handlePrint}
            className="px-3.5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold rounded-xl text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print Protocol</span>
          </button>
          <button
            onClick={handleSavePlan}
            className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save Experiment Plan</span>
          </button>
        </div>
      </div>

      {/* Mandatory Protocol Label */}
      <div className="p-4 rounded-xl bg-blue-950 text-blue-100 border border-blue-900 text-xs flex items-start sm:items-center gap-3">
        <BookOpen className="w-5 h-5 text-blue-300 shrink-0" />
        <div>
          <strong className="text-blue-200 block mb-0.5">
            Proposed protocol for expert review — not a validated laboratory protocol.
          </strong>
          <p className="text-blue-300/80 text-[11px]">
            This experiment architecture provides a structured template for institutional ethical review, agronomic validation, and peer scientific evaluation.
          </p>
        </div>
      </div>

      {/* Experiment Core Inputs */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-2xs p-6 space-y-4">
        <h3 className="font-bold text-gray-900 text-sm border-b border-gray-100 pb-2">
          1. Experimental Design Factors & Parameters
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div>
            <label className="block font-semibold text-gray-700 mb-1">Target Rice Varieties</label>
            <input
              type="text"
              value={cropVariety}
              onChange={(e) => setCropVariety(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg text-xs"
            />
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-1">Stress Intensity & Saline Medium</label>
            <input
              type="text"
              value={stressIntensity}
              onChange={(e) => setStressIntensity(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg text-xs"
            />
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-1">Testing Environment</label>
            <select
              value={setting}
              onChange={(e) => setSetting(e.target.value as any)}
              className="w-full p-2 border border-gray-300 rounded-lg text-xs bg-white"
            >
              <option value="Greenhouse Pots">Greenhouse Pots</option>
              <option value="Laboratory / Hydroponics">Laboratory / Hydroponics</option>
              <option value="Growth Chamber">Controlled Growth Chamber</option>
              <option value="Confined Net-house">Confined Net-house</option>
              <option value="Field Microplots">Field Microplots</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-1">Duration & Replicates</label>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                value={duration}
                onChange={(e) => setDuration(parseInt(e.target.value) || 28)}
                className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                placeholder="Days"
              />
              <input
                type="number"
                value={replicates}
                onChange={(e) => setReplicates(parseInt(e.target.value) || 5)}
                className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                placeholder="Replicates"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Treatment Structure Table */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-2xs p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-gray-100 pb-2">
          <div>
            <h3 className="font-bold text-gray-900 text-sm">
              2. Treatment Groups & Scientific Controls ({treatments.length})
            </h3>
            <p className="text-xs text-gray-500">
              Each treatment requires defined physiological controls to isolate bio-protective effects.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-gray-200 text-gray-700">
                <th className="p-3 font-bold">Treatment ID</th>
                <th className="p-3 font-bold">Category</th>
                <th className="p-3 font-bold">Inoculant Details</th>
                <th className="p-3 font-bold">Salinity Condition</th>
                <th className="p-3 font-bold">Replicates</th>
                <th className="p-3 font-bold">Scientific Purpose & Rationale</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {treatments.map((t) => (
                <tr key={t.id} className="hover:bg-gray-50/50">
                  <td className="p-3 font-bold text-gray-900">{t.treatmentName}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      t.category === 'Unstressed Control' ? 'bg-blue-100 text-blue-800' :
                      t.category === 'Stressed Control (No Microbe)' ? 'bg-red-100 text-red-800' :
                      t.category === 'Consortium Treatment' ? 'bg-purple-100 text-purple-800' :
                      'bg-emerald-100 text-emerald-800'
                    }`}>
                      {t.category}
                    </span>
                  </td>
                  <td className="p-3 text-gray-800">{t.inoculantDetails}</td>
                  <td className="p-3 text-gray-800">{t.stressCondition}</td>
                  <td className="p-3 font-bold text-gray-900">{t.replicateCount} pots</td>
                  <td className="p-3 text-gray-600 text-[11px] max-w-xs">{t.purposeRationale}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Measurement Schedule & Data Template */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-2xs p-6 space-y-4">
          <h3 className="font-bold text-gray-900 text-sm border-b border-gray-100 pb-2">
            3. Sampling & Measurement Timeline
          </h3>

          <div className="space-y-3 text-xs">
            {[
              { time: 'Day 0', items: ['Inoculant CFU/mL confirmation', 'Inoculation on seed surfaces', 'Yoshida solution calibration'] },
              { time: 'Day 7', items: ['Germination speed index (%)', 'Radicle length and coleoptile emergence'] },
              { time: 'Day 14', items: ['SPAD relative chlorophyll index', 'Plant height', 'IRRI leaf tip burn scale (1-9)'] },
              { time: 'Day 28', items: ['Shoot/root fresh and oven-dry weight (70°C for 48h)', 'Flame photometry Na+ and K+ content', 'Shoot K+/Na+ selectivity ratio'] },
            ].map((sched, i) => (
              <div key={i} className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-emerald-800">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{sched.time}</span>
                </div>
                <ul className="list-disc pl-5 space-y-0.5 text-gray-600 text-[11px]">
                  {sched.items.map((it, idx) => (
                    <li key={idx}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Biosafety & Analytical Protocol */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-2xs p-6 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <h3 className="font-bold text-gray-900 text-sm border-b border-gray-100 pb-2">
              4. Biosafety Checklist & Statistical Methodology
            </h3>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
              <strong className="text-gray-900 block">Statistical Analysis Framework:</strong>
              <p className="text-gray-600 text-[11px] leading-relaxed">
                One-Way Analysis of Variance (ANOVA) followed by Tukey’s Honestly Significant Difference (HSD) post-hoc test with significance threshold at <em>p &lt; 0.05</em>. Check data normality via Shapiro-Wilk test.
              </p>
            </div>

            <div className="space-y-2 pt-1">
              <span className="font-bold text-gray-900 text-xs block">Biosafety Compliance Checklist:</span>
              <div className="space-y-1.5">
                {biosafetyChecks.map((b, i) => (
                  <label key={i} className="flex items-start gap-2 text-xs text-gray-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={b.verified}
                      onChange={() => toggleBiosafety(i)}
                      className="mt-0.5 rounded text-emerald-700"
                    />
                    <span className={b.verified ? 'text-gray-900 font-medium' : 'text-gray-400'}>
                      {b.item}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-gray-100">
            <button
              onClick={() => navigate('/app/decision-reports')}
              className="w-full py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5"
            >
              <span>Compile into Unified Decision Dossier →</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
