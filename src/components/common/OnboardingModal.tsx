import React, { useState } from 'react';
import { Sprout, CheckCircle2, ChevronRight, X, Sparkles } from 'lucide-react';
import { store } from '../../services/store';
import { UserRole } from '../../types';

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState<UserRole>(store.currentUser?.role || 'Farmer');
  const [language, setLanguage] = useState(store.currentUser?.preferredLanguage || 'en');
  const [location, setLocation] = useState('');
  const [primaryGoal, setPrimaryGoal] = useState<
    'crop_planning' | 'soil_assessment' | 'farm_budgeting' | 'microbial_research' | 'experiment_design'
  >('crop_planning');
  const [farmName, setFarmName] = useState('');
  const [area, setArea] = useState('5.0');
  const [unit, setUnit] = useState<'acre' | 'hectare' | 'sq_meter'>('acre');

  if (!isOpen) return null;

  const handleFinish = (createFarmRecord = true) => {
    store.updateProfile({
      role,
      preferredLanguage: language,
      defaultUnit: unit,
      onboardingCompleted: true,
    });

    if (createFarmRecord && farmName.trim()) {
      store.addFarm({
        name: farmName.trim(),
        country: 'India',
        state: location.trim() || 'Tamil Nadu',
        district: 'Regional District',
        totalArea: parseFloat(area) || 5.0,
        areaUnit: unit,
        plannedSeason: 'Kharif / Monsoon',
        irrigationType: 'Borewell/Tubewell',
        waterAvailability: 'Moderate',
        knownSalinityConcern: primaryGoal === 'soil_assessment' || primaryGoal === 'microbial_research',
        knownDroughtConcern: false,
        plots: [
          {
            id: `plot-${Date.now()}`,
            plotName: 'Main Cultivation Plot',
            area: parseFloat(area) || 5.0,
          },
        ],
      });
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-gray-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-5 animate-scaleUp">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-800 text-white flex items-center justify-center font-bold text-xs">
              <Sprout className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-gray-900">Welcome to StressMatch Bio 2.0</h3>
              <p className="text-[11px] text-gray-500">Quick Configuration Wizard (Step {step} of 2)</p>
            </div>
          </div>
          <button
            onClick={() => handleFinish(false)}
            className="text-gray-400 hover:text-gray-600 text-xs font-semibold"
          >
            Skip for now
          </button>
        </div>

        {/* Step 1: User & Goals */}
        {step === 1 && (
          <div className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-gray-800 mb-1">Your Primary Agricultural / Scientific Role</label>
              <div className="grid grid-cols-2 gap-2">
                {(['Farmer', 'Researcher', 'Student', 'Agronomist', 'Other'] as UserRole[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`py-2 px-3 rounded-lg border text-left transition-all ${
                      role === r
                        ? 'border-emerald-700 bg-emerald-50 text-emerald-900 font-bold'
                        : 'border-gray-200 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block font-semibold text-gray-800 mb-1">General Region or State</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Tamil Nadu, Coastal Delta, Indo-Gangetic Plains"
                className="w-full p-2 border border-gray-300 rounded-lg text-xs"
              />
              <span className="text-[10px] text-gray-400">Exact home address is not required.</span>
            </div>

            <div>
              <label className="block font-semibold text-gray-800 mb-1">Primary Goal on the Platform</label>
              <select
                value={primaryGoal}
                onChange={(e) => setPrimaryGoal(e.target.value as any)}
                className="w-full p-2 border border-gray-300 rounded-lg text-xs bg-white"
              >
                <option value="crop_planning">Crop Suitability & Salinity Matching</option>
                <option value="soil_assessment">Soil EC, pH & Water Diagnostics</option>
                <option value="farm_budgeting">Farm Economics & Profit Calculator</option>
                <option value="microbial_research">Traceable Microbial Candidate Screening</option>
                <option value="experiment_design">Consortium & Validation Plan Design</option>
              </select>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setStep(2)}
                className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-lg text-xs flex items-center gap-1.5"
              >
                <span>Continue to Farm Profile</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Default Farm Setup */}
        {step === 2 && (
          <div className="space-y-4 text-xs">
            <p className="text-gray-600">
              Optionally configure your initial farm or demonstration parcel. You can manage multiple plots later.
            </p>

            <div>
              <label className="block font-semibold text-gray-800 mb-1">Farm / Experimental Parcel Name</label>
              <input
                type="text"
                value={farmName}
                onChange={(e) => setFarmName(e.target.value)}
                placeholder="e.g. Delta Saline Paddy Field A"
                className="w-full p-2 border border-gray-300 rounded-lg text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-gray-800 mb-1">Total Cultivated Area</label>
                <input
                  type="number"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  min="0.1"
                  step="0.5"
                  className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-800 mb-1">Measurement Unit</label>
                <select
                  value={unit}
                  onChange={(e) => setUnit(e.target.value as any)}
                  className="w-full p-2 border border-gray-300 rounded-lg text-xs bg-white"
                >
                  <option value="acre">Acres</option>
                  <option value="hectare">Hectares</option>
                  <option value="sq_meter">Square Metres</option>
                </select>
              </div>
            </div>

            <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
              <button
                onClick={() => setStep(1)}
                className="px-3 py-1.5 text-xs text-gray-600 hover:text-gray-900"
              >
                Back
              </button>
              <div className="flex gap-2">
                <button
                  onClick={() => handleFinish(false)}
                  className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-lg text-xs"
                >
                  Skip Farm Setup
                </button>
                <button
                  onClick={() => handleFinish(true)}
                  className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-lg text-xs"
                >
                  Save & Open Dashboard
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
