import React, { useState, useEffect } from 'react';
import {
  FlaskConical,
  Save,
  AlertTriangle,
  Info,
  CheckCircle2,
  Droplets,
  Layers,
  HelpCircle,
  BookOpen,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { store } from '../../services/store';
import { SoilAssessment, ECMethod, ECUnit, SoilTexture } from '../../types';
import { evaluateSoilAssessment } from '../../services/calculations';

interface SoilSensePageProps {
  navigate: (path: string) => void;
}

export const SoilSensePage: React.FC<SoilSensePageProps> = ({ navigate }) => {
  const activeFarm = store.getActiveFarm();
  const existingAssessment = activeFarm ? store.getSoilAssessmentForFarm(activeFarm.id) : undefined;

  // Form states
  const [assessmentDate, setAssessmentDate] = useState('2026-09-15');
  const [testSource, setTestSource] = useState('Regional Soil Testing Lab');
  const [soilPH, setSoilPH] = useState<string>('7.9');
  const [soilEC, setSoilEC] = useState<string>('3.8');
  const [ecUnit, setEcUnit] = useState<ECUnit>('dS/m');
  const [ecMethod, setEcMethod] = useState<ECMethod>('1:2.5 soil-water suspension');
  const [soilTexture, setSoilTexture] = useState<SoilTexture>('Clay Loam');
  const [organicCarbonPct, setOrganicCarbonPct] = useState<string>('0.58');
  const [nitrogenKgHa, setNitrogenKgHa] = useState<string>('210');
  const [phosphorusKgHa, setPhosphorusKgHa] = useState<string>('14.5');
  const [potassiumKgHa, setPotassiumKgHa] = useState<string>('310');
  const [drainageCondition, setDrainageCondition] = useState<SoilAssessment['drainageCondition']>('Moderately drained');
  const [waterEC, setWaterEC] = useState<string>('2.1');
  const [waterECUnit, setWaterECUnit] = useState<ECUnit>('dS/m');
  const [waterQualityCategory, setWaterQualityCategory] = useState<SoilAssessment['waterQualityCategory']>('High Saline (2.0 - 4.0 dS/m)');
  const [notes, setNotes] = useState<string>('');
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Sync with existing assessment
  useEffect(() => {
    if (existingAssessment) {
      setAssessmentDate(existingAssessment.assessmentDate);
      setTestSource(existingAssessment.testSource);
      setSoilPH(existingAssessment.soilPH !== undefined ? existingAssessment.soilPH.toString() : '');
      setSoilEC(existingAssessment.soilEC !== undefined ? existingAssessment.soilEC.toString() : '');
      setEcUnit(existingAssessment.ecUnit);
      setEcMethod(existingAssessment.ecMethod);
      setSoilTexture(existingAssessment.soilTexture);
      setOrganicCarbonPct(existingAssessment.organicCarbonPct !== undefined ? existingAssessment.organicCarbonPct.toString() : '');
      setNitrogenKgHa(existingAssessment.nitrogenKgHa !== undefined ? existingAssessment.nitrogenKgHa.toString() : '');
      setPhosphorusKgHa(existingAssessment.phosphorusKgHa !== undefined ? existingAssessment.phosphorusKgHa.toString() : '');
      setPotassiumKgHa(existingAssessment.potassiumKgHa !== undefined ? existingAssessment.potassiumKgHa.toString() : '');
      setDrainageCondition(existingAssessment.drainageCondition);
      setWaterEC(existingAssessment.waterEC !== undefined ? existingAssessment.waterEC.toString() : '');
      setWaterECUnit(existingAssessment.waterECUnit);
      setWaterQualityCategory(existingAssessment.waterQualityCategory);
      setNotes(existingAssessment.notes || '');
    }
  }, [existingAssessment?.id]);

  // Current calculated evaluation
  const currentAssmtPartial: Partial<SoilAssessment> = {
    soilPH: soilPH ? parseFloat(soilPH) : undefined,
    soilEC: soilEC ? parseFloat(soilEC) : undefined,
    ecUnit,
    ecMethod,
    soilTexture,
    organicCarbonPct: organicCarbonPct ? parseFloat(organicCarbonPct) : undefined,
    waterEC: waterEC ? parseFloat(waterEC) : undefined,
    waterECUnit,
  };

  const evalResults = evaluateSoilAssessment(currentAssmtPartial, activeFarm);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeFarm) return;

    store.saveSoilAssessment({
      farmId: activeFarm.id,
      assessmentDate,
      testSource,
      isSyntheticDemo: store.isDemoMode,
      soilPH: soilPH ? parseFloat(soilPH) : undefined,
      soilEC: soilEC ? parseFloat(soilEC) : undefined,
      ecUnit,
      ecMethod,
      soilTexture,
      organicCarbonPct: organicCarbonPct ? parseFloat(organicCarbonPct) : undefined,
      nitrogenKgHa: nitrogenKgHa ? parseFloat(nitrogenKgHa) : undefined,
      phosphorusKgHa: phosphorusKgHa ? parseFloat(phosphorusKgHa) : undefined,
      potassiumKgHa: potassiumKgHa ? parseFloat(potassiumKgHa) : undefined,
      drainageCondition,
      waterEC: waterEC ? parseFloat(waterEC) : undefined,
      waterECUnit,
      waterQualityCategory,
      salinityClass: evalResults.salinityClass,
      phClass: evalResults.phClass,
      identifiedConstraints: evalResults.identifiedConstraints,
      missingCriticalTests: evalResults.missingCriticalTests,
      notes: notes.trim() || undefined,
    });

    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Top Title Banner */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-gray-900">SoilSense Assessment</h2>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
              {activeFarm ? activeFarm.name : 'No Farm Selected'}
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Standardized chemical and hydrological diagnostics for salinity risk detection.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {saveSuccess && (
            <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> Assessment Saved!
            </span>
          )}
          <button
            onClick={handleSave}
            disabled={!activeFarm}
            className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 disabled:opacity-50 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save Assessment</span>
          </button>
        </div>
      </div>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Form (2 cols) */}
        <form onSubmit={handleSave} className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 shadow-2xs p-6 space-y-6">
          {/* Metadata Section */}
          <div className="space-y-3">
            <h3 className="font-bold text-gray-900 text-sm border-b border-gray-100 pb-2">
              1. Laboratory & Sampling Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-gray-700 mb-1">Sampling / Test Date</label>
                <input
                  type="date"
                  value={assessmentDate}
                  onChange={(e) => setAssessmentDate(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Testing Laboratory / Source</label>
                <input
                  type="text"
                  value={testSource}
                  onChange={(e) => setTestSource(e.target.value)}
                  placeholder="e.g. ICAR Soil Health Card Lab, Self portable EC meter"
                  className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                />
              </div>
            </div>
          </div>

          {/* Primary Salinity & pH Section */}
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-gray-100 pb-2">
              <h3 className="font-bold text-gray-900 text-sm">
                2. Soil Salinity & Reaction (pH & EC)
              </h3>
              <span className="text-[11px] text-emerald-800 font-semibold bg-emerald-50 px-2 py-0.5 rounded">
                Critical Diagnostic
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-gray-700 mb-1">Soil pH</label>
                <input
                  type="number"
                  step="0.1"
                  min="3.0"
                  max="12.0"
                  value={soilPH}
                  onChange={(e) => setSoilPH(e.target.value)}
                  placeholder="e.g. 7.9"
                  className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                />
                <span className="text-[10px] text-gray-400">Leave blank if untested</span>
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Soil EC Measurement</label>
                <input
                  type="number"
                  step="0.05"
                  min="0.0"
                  value={soilEC}
                  onChange={(e) => setSoilEC(e.target.value)}
                  placeholder="e.g. 3.8"
                  className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                />
                <span className="text-[10px] text-gray-400">Numerical reading</span>
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">EC Measurement Unit</label>
                <select
                  value={ecUnit}
                  onChange={(e) => setEcUnit(e.target.value as ECUnit)}
                  className="w-full p-2 border border-gray-300 rounded-lg text-xs bg-white"
                >
                  <option value="dS/m">dS/m (deciSiemens/m)</option>
                  <option value="mS/cm">mS/cm (milliSiemens/cm)</option>
                  <option value="µS/cm">µS/cm (microSiemens/cm)</option>
                  <option value="mmhos/cm">mmhos/cm</option>
                </select>
                <span className="text-[10px] text-gray-400">1 dS/m = 1 mS/cm = 1000 µS/cm</span>
              </div>
            </div>

            {/* Crucial EC Method Selector */}
            <div>
              <label className="block font-semibold text-gray-700 mb-1">
                EC Extraction Method (Crucial for Agronomic Accuracy)
              </label>
              <select
                value={ecMethod}
                onChange={(e) => setEcMethod(e.target.value as ECMethod)}
                className="w-full p-2 border border-amber-300 bg-amber-50/50 rounded-lg text-xs"
              >
                <option value="1:2.5 soil-water suspension">1:2.5 soil-water suspension (Standard Indian SHC)</option>
                <option value="1:5 soil-water suspension">1:5 soil-water suspension (Common research method)</option>
                <option value="Saturated paste extract (ECe)">Saturated paste extract (ECe) [FAO Gold Standard]</option>
                <option value="Field probe / in-situ">Direct field soil insertion probe</option>
                <option value="Unknown">Unknown method (Caution)</option>
              </select>
              <p className="text-[11px] text-amber-900 mt-1">
                ⚠️ <strong>Methodology Note:</strong> 1:2.5 suspension values dilute salt concentration by ~1.8× compared to saturated paste extract (ECe). Crop salt thresholds are universally calibrated to saturated paste ECe.
              </p>
            </div>
          </div>

          {/* Physical & Nutrient Profile */}
          <div className="space-y-3">
            <h3 className="font-bold text-gray-900 text-sm border-b border-gray-100 pb-2">
              3. Soil Physical Texture & Nutrients
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-gray-700 mb-1">Soil Texture</label>
                <select
                  value={soilTexture}
                  onChange={(e) => setSoilTexture(e.target.value as SoilTexture)}
                  className="w-full p-2 border border-gray-300 rounded-lg text-xs bg-white"
                >
                  <option value="Clay">Clay (Heavy)</option>
                  <option value="Clay Loam">Clay Loam (Paddy ideal)</option>
                  <option value="Loam">Loam</option>
                  <option value="Sandy Loam">Sandy Loam</option>
                  <option value="Silty Clay Loam">Silty Clay Loam</option>
                  <option value="Sand">Sand</option>
                  <option value="Unknown">Unknown / Untested</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Organic Carbon (% OC)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0.0"
                  max="5.0"
                  value={organicCarbonPct}
                  onChange={(e) => setOrganicCarbonPct(e.target.value)}
                  placeholder="e.g. 0.58"
                  className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                />
                <span className="text-[10px] text-gray-400">&gt;0.75% is optimal</span>
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Drainage Condition</label>
                <select
                  value={drainageCondition}
                  onChange={(e) => setDrainageCondition(e.target.value as any)}
                  className="w-full p-2 border border-gray-300 rounded-lg text-xs bg-white"
                >
                  <option value="Well-drained">Well-drained</option>
                  <option value="Moderately drained">Moderately drained</option>
                  <option value="Poorly drained">Poorly drained (Waterlogging risk)</option>
                  <option value="Waterlogged">Perennially Waterlogged</option>
                  <option value="Unknown">Unknown</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Available Nitrogen (kg/ha)</label>
                <input
                  type="number"
                  value={nitrogenKgHa}
                  onChange={(e) => setNitrogenKgHa(e.target.value)}
                  placeholder="e.g. 210"
                  className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Available Phosphorus (kg/ha)</label>
                <input
                  type="number"
                  value={phosphorusKgHa}
                  onChange={(e) => setPhosphorusKgHa(e.target.value)}
                  placeholder="e.g. 14.5"
                  className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Available Potassium (kg/ha)</label>
                <input
                  type="number"
                  value={potassiumKgHa}
                  onChange={(e) => setPotassiumKgHa(e.target.value)}
                  placeholder="e.g. 310"
                  className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                />
              </div>
            </div>
          </div>

          {/* Irrigation Water Quality */}
          <div className="space-y-3">
            <h3 className="font-bold text-gray-900 text-sm border-b border-gray-100 pb-2">
              4. Irrigation Source Water Quality
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-gray-700 mb-1">Water EC (dS/m)</label>
                <input
                  type="number"
                  step="0.05"
                  value={waterEC}
                  onChange={(e) => setWaterEC(e.target.value)}
                  placeholder="e.g. 2.1"
                  className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                />
                <span className="text-[10px] text-gray-400">Directly measured from borewell or canal</span>
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Water Salinity Category</label>
                <select
                  value={waterQualityCategory}
                  onChange={(e) => setWaterQualityCategory(e.target.value as any)}
                  className="w-full p-2 border border-gray-300 rounded-lg text-xs bg-white"
                >
                  <option value="Good (< 0.75 dS/m)">Good (&lt; 0.75 dS/m)</option>
                  <option value="Moderate Saline (0.75 - 2.0 dS/m)">Moderate Saline (0.75 - 2.0 dS/m)</option>
                  <option value="High Saline (2.0 - 4.0 dS/m)">High Saline (2.0 - 4.0 dS/m)</option>
                  <option value="Hazardous (> 4.0 dS/m)">Hazardous (&gt; 4.0 dS/m)</option>
                  <option value="Unknown">Unknown / Not tested</option>
                </select>
              </div>
            </div>
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-1">Field Agronomic Notes</label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Surface efflorescence observed on bund edges after dry periods."
              className="w-full p-2 border border-gray-300 rounded-lg text-xs"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-6 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-xl text-xs shadow-sm cursor-pointer"
            >
              Save SoilSense Record
            </button>
          </div>
        </form>

        {/* Right Diagnostics & Educational Panel (1 col) */}
        <div className="space-y-6">
          {/* Diagnostic Constraints Card */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-2xs p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="font-bold text-gray-900 text-sm">Diagnostic Interpretation</h3>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                evalResults.salinityClass === 'Strongly saline' ? 'bg-red-100 text-red-800' :
                evalResults.salinityClass === 'Moderately saline' ? 'bg-amber-100 text-amber-800' :
                'bg-emerald-100 text-emerald-800'
              }`}>
                {evalResults.salinityClass}
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl space-y-1">
                <span className="text-gray-500 text-[11px] block">Soil Reaction Class</span>
                <strong className="text-gray-900 text-sm">{evalResults.phClass}</strong>
                <p className="text-[11px] text-gray-500">
                  {soilPH ? `pH ${soilPH}` : 'pH not tested'} • Affects micro-nutrient uptake and root membrane charge.
                </p>
              </div>

              {evalResults.identifiedConstraints.length > 0 && (
                <div className="space-y-2">
                  <span className="font-bold text-red-900 block flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5 text-red-600" />
                    <span>Identified Constraints:</span>
                  </span>
                  <div className="space-y-1.5">
                    {evalResults.identifiedConstraints.map((c, i) => (
                      <div key={i} className="p-2.5 rounded-lg bg-red-50 text-red-800 text-[11px] border border-red-100">
                        {c}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {evalResults.missingCriticalTests.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-gray-100">
                  <span className="font-bold text-amber-900 block flex items-center gap-1">
                    <Info className="w-3.5 h-3.5 text-amber-600" />
                    <span>Missing Critical Tests:</span>
                  </span>
                  <ul className="list-disc pl-4 space-y-1 text-gray-600 text-[11px]">
                    {evalResults.missingCriticalTests.map((m, i) => (
                      <li key={i}>{m}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Scientific Educational Box */}
          <div className="bg-emerald-950 text-emerald-100 rounded-2xl p-6 border border-emerald-900 space-y-3 text-xs">
            <div className="flex items-center gap-2 text-emerald-300 font-bold">
              <BookOpen className="w-4 h-4" />
              <span>Agronomic Science Note</span>
            </div>
            <p className="text-slate-300 leading-relaxed text-[11px]">
              <strong>Why Salinity Method Matters:</strong> Visual inspection of salt crumbing or soil photographs cannot diagnose electrical conductivity. Standardized laboratory extraction (saturated paste extract ECe) remains the international benchmark (FAO 29). In heavy coastal delta soils, 1:2.5 dilution under-reports true rhizosphere osmotic tension by up to 2.2×.
            </p>
            <div className="pt-2">
              <button
                onClick={() => navigate('/app/crops')}
                className="w-full py-2 bg-emerald-700 hover:bg-emerald-600 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-1"
              >
                <span>Proceed to CropMatch Suitability →</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
