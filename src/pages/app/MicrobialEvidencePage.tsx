import React, { useState } from 'react';
import {
  Dna,
  Search,
  Filter,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Plus,
  Scale,
  ShieldCheck,
  ShieldAlert,
  HelpCircle,
  Sparkles,
  BookOpen,
  ChevronRight,
  X
} from 'lucide-react';
import { store } from '../../services/store';
import { MicrobialCandidate, StressMismatchFlag, CandidateScoreBreakdown } from '../../types';
import { detectStressMismatches, calculateCandidateScore } from '../../services/calculations';

interface MicrobialEvidencePageProps {
  navigate: (path: string) => void;
}

export const MicrobialEvidencePage: React.FC<MicrobialEvidencePageProps> = ({ navigate }) => {
  const activeFarm = store.getActiveFarm();
  const soilAssmt = activeFarm ? store.getSoilAssessmentForFarm(activeFarm.id) : undefined;

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [selectedCandidatesToCompare, setSelectedCandidatesToCompare] = useState<string[]>([
    'microbe-rwl1',
    'microbe-gap45',
  ]);
  const [detailCandidateModal, setDetailCandidateModal] = useState<MicrobialCandidate | null>(null);
  const [showAddCandidateModal, setShowAddCandidateModal] = useState(false);
  const [showCompareModal, setShowCompareModal] = useState(false);

  // Filter candidates
  const filteredCandidates = store.microbialCandidates.filter((cand) => {
    const matchesSearch =
      cand.candidateName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cand.species.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cand.exactStrainId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cand.sourcePublication.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesGroup = selectedGroup === 'All' || cand.microbialGroup === selectedGroup;
    const matchesStatus = selectedStatus === 'All' || cand.evidenceStatus === selectedStatus;

    return matchesSearch && matchesGroup && matchesStatus;
  });

  const targetCrop = activeFarm?.currentCrop || 'Rice';
  const targetStress = 'Salinity';
  const targetEC = soilAssmt?.soilEC || 4.0;

  const toggleCompare = (id: string) => {
    if (selectedCandidatesToCompare.includes(id)) {
      setSelectedCandidatesToCompare(selectedCandidatesToCompare.filter((c) => c !== id));
    } else {
      if (selectedCandidatesToCompare.length < 4) {
        setSelectedCandidatesToCompare([...selectedCandidatesToCompare, id]);
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-gray-900">StressMatch Bio Evidence Engine</h2>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800">
              Traceable Microbial Candidates
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Peer-reviewed microbial screening repository with automated Stress-Mismatch detection and prototype scoring.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {selectedCandidatesToCompare.length >= 2 && (
            <button
              onClick={() => setShowCompareModal(true)}
              className="px-4 py-2 bg-indigo-800 hover:bg-indigo-900 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
            >
              <Scale className="w-4 h-4" />
              <span>Compare Selected ({selectedCandidatesToCompare.length})</span>
            </button>
          )}

          <button
            onClick={() => setShowAddCandidateModal(true)}
            className="px-3.5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold rounded-xl text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Candidate Record</span>
          </button>
        </div>
      </div>

      {/* Target Comparison Environment Banner */}
      <div className="bg-slate-900 text-white p-4 rounded-xl border border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          <span>Active Target Baseline:</span>
          <span className="font-bold text-emerald-300">Crop: {targetCrop}</span>
          <span>•</span>
          <span className="font-bold text-teal-300">Stress: {targetStress} (~{targetEC} dS/m)</span>
          <span>•</span>
          <span className="text-slate-400">Greenhouse / Field Conditions</span>
        </div>
        <p className="text-[11px] text-slate-400">
          The Stress-Mismatch Detector compares every candidate against these specific farm parameters.
        </p>
      </div>

      {/* Filters Bar */}
      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-2xs flex flex-wrap items-center justify-between gap-3 text-xs">
        {/* Search */}
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-gray-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Search strain, species, author (e.g. RWL-1, Khan et al.)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-xs"
          />
        </div>

        {/* Group Filter */}
        <div className="flex items-center gap-2">
          <span className="text-gray-500 font-medium">Group:</span>
          <select
            value={selectedGroup}
            onChange={(e) => setSelectedGroup(e.target.value)}
            className="p-2 border border-gray-300 rounded-lg text-xs bg-white"
          >
            <option value="All">All Groups</option>
            <option value="Endophytic Bacteria">Endophytic Bacteria</option>
            <option value="Rhizobacteria (PGPR)">Rhizobacteria (PGPR)</option>
            <option value="Actinobacteria">Actinobacteria</option>
            <option value="Fungi / Trichoderma">Fungi / Trichoderma</option>
          </select>
        </div>

        {/* Evidence Status Filter */}
        <div className="flex items-center gap-2">
          <span className="text-gray-500 font-medium">Evidence Status:</span>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="p-2 border border-gray-300 rounded-lg text-xs bg-white"
          >
            <option value="All">All Statuses</option>
            <option value="Primary experimental evidence">Primary experimental evidence</option>
            <option value="Review-level evidence">Review-level evidence</option>
            <option value="Indirect or related evidence">Indirect or related evidence</option>
            <option value="Compatibility untested">Compatibility untested</option>
          </select>
        </div>
      </div>

      {/* Candidates List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredCandidates.map((candidate) => {
          const mismatches = detectStressMismatches(candidate, targetCrop, targetStress, targetEC);
          const scoreBreakdown = calculateCandidateScore(candidate, targetCrop, targetStress);
          const isSelected = selectedCandidatesToCompare.includes(candidate.id);

          return (
            <div
              key={candidate.id}
              className="bg-white rounded-2xl border border-gray-200 shadow-2xs p-6 space-y-4 hover:border-indigo-300 transition-colors flex flex-col justify-between"
            >
              <div className="space-y-3">
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-gray-900 text-base">{candidate.candidateName}</h3>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                        {candidate.microbialGroup}
                      </span>
                    </div>
                    <p className="text-xs text-indigo-900 font-medium">{candidate.exactStrainId}</p>
                    <p className="text-[11px] text-gray-400">
                      Species: <em>{candidate.species}</em>
                    </p>
                  </div>

                  {/* Priority Score & Completeness Badges */}
                  <div className="text-right shrink-0">
                    <div className="text-xs font-bold text-indigo-950 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-lg inline-block">
                      Score: {scoreBreakdown.overallScore}/100
                    </div>
                    <div className="text-[10px] text-gray-500 mt-0.5">
                      Completeness: {scoreBreakdown.evidenceCompletenessPct}%
                    </div>
                  </div>
                </div>

                {/* Evidence Status & Biosafety */}
                <div className="flex flex-wrap gap-2 text-[11px]">
                  <span className={`px-2 py-0.5 rounded font-semibold ${
                    candidate.evidenceStatus === 'Primary experimental evidence'
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-amber-50 text-amber-800 border border-amber-200'
                  }`}>
                    {candidate.evidenceStatus}
                  </span>

                  <span className={`px-2 py-0.5 rounded font-semibold flex items-center gap-1 ${
                    scoreBreakdown.biosafetyClearance
                      ? 'bg-blue-50 text-blue-800 border border-blue-200'
                      : 'bg-red-50 text-red-800 border border-red-200'
                  }`}>
                    {scoreBreakdown.biosafetyClearance ? <ShieldCheck className="w-3 h-3 text-blue-600" /> : <ShieldAlert className="w-3 h-3 text-red-600" />}
                    <span>{candidate.biosafetyInformation}</span>
                  </span>
                </div>

                {/* Study Parameters */}
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/80 grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-gray-500 text-[11px] block">Crop Studied</span>
                    <strong className="text-gray-900">{candidate.cropStudied}</strong>
                  </div>
                  <div>
                    <span className="text-gray-500 text-[11px] block">Stress & Intensity</span>
                    <strong className="text-gray-900 truncate block">{candidate.stressIntensityReported}</strong>
                  </div>
                  <div>
                    <span className="text-gray-500 text-[11px] block">Environment</span>
                    <strong className="text-gray-900">{candidate.experimentalEnvironment}</strong>
                  </div>
                  <div>
                    <span className="text-gray-500 text-[11px] block">Growth Stage</span>
                    <strong className="text-gray-900">{candidate.growthStageStudied}</strong>
                  </div>
                </div>

                {/* Documented Traits Matrix Preview */}
                <div>
                  <span className="text-[11px] font-bold text-gray-700 block mb-1">Documented Key Traits</span>
                  <div className="flex flex-wrap gap-1.5 text-[10px]">
                    <span className={`px-1.5 py-0.5 rounded ${
                      candidate.traits.accDeaminase === 'Documented Positive'
                        ? 'bg-emerald-100 text-emerald-800 font-bold'
                        : 'bg-gray-100 text-gray-500'
                    }`}>
                      ACC Deaminase: {candidate.traits.accDeaminase === 'Documented Positive' ? '✓' : candidate.traits.accDeaminase}
                    </span>
                    <span className={`px-1.5 py-0.5 rounded ${
                      candidate.traits.exopolysaccharideProduction === 'Documented Positive'
                        ? 'bg-emerald-100 text-emerald-800 font-bold'
                        : 'bg-gray-100 text-gray-500'
                    }`}>
                      EPS: {candidate.traits.exopolysaccharideProduction === 'Documented Positive' ? '✓' : candidate.traits.exopolysaccharideProduction}
                    </span>
                    <span className={`px-1.5 py-0.5 rounded ${
                      candidate.traits.phytohormoneProductionIAA === 'Documented Positive'
                        ? 'bg-emerald-100 text-emerald-800 font-bold'
                        : 'bg-gray-100 text-gray-500'
                    }`}>
                      IAA Auxin: {candidate.traits.phytohormoneProductionIAA === 'Documented Positive' ? '✓' : candidate.traits.phytohormoneProductionIAA}
                    </span>
                    <span className={`px-1.5 py-0.5 rounded ${
                      candidate.traits.phosphateSolubilization === 'Documented Positive'
                        ? 'bg-emerald-100 text-emerald-800 font-bold'
                        : 'bg-gray-100 text-gray-500'
                    }`}>
                      Phosphate: {candidate.traits.phosphateSolubilization === 'Documented Positive' ? '✓' : candidate.traits.phosphateSolubilization}
                    </span>
                  </div>
                </div>

                {/* Stress-Mismatch Detector Flags */}
                {mismatches.length > 0 && (
                  <div className="p-3 bg-amber-50/80 rounded-xl border border-amber-200 text-xs space-y-1">
                    <span className="font-bold text-amber-900 flex items-center gap-1.5 text-[11px]">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                      <span>Stress-Mismatch Detector Flags ({mismatches.length})</span>
                    </span>
                    {mismatches.map((m, i) => (
                      <div key={i} className="text-[11px] text-amber-900 leading-snug">
                        • <strong>{m.category}:</strong> {m.description}
                      </div>
                    ))}
                  </div>
                )}

                {/* Citation & Source Traceability */}
                <div className="text-[11px] text-gray-500 pt-1 flex items-center justify-between">
                  <span className="truncate max-w-[280px]">
                    Source: {candidate.sourcePublication}
                  </span>
                  <a
                    href={candidate.doiOrUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-700 hover:underline flex items-center gap-0.5 shrink-0"
                  >
                    <span>DOI</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs mt-3">
                <label className="flex items-center gap-1.5 cursor-pointer font-medium text-gray-700">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => toggleCompare(candidate.id)}
                    className="rounded text-indigo-700"
                  />
                  <span>Select for comparison</span>
                </label>

                <button
                  onClick={() => setDetailCandidateModal(candidate)}
                  className="font-bold text-indigo-800 hover:underline flex items-center gap-1"
                >
                  <span>Inspect Full Dossier</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Full Dossier Inspection Modal */}
      {detailCandidateModal && (
        <div className="fixed inset-0 z-50 bg-gray-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto animate-scaleUp">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-gray-900">{detailCandidateModal.candidateName}</h3>
                <p className="text-xs text-indigo-800 font-medium">{detailCandidateModal.exactStrainId}</p>
              </div>
              <button
                onClick={() => setDetailCandidateModal(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              {/* Prototype Score Formula Breakdown */}
              {(() => {
                const s = calculateCandidateScore(detailCandidateModal, targetCrop, targetStress);
                return (
                  <div className="p-4 bg-indigo-50/60 rounded-xl border border-indigo-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-indigo-950">Prototype Evidence-Priority Score</span>
                      <strong className="text-base text-indigo-900">{s.overallScore}/100</strong>
                    </div>
                    <p className="text-[11px] text-indigo-900/80 italic">
                      Formula: S = 0.30T + 0.25G + 0.20C + 0.15R + 0.10F (Prototype design formula; not guaranteed probability of success)
                    </p>
                    <div className="grid grid-cols-5 gap-2 text-center text-[10px] pt-1">
                      <div className="bg-white p-1.5 rounded border border-indigo-100">
                        <span className="text-gray-500 block">Target Stress (T)</span>
                        <strong>{s.targetStressScore}/100</strong>
                      </div>
                      <div className="bg-white p-1.5 rounded border border-indigo-100">
                        <span className="text-gray-500 block">Growth Ev. (G)</span>
                        <strong>{s.plantGrowthScore}/100</strong>
                      </div>
                      <div className="bg-white p-1.5 rounded border border-indigo-100">
                        <span className="text-gray-500 block">Compat. (C)</span>
                        <strong>{s.compatibilityScore}/100</strong>
                      </div>
                      <div className="bg-white p-1.5 rounded border border-indigo-100">
                        <span className="text-gray-500 block">Repeat. (R)</span>
                        <strong>{s.repeatabilityScore}/100</strong>
                      </div>
                      <div className="bg-white p-1.5 rounded border border-indigo-100">
                        <span className="text-gray-500 block">Feasib. (F)</span>
                        <strong>{s.feasibilityScore}/100</strong>
                      </div>
                    </div>
                    <div className="text-[11px] text-gray-600 pt-1">
                      Evidence Completeness: <strong>{s.evidenceCompletenessPct}%</strong> (Calculated independently so high score with sparse data cannot mislead).
                    </div>
                  </div>
                );
              })()}

              <div className="space-y-1">
                <span className="font-bold text-gray-900">Measured Scientific Outcomes</span>
                <p className="text-gray-700 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                  {detailCandidateModal.measuredOutcomes}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className="font-bold text-gray-900 block mb-0.5">Experimental Design</span>
                  <p className="text-gray-600">{detailCandidateModal.experimentalDesign}</p>
                </div>
                <div>
                  <span className="font-bold text-gray-900 block mb-0.5">Control Group</span>
                  <p className="text-gray-600">{detailCandidateModal.controlGroupDescribed}</p>
                </div>
              </div>

              <div>
                <span className="font-bold text-gray-900 block mb-0.5">Compatibility Evidence</span>
                <p className="text-gray-600">{detailCandidateModal.compatibilityEvidenceNote}</p>
              </div>

              <div className="p-3 bg-red-50 rounded-lg border border-red-200 text-red-900">
                <span className="font-bold block mb-0.5">Important Limitations</span>
                <p>{detailCandidateModal.importantLimitations}</p>
              </div>

              <div className="pt-2 text-gray-500 text-[11px]">
                Exact Citation & Reference: {detailCandidateModal.sourcePublication} ({detailCandidateModal.exactPageOrTableRef})
              </div>
            </div>

            <div className="pt-3 border-t border-gray-100 flex justify-end">
              <button
                onClick={() => setDetailCandidateModal(null)}
                className="px-4 py-2 bg-indigo-800 hover:bg-indigo-900 text-white font-bold rounded-lg text-xs"
              >
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Side-by-Side Comparison Modal */}
      {showCompareModal && (
        <div className="fixed inset-0 z-50 bg-gray-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto animate-scaleUp">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center gap-2">
                <Scale className="w-5 h-5 text-indigo-800" />
                <h3 className="font-bold text-gray-900 text-base">Microbial Candidate Comparison</h3>
              </div>
              <button
                onClick={() => setShowCompareModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-gray-200">
                    <th className="p-3 font-bold text-gray-700">Metric</th>
                    {selectedCandidatesToCompare.map((id) => {
                      const c = store.microbialCandidates.find((m) => m.id === id);
                      return (
                        <th key={id} className="p-3 font-bold text-indigo-950">
                          {c?.candidateName}
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="p-3 font-semibold text-gray-600">Exact Strain ID</td>
                    {selectedCandidatesToCompare.map((id) => (
                      <td key={id} className="p-3 text-gray-800">
                        {store.microbialCandidates.find((m) => m.id === id)?.exactStrainId}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-gray-600">Target Crop Studied</td>
                    {selectedCandidatesToCompare.map((id) => (
                      <td key={id} className="p-3 text-gray-800">
                        {store.microbialCandidates.find((m) => m.id === id)?.cropStudied}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-gray-600">Stress Intensity</td>
                    {selectedCandidatesToCompare.map((id) => (
                      <td key={id} className="p-3 text-gray-800">
                        {store.microbialCandidates.find((m) => m.id === id)?.stressIntensityReported}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-gray-600">ACC Deaminase Trait</td>
                    {selectedCandidatesToCompare.map((id) => (
                      <td key={id} className="p-3 font-semibold text-emerald-800">
                        {store.microbialCandidates.find((m) => m.id === id)?.traits.accDeaminase}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-gray-600">Exopolysaccharide (EPS)</td>
                    {selectedCandidatesToCompare.map((id) => (
                      <td key={id} className="p-3 font-semibold text-emerald-800">
                        {store.microbialCandidates.find((m) => m.id === id)?.traits.exopolysaccharideProduction}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-gray-600">Biosafety Classification</td>
                    {selectedCandidatesToCompare.map((id) => (
                      <td key={id} className="p-3 text-gray-700">
                        {store.microbialCandidates.find((m) => m.id === id)?.biosafetyInformation}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-gray-600">Study Limitation</td>
                    {selectedCandidatesToCompare.map((id) => (
                      <td key={id} className="p-3 text-gray-600 text-[11px]">
                        {store.microbialCandidates.find((m) => m.id === id)?.importantLimitations}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="pt-3 border-t border-gray-100 flex justify-end">
              <button
                onClick={() => setShowCompareModal(false)}
                className="px-4 py-2 bg-indigo-800 hover:bg-indigo-900 text-white font-bold rounded-lg text-xs"
              >
                Close Comparison
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Custom Candidate Record Modal */}
      {showAddCandidateModal && (
        <div className="fixed inset-0 z-50 bg-gray-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto animate-scaleUp">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="font-bold text-gray-900 text-base">Add Microbial Candidate Record</h3>
              <button
                onClick={() => setShowAddCandidateModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                const fd = new FormData(form);
                store.addMicrobialCandidate({
                  candidateName: (fd.get('name') as string) || 'Custom Strain',
                  exactStrainId: (fd.get('strain') as string) || 'Custom Strain 01',
                  species: (fd.get('species') as string) || 'Microbial species',
                  microbialGroup: (fd.get('group') as any) || 'Rhizobacteria (PGPR)',
                  sourcePublication: (fd.get('citation') as string) || 'User Entry',
                  doiOrUrl: (fd.get('doi') as string) || '',
                  cropStudied: (fd.get('crop') as string) || 'Rice',
                  scientificCropName: 'Oryza sativa L.',
                  stressTypeStudied: 'Salinity',
                  stressIntensityReported: (fd.get('stress') as string) || '100 mM NaCl',
                  experimentalEnvironment: 'Greenhouse Pot Trial',
                  growthStageStudied: 'Germination & Seedling',
                  traits: {
                    accDeaminase: fd.get('acc') === 'on' ? 'Documented Positive' : 'Unknown',
                    exopolysaccharideProduction: fd.get('eps') === 'on' ? 'Documented Positive' : 'Unknown',
                    phosphateSolubilization: 'Unknown',
                    phytohormoneProductionIAA: 'Unknown',
                    antioxidantEnzymeStimulation: 'Unknown',
                    osmoprotectantProlineAccumulation: 'Unknown',
                    sodiumIonExclusionNaKHomeostasis: 'Unknown',
                    siderophoreProduction: 'Unknown',
                  },
                  measuredOutcomes: (fd.get('outcomes') as string) || 'Reported growth promotion.',
                  experimentalDesign: 'CRD pot trial',
                  controlGroupDescribed: 'Uninoculated control',
                  replicationDetails: '3 replicates',
                  durationDays: 21,
                  compatibilityEvidenceNote: 'Compatibility untested',
                  biosafetyInformation: 'BSL-1 (Generally Regarded As Safe / Non-pathogenic)',
                  importantLimitations: 'Laboratory/pot data; native microbiome competition unverified.',
                  dataConfidenceRating: 'Moderate (Related model crop or in vitro)',
                  exactPageOrTableRef: 'User entered',
                  evidenceStatus: 'Validation required',
                  reviewerNotes: 'User-submitted literature record.',
                });
                setShowAddCandidateModal(false);
              }}
              className="space-y-3 text-xs"
            >
              <div>
                <label className="block font-semibold text-gray-700 mb-1">Candidate Strain Name *</label>
                <input
                  name="name"
                  required
                  placeholder="e.g. Pseudomonas putida Strain P-12"
                  className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Exact Strain / Isolate ID</label>
                  <input
                    name="strain"
                    placeholder="e.g. P. putida P-12"
                    className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Microbial Group</label>
                  <select name="group" className="w-full p-2 border border-gray-300 rounded-lg text-xs bg-white">
                    <option value="Rhizobacteria (PGPR)">Rhizobacteria (PGPR)</option>
                    <option value="Endophytic Bacteria">Endophytic Bacteria</option>
                    <option value="Actinobacteria">Actinobacteria</option>
                    <option value="Fungi / Trichoderma">Fungi / Trichoderma</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Source Citation (Journal, Authors, Year)</label>
                <input
                  name="citation"
                  required
                  placeholder="e.g. Sharma et al. (2022), Journal of Applied Microbiology"
                  className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">DOI or Stable URL</label>
                  <input
                    name="doi"
                    placeholder="https://doi.org/..."
                    className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Stress Intensity Evaluated</label>
                  <input
                    name="stress"
                    placeholder="e.g. 100 mM NaCl"
                    className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                  />
                </div>
              </div>

              <div className="pt-2">
                <span className="font-semibold text-gray-700 block mb-1">Confirmed Traits</span>
                <div className="flex gap-4">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input type="checkbox" name="acc" className="rounded text-indigo-700" />
                    <span>ACC Deaminase Activity</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input type="checkbox" name="eps" className="rounded text-indigo-700" />
                    <span>Exopolysaccharide Biofilm</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Measured Plant Outcomes</label>
                <textarea
                  name="outcomes"
                  rows={2}
                  placeholder="e.g. +22% root length in rice seedlings under 100 mM NaCl."
                  className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                />
              </div>

              <div className="pt-3 border-t border-gray-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddCandidateModal(false)}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-800 text-white rounded-lg font-bold"
                >
                  Save Candidate
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
