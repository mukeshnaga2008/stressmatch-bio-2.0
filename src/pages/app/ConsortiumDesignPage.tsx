import React, { useState } from 'react';
import {
  Network,
  Dna,
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  ClipboardList,
  Save,
  ArrowRight,
  Info,
  BookOpen
} from 'lucide-react';
import { store } from '../../services/store';
import { MicrobialCandidate, ProposedConsortium } from '../../types';

interface ConsortiumDesignPageProps {
  navigate: (path: string) => void;
}

export const ConsortiumDesignPage: React.FC<ConsortiumDesignPageProps> = ({ navigate }) => {
  const activeFarm = store.getActiveFarm();
  const targetCrop = activeFarm?.currentCrop || 'Rice (Oryza sativa)';
  const targetStress = 'Salinity Stress';

  // Selection
  const [selectedCandidateIds, setSelectedCandidateIds] = useState<string[]>([
    'microbe-rwl1',
    'microbe-gap45',
  ]);
  const [hypothesisName, setHypothesisName] = useState(
    'Rice Salinity Bioprotection Hypothesis: RWL-1 + GAP-P45'
  );
  const [saveSuccess, setSaveSuccess] = useState(false);

  const selectedCandidates = store.microbialCandidates.filter((c) =>
    selectedCandidateIds.includes(c.id)
  );

  const toggleCandidate = (id: string) => {
    if (selectedCandidateIds.includes(id)) {
      if (selectedCandidateIds.length > 1) {
        setSelectedCandidateIds(selectedCandidateIds.filter((c) => c !== id));
      }
    } else {
      if (selectedCandidateIds.length < 4) {
        setSelectedCandidateIds([...selectedCandidateIds, id]);
      }
    }
  };

  // Trait Matrix Keys
  const traitDefinitions = [
    { key: 'accDeaminase', label: 'ACC Deaminase (Ethylene Suppression)' },
    { key: 'exopolysaccharideProduction', label: 'Exopolysaccharide (EPS Na+ Biofilm)' },
    { key: 'phytohormoneProductionIAA', label: 'Auxin IAA (Root Surface Elongation)' },
    { key: 'phosphateSolubilization', label: 'Phosphate Mineralization & Solubilization' },
    { key: 'antioxidantEnzymeStimulation', label: 'Antioxidant Defense (Catalase/SOD)' },
    { key: 'osmoprotectantProlineAccumulation', label: 'Osmoprotectant Accumulation (Proline)' },
    { key: 'sodiumIonExclusionNaKHomeostasis', label: 'Sodium Ion Exclusion (Na+/K+ Selectivity)' },
    { key: 'siderophoreProduction', label: 'Siderophore Iron Chelation' },
  ];

  // Analyze Compatibility Status
  let compatibilityStatusCategory: 'Directly Compatible' | 'Antagonistic Conflict' | 'Untested Working Hypothesis' = 'Untested Working Hypothesis';
  let compatibilityNote = 'Biological compatibility between selected strains has not been verified in co-culture. Antimicrobial antagonism remains untested.';

  const hasRWL1 = selectedCandidateIds.includes('microbe-rwl1');
  const hasGAP45 = selectedCandidateIds.includes('microbe-gap45');
  const hasPR4 = selectedCandidateIds.includes('microbe-pr4');

  if (hasPR4) {
    compatibilityStatusCategory = 'Antagonistic Conflict';
    compatibilityNote = 'Streptomyces PR-4 secretes broad-spectrum secondary antimicrobial metabolites in culture broth. High risk of suppressing co-inoculants without prior antagonism cross-streak verification.';
  } else if (hasRWL1 && hasGAP45) {
    compatibilityStatusCategory = 'Untested Working Hypothesis';
    compatibilityNote = 'B. amyloliquefaciens RWL-1 and P. putida GAP-P45 have complementary mechanisms (ACC deaminase + EPS root sheath), but dual-culture cross-streaking on nutrient agar is mandatory before application.';
  }

  // Complementary traits identified
  const complementaryTraits: string[] = [];
  if (selectedCandidates.some((c) => c.traits.accDeaminase === 'Documented Positive')) {
    complementaryTraits.push('ACC Deaminase down-regulates stress ethylene spike in roots.');
  }
  if (selectedCandidates.some((c) => c.traits.exopolysaccharideProduction === 'Documented Positive')) {
    complementaryTraits.push('Exopolysaccharide (EPS) sheath physically binds toxic Na+ ions.');
  }
  if (selectedCandidates.some((c) => c.traits.phytohormoneProductionIAA === 'Documented Positive')) {
    complementaryTraits.push('Microbial Auxin (IAA) promotes lateral root hair density.');
  }
  if (selectedCandidates.some((c) => c.traits.phosphateSolubilization === 'Documented Positive')) {
    complementaryTraits.push('Phosphate solubilization mobilizes fixed phosphorus in alkaline soil.');
  }

  const handleSaveConsortium = () => {
    store.saveProposedConsortium({
      name: hypothesisName,
      targetCrop,
      targetStress,
      selectedCandidateIds,
      rationale: `Formulated combination targeting ${targetCrop} under ${targetStress}. Combines ${selectedCandidates.map((c) => c.candidateName).join(' + ')}.`,
      complementaryTraitsIdentified: complementaryTraits,
      knownCompatibilityFindings: compatibilityNote,
      potentialBiologicalRisks: [
        'Potential metabolic antagonism or bacteriocin secretion in rhizosphere.',
        'Competitive displacement for root exudate carbon sources under submerged conditions.',
      ],
      missingEvidenceGaps: [
        'In vitro dual-culture plate antagonism assay.',
        'Viability and co-colonization kinetics in unsterilized natural soil.',
      ],
      recommendedLaboratoryCompatibilityTests: [
        'Dual-culture cross-streak antagonism test on Nutrient Agar & King’s B medium.',
        'Culture filtrate co-incubation assay.',
        'Liquid co-culture spectrophotometric growth kinetics.',
      ],
      recommendedPlantValidationExperiment: `Execute 28-day seedling pot screening in rice under 120 mM NaCl comparing single strains against the combined consortium.`,
      hypothesisLabel: 'Proposed consortium hypothesis — biological compatibility and plant benefit have not yet been established.',
    });

    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-gray-900">Consortium Design Studio</h2>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-purple-100 text-purple-800">
              Interactive Synergy Matrix
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Explore microbial combinations, inspect trait complementarity, and evaluate biological compatibility gaps.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {saveSuccess && (
            <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> Hypothesis Saved!
            </span>
          )}
          <button
            onClick={handleSaveConsortium}
            className="px-4 py-2 bg-purple-800 hover:bg-purple-900 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save Hypothesis</span>
          </button>
        </div>
      </div>

      {/* Mandatory Scientific Disclaimer Label */}
      <div className="p-4 rounded-xl bg-amber-950 text-amber-100 border border-amber-800 text-xs flex items-start sm:items-center gap-3">
        <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0" />
        <div>
          <strong className="text-amber-300 block mb-0.5">
            Proposed consortium hypothesis — biological compatibility and plant benefit have not yet been established.
          </strong>
          <p className="text-amber-200/90 text-[11px] leading-relaxed">
            Do not assume individually beneficial microbes function well together. Co-inoculation can trigger metabolic antagonism or competitive exclusion. All hypotheses must be validated through controlled cross-streak tests.
          </p>
        </div>
      </div>

      {/* Candidate Selection Bar */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-2xs space-y-4">
        <div className="flex items-center justify-between border-b border-gray-100 pb-2">
          <div>
            <h3 className="font-bold text-gray-900 text-sm">Select Candidate Strains (Choose 2 to 4)</h3>
            <p className="text-xs text-gray-500">Pick from verified literature repository</p>
          </div>
          <span className="text-xs font-bold text-purple-900 bg-purple-50 px-2 py-0.5 rounded">
            {selectedCandidateIds.length} Selected
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {store.microbialCandidates.map((cand) => {
            const isSelected = selectedCandidateIds.includes(cand.id);
            return (
              <button
                key={cand.id}
                type="button"
                onClick={() => toggleCandidate(cand.id)}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'border-purple-600 bg-purple-50/70 shadow-xs ring-2 ring-purple-100'
                    : 'border-gray-200 hover:border-purple-300 bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-gray-900 text-xs">{cand.candidateName}</span>
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-purple-700 shrink-0" />}
                  </div>
                  <p className="text-[11px] text-gray-500 mt-0.5">{cand.exactStrainId}</p>
                </div>
                <div className="mt-2 text-[10px] text-gray-400">
                  {cand.microbialGroup} • {cand.stressTypeStudied}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Trait Complementarity Matrix */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-2xs p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-gray-100 pb-2">
          <div>
            <h3 className="font-bold text-gray-900 text-sm">Trait Complementarity Matrix</h3>
            <p className="text-xs text-gray-500">
              Examining documented stress-tolerance pathways across selected partners.
            </p>
          </div>
          <span className="text-[11px] text-gray-400 italic">
            *Missing results displayed as "Unknown", not "Absent"
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-gray-200 text-gray-700">
                <th className="p-3 font-bold">Biochemical / Physiological Trait</th>
                {selectedCandidates.map((c) => (
                  <th key={c.id} className="p-3 font-bold text-purple-950">
                    {c.candidateName}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {traitDefinitions.map(({ key, label }) => (
                <tr key={key} className="hover:bg-gray-50/50">
                  <td className="p-3 font-semibold text-gray-800">{label}</td>
                  {selectedCandidates.map((c) => {
                    const status = (c.traits as any)[key];
                    return (
                      <td key={c.id} className="p-3">
                        {status === 'Documented Positive' ? (
                          <span className="inline-flex items-center gap-1 font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 text-[11px]">
                            ✓ Positive
                          </span>
                        ) : status === 'Documented Negative' ? (
                          <span className="inline-flex items-center gap-1 font-bold text-red-800 bg-red-50 px-2 py-0.5 rounded border border-red-200 text-[11px]">
                            ✗ Negative
                          </span>
                        ) : (
                          <span className="text-gray-400 text-[11px] italic">
                            Unknown (Untested)
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Compatibility Status & Validation Action */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Compatibility Status */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-2xs p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-2">
            <h3 className="font-bold text-gray-900 text-sm">Biological Compatibility Evaluation</h3>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
              compatibilityStatusCategory === 'Antagonistic Conflict'
                ? 'bg-red-100 text-red-800'
                : 'bg-amber-100 text-amber-800'
            }`}>
              {compatibilityStatusCategory}
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-gray-700 leading-relaxed space-y-2">
            <strong className="text-gray-900 block">Assessment Rationale:</strong>
            <p>{compatibilityNote}</p>
          </div>

          <div className="space-y-2 text-xs">
            <span className="font-bold text-gray-800 block">Required Laboratory Compatibility Tests:</span>
            <ul className="list-disc pl-5 space-y-1 text-gray-600 text-[11px]">
              <li>Dual-culture cross-streaking on Nutrient Agar (30°C for 48h) to measure clear inhibition halos.</li>
              <li>Spent culture filtrate co-incubation in spectrophotometer to evaluate liquid viability.</li>
              <li>Differential selective antibiotic plating to verify co-colonization stability in root rhizosphere.</li>
            </ul>
          </div>
        </div>

        {/* Right: Complementary Rationale & Validation Plan CTA */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-2xs p-6 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <h3 className="font-bold text-gray-900 text-sm border-b border-gray-100 pb-2">
              Hypothesis Rationale & Synergy Summary
            </h3>

            <div className="space-y-1.5 text-xs">
              <span className="font-bold text-purple-900 block">Identified Complementary Strengths:</span>
              <ul className="list-disc pl-5 space-y-1 text-gray-700 text-[11px]">
                {complementaryTraits.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </div>

            <div className="p-3 bg-purple-50 rounded-xl border border-purple-200 text-xs text-purple-950">
              <span className="font-bold block mb-1">Proposed Combination:</span>
              <p className="text-[11px]">
                {selectedCandidates.map((c) => c.candidateName).join(' + ')} for {targetCrop} salinity mitigation.
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-gray-100">
            <button
              onClick={() => navigate('/app/validation')}
              className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-sm transition-colors cursor-pointer"
            >
              <ClipboardList className="w-4 h-4" />
              <span>Configure Validation Experiment in Planner →</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
