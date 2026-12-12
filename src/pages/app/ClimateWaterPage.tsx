import React, { useState } from 'react';
import {
  CloudSun,
  Droplets,
  AlertTriangle,
  Info,
  Save,
  CheckCircle2,
  Calendar,
  Layers,
  ShieldCheck
} from 'lucide-react';
import { store } from '../../services/store';

interface ClimateWaterPageProps {
  navigate: (path: string) => void;
}

export const ClimateWaterPage: React.FC<ClimateWaterPageProps> = ({ navigate }) => {
  const activeFarm = store.getActiveFarm();

  const [season, setSeason] = useState(activeFarm?.plannedSeason || 'Samba / Thaladi');
  const [rainfallMm, setRainfallMm] = useState('850');
  const [irrigationSource, setIrrigationSource] = useState(activeFarm?.irrigationType || 'Borewell/Tubewell');
  const [waterAvailability, setWaterAvailability] = useState(activeFarm?.waterAvailability || 'Moderate');
  const [irrigationWaterEC, setIrrigationWaterEC] = useState('2.1');
  const [drainageStatus, setDrainageStatus] = useState('Moderately drained');
  const [salinityObserved, setSalinityObserved] = useState(true);
  const [droughtObserved, setDroughtObserved] = useState(false);
  const [sourceAttribution, setSourceAttribution] = useState('User-provided field estimate & Regional IMD agro-advisory');
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSave = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Title Bar */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-gray-900">Climate, Water & Stress Risk</h2>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
              {activeFarm ? activeFarm.name : 'Farm Context'}
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Environmental context, seasonal rainfall expectations, and irrigation water quality parameters.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {saveSuccess && (
            <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> Parameters Saved!
            </span>
          )}
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save Environmental Data</span>
          </button>
        </div>
      </div>

      {/* Transparency Banner */}
      <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center gap-2.5">
        <Info className="w-4 h-4 text-amber-700 shrink-0" />
        <p>
          <span className="font-bold">Data Provenance:</span> Live meteorological satellite API is not configured. All weather, rainfall, and irrigation parameters represent <strong>User-Provided Assumptions</strong> and historical regional estimates.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Environmental Factors Form (2 cols) */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 shadow-2xs p-6 space-y-6">
          <div className="space-y-3">
            <h3 className="font-bold text-gray-900 text-sm border-b border-gray-100 pb-2">
              1. Seasonal & Atmospheric Conditions
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-gray-700 mb-1">Target Growing Season</label>
                <input
                  type="text"
                  value={season}
                  onChange={(e) => setSeason(e.target.value)}
                  placeholder="e.g. Kharif / Samba / Thaladi"
                  className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Estimated Seasonal Rainfall (mm)</label>
                <input
                  type="number"
                  value={rainfallMm}
                  onChange={(e) => setRainfallMm(e.target.value)}
                  placeholder="e.g. 850"
                  className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                />
                <span className="text-[10px] text-gray-400">Total anticipated precipitation</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-bold text-gray-900 text-sm border-b border-gray-100 pb-2">
              2. Hydrological & Irrigation Resources
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-gray-700 mb-1">Primary Water Source</label>
                <select
                  value={irrigationSource}
                  onChange={(e) => setIrrigationSource(e.target.value as any)}
                  className="w-full p-2 border border-gray-300 rounded-lg text-xs bg-white"
                >
                  <option value="Borewell/Tubewell">Borewell / Tubewell</option>
                  <option value="Canal">Canal Irrigation</option>
                  <option value="Drip">Drip Network</option>
                  <option value="Tank">Tank / Pond</option>
                  <option value="Rainfed">Purely Rainfed</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Water Availability</label>
                <select
                  value={waterAvailability}
                  onChange={(e) => setWaterAvailability(e.target.value as any)}
                  className="w-full p-2 border border-gray-300 rounded-lg text-xs bg-white"
                >
                  <option value="Abundant">Abundant (Year-round)</option>
                  <option value="Moderate">Moderate</option>
                  <option value="Seasonal">Seasonal Fluctuation</option>
                  <option value="Scarce">Scarce / Deficit</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Water EC (dS/m)</label>
                <input
                  type="number"
                  step="0.1"
                  value={irrigationWaterEC}
                  onChange={(e) => setIrrigationWaterEC(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                />
                <span className="text-[10px] text-gray-400">&gt;2.0 dS/m indicates high salinity</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-bold text-gray-900 text-sm border-b border-gray-100 pb-2">
              3. Drainage & Stress Risk Observations
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-gray-700 mb-1">Field Drainage Gradient</label>
                <select
                  value={drainageStatus}
                  onChange={(e) => setDrainageStatus(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg text-xs bg-white"
                >
                  <option value="Well-drained">Well-drained (No standing water)</option>
                  <option value="Moderately drained">Moderately drained</option>
                  <option value="Poorly drained">Poorly drained (Waterlogging prone)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Data Source Attribution</label>
                <input
                  type="text"
                  value={sourceAttribution}
                  onChange={(e) => setSourceAttribution(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                />
              </div>
            </div>

            <div className="flex gap-6 pt-2 text-xs">
              <label className="flex items-center gap-2 cursor-pointer font-medium text-gray-800">
                <input
                  type="checkbox"
                  checked={salinityObserved}
                  onChange={(e) => setSalinityObserved(e.target.checked)}
                  className="rounded text-emerald-700"
                />
                <span>Active Salinity Stress Identified</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer font-medium text-gray-800">
                <input
                  type="checkbox"
                  checked={droughtObserved}
                  onChange={(e) => setDroughtObserved(e.target.checked)}
                  className="rounded text-emerald-700"
                />
                <span>Active Drought / Moisture Deficit Identified</span>
              </label>
            </div>
          </div>
        </div>

        {/* Environmental Risk Summary (1 col) */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-2xs p-6 space-y-4">
            <h3 className="font-bold text-gray-900 text-sm border-b border-gray-100 pb-2">
              Environmental Risk Summary
            </h3>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-gray-500 text-[11px] block">Irrigation Salt Loading Risk</span>
                <strong className={`text-sm ${
                  parseFloat(irrigationWaterEC) > 2.0 ? 'text-red-700' : 'text-emerald-700'
                }`}>
                  {parseFloat(irrigationWaterEC) > 2.0 ? 'High Salt Addition Hazard' : 'Acceptable Irrigation Salinity'}
                </strong>
                <p className="text-[11px] text-gray-500">
                  Water EC of {irrigationWaterEC} dS/m continuously deposits soluble cations into the active root profile unless seasonal flood leaching occurs.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-gray-500 text-[11px] block">Drainage Factor</span>
                <strong className="text-sm text-gray-900">{drainageStatus}</strong>
                <p className="text-[11px] text-gray-500">
                  Poor drainage in saline soils traps dissolved sodium ions, elevating root-zone osmotic pressure.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => navigate('/app/decision-reports')}
                className="w-full py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-lg text-xs"
              >
                Incorporate in Decision Report →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
