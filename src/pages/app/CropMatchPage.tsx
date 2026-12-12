import React, { useState } from 'react';
import {
  Wheat,
  Sliders,
  CheckCircle2,
  AlertTriangle,
  Info,
  Scale,
  Sparkles,
  ExternalLink,
  ChevronRight,
  Filter
} from 'lucide-react';
import { store } from '../../services/store';
import { evaluateCropSuitability } from '../../services/calculations';
import { CropRecord, CropSuitabilityResult } from '../../types';

interface CropMatchPageProps {
  navigate: (path: string) => void;
}

export const CropMatchPage: React.FC<CropMatchPageProps> = ({ navigate }) => {
  const activeFarm = store.getActiveFarm();
  const soilAssessment = activeFarm ? store.getSoilAssessmentForFarm(activeFarm.id) : undefined;

  // Filter preferences
  const [lowWaterPref, setLowWaterPref] = useState(false);
  const [shortDurationPref, setShortDurationPref] = useState(false);
  const [selectedCropIds, setSelectedCropIds] = useState<string[]>(['crop-rice', 'crop-finger-millet']);
  const [comparisonModalOpen, setComparisonModalOpen] = useState(false);

  // Evaluate all crops
  const cropResults: CropSuitabilityResult[] = store.crops.map((crop) =>
    evaluateCropSuitability(crop, soilAssessment, activeFarm, {
      lowWaterPreference: lowWaterPref,
      shortDurationPreference: shortDurationPref,
    })
  );

  const toggleSelectCrop = (id: string) => {
    if (selectedCropIds.includes(id)) {
      setSelectedCropIds(selectedCropIds.filter((c) => c !== id));
    } else {
      if (selectedCropIds.length < 4) {
        setSelectedCropIds([...selectedCropIds, id]);
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-gray-900">CropMatch Engine</h2>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
              Primary Scientific Demonstration: Rice (Oryza sativa)
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Explainable rule-based crop suitability matching against soil EC, water resources, and climate seasons.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {selectedCropIds.length >= 2 && (
            <button
              onClick={() => setComparisonModalOpen(true)}
              className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
            >
              <Scale className="w-4 h-4" />
              <span>Compare Selected ({selectedCropIds.length})</span>
            </button>
          )}
        </div>
      </div>

      {/* Priorities Filter Bar */}
      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-2 font-semibold text-gray-700">
          <Filter className="w-4 h-4 text-emerald-700" />
          <span>Evaluation Weight Preferences:</span>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={lowWaterPref}
              onChange={(e) => setLowWaterPref(e.target.checked)}
              className="rounded text-emerald-700"
            />
            <span className="text-gray-700">Prioritize Low Water Demand (&lt;600mm)</span>
          </label>

          <label className="flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={shortDurationPref}
              onChange={(e) => setShortDurationPref(e.target.checked)}
              className="rounded text-emerald-700"
            />
            <span className="text-gray-700">Prioritize Short Duration (&lt;90 days)</span>
          </label>
        </div>
      </div>

      {/* Crops Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cropResults.map(({ crop, suitabilityCategory, suitabilityScore, positiveFactors, constraintsAndRisks, missingInformation, reasoning }) => {
          const isSelected = selectedCropIds.includes(crop.id);

          return (
            <div
              key={crop.id}
              className={`bg-white rounded-2xl border p-6 space-y-4 shadow-2xs transition-all flex flex-col justify-between ${
                crop.isScientificDemonstration
                  ? 'border-emerald-700 ring-2 ring-emerald-50'
                  : 'border-gray-200'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-gray-900 text-base">{crop.commonName}</h3>
                      {crop.isScientificDemonstration && (
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">
                          Demonstration Core
                        </span>
                      )}
                    </div>
                    <p className="text-xs italic text-gray-500">{crop.scientificName}</p>
                  </div>

                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                    suitabilityCategory === 'Highly Suitable' ? 'bg-emerald-100 text-emerald-800' :
                    suitabilityCategory === 'Moderately Suitable' ? 'bg-amber-100 text-amber-800' :
                    suitabilityCategory === 'Marginal / High Risk' ? 'bg-orange-100 text-orange-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {suitabilityCategory} ({suitabilityScore}/100)
                  </span>
                </div>

                {/* Salt Tolerance Benchmark */}
                <div className="grid grid-cols-3 gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-200/80 text-[11px]">
                  <div>
                    <span className="text-gray-500 block">Salt Threshold</span>
                    <strong className="text-gray-900">{crop.salinityThresholdECe} dS/m</strong>
                  </div>
                  <div>
                    <span className="text-gray-500 block">Water Need</span>
                    <strong className="text-gray-900">{crop.waterRequirementMm} mm</strong>
                  </div>
                  <div>
                    <span className="text-gray-500 block">Duration</span>
                    <strong className="text-gray-900">{crop.typicalDurationDays} days</strong>
                  </div>
                </div>

                {/* Positive Matching Factors */}
                {positiveFactors.length > 0 && (
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold text-emerald-900 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Positive Factors:</span>
                    </span>
                    <ul className="list-disc pl-4 space-y-0.5 text-gray-600 text-xs">
                      {positiveFactors.slice(0, 2).map((p, i) => (
                        <li key={i}>{p}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Constraints & Risks */}
                {constraintsAndRisks.length > 0 && (
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold text-red-900 flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5 text-red-600" />
                      <span>Risks & Constraints:</span>
                    </span>
                    <ul className="list-disc pl-4 space-y-0.5 text-red-700 text-xs">
                      {constraintsAndRisks.slice(0, 2).map((c, i) => (
                        <li key={i}>{c}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Card Footer */}
              <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
                <label className="flex items-center gap-1.5 cursor-pointer font-medium text-gray-700">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => toggleSelectCrop(crop.id)}
                    className="rounded text-emerald-700"
                  />
                  <span>Select to compare</span>
                </label>

                <button
                  onClick={() => {
                    navigate('/app/profit');
                  }}
                  className="text-xs font-semibold text-emerald-800 hover:underline"
                >
                  Model Economics →
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Side-by-Side Comparison Modal */}
      {comparisonModalOpen && (
        <div className="fixed inset-0 z-50 bg-gray-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto animate-scaleUp">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center gap-2">
                <Scale className="w-5 h-5 text-emerald-800" />
                <h3 className="font-bold text-gray-900 text-base">Crop Side-by-Side Comparison</h3>
              </div>
              <button
                onClick={() => setComparisonModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 text-lg font-bold"
              >
                ✕
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-gray-200">
                    <th className="p-3 font-bold text-gray-700">Parameter</th>
                    {selectedCropIds.map((id) => {
                      const c = store.crops.find((item) => item.id === id);
                      return (
                        <th key={id} className="p-3 font-bold text-gray-900">
                          {c?.commonName}
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="p-3 font-semibold text-gray-600">Scientific Name</td>
                    {selectedCropIds.map((id) => (
                      <td key={id} className="p-3 italic text-gray-800">
                        {store.crops.find((c) => c.id === id)?.scientificName}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-gray-600">Salinity Threshold (ECe)</td>
                    {selectedCropIds.map((id) => (
                      <td key={id} className="p-3 font-bold text-gray-900">
                        {store.crops.find((c) => c.id === id)?.salinityThresholdECe} dS/m
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-gray-600">Yield Loss per dS/m</td>
                    {selectedCropIds.map((id) => (
                      <td key={id} className="p-3 text-red-700 font-semibold">
                        {store.crops.find((c) => c.id === id)?.salinityYieldLossPerDsm}% loss
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-gray-600">Water Demand</td>
                    {selectedCropIds.map((id) => (
                      <td key={id} className="p-3 text-gray-800">
                        {store.crops.find((c) => c.id === id)?.waterRequirementMm} mm
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-gray-600">Growing Duration</td>
                    {selectedCropIds.map((id) => (
                      <td key={id} className="p-3 text-gray-800">
                        {store.crops.find((c) => c.id === id)?.typicalDurationDays} days
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-gray-600">Key Agronomic Limitation</td>
                    {selectedCropIds.map((id) => (
                      <td key={id} className="p-3 text-gray-600 text-[11px]">
                        {store.crops.find((c) => c.id === id)?.limitations}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="pt-3 border-t border-gray-100 flex justify-end">
              <button
                onClick={() => setComparisonModalOpen(false)}
                className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-lg text-xs"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
