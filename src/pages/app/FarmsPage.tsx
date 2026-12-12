import React, { useState } from 'react';
import {
  Tractor,
  Plus,
  MapPin,
  Layers,
  Edit2,
  Trash2,
  Archive,
  Droplets,
  AlertTriangle,
  CheckCircle2,
  ArrowRightLeft,
  X
} from 'lucide-react';
import { store } from '../../services/store';
import { Farm, FarmPlot } from '../../types';
import { convertArea } from '../../services/calculations';

interface FarmsPageProps {
  navigate: (path: string) => void;
}

export const FarmsPage: React.FC<FarmsPageProps> = ({ navigate }) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingFarm, setEditingFarm] = useState<Farm | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [state, setState] = useState('Tamil Nadu');
  const [district, setDistrict] = useState('Nagapattinam');
  const [village, setVillage] = useState('');
  const [totalArea, setTotalArea] = useState('5.0');
  const [areaUnit, setAreaUnit] = useState<'acre' | 'hectare' | 'sq_meter'>('acre');
  const [currentCrop, setCurrentCrop] = useState('Rice (Oryza sativa)');
  const [plannedSeason, setPlannedSeason] = useState('Kharif / Samba');
  const [irrigationType, setIrrigationType] = useState<Farm['irrigationType']>('Borewell/Tubewell');
  const [waterAvailability, setWaterAvailability] = useState<Farm['waterAvailability']>('Moderate');
  const [soilType, setSoilType] = useState('Coastal Alluvial Clay Loam');
  const [knownSalinityConcern, setKnownSalinityConcern] = useState(true);
  const [knownDroughtConcern, setKnownDroughtConcern] = useState(false);
  const [notes, setNotes] = useState('');

  const resetForm = () => {
    setName('');
    setState('Tamil Nadu');
    setDistrict('');
    setVillage('');
    setTotalArea('5.0');
    setAreaUnit('acre');
    setCurrentCrop('Rice (Oryza sativa)');
    setPlannedSeason('Kharif / Samba');
    setIrrigationType('Borewell/Tubewell');
    setWaterAvailability('Moderate');
    setSoilType('');
    setKnownSalinityConcern(false);
    setKnownDroughtConcern(false);
    setNotes('');
    setEditingFarm(null);
  };

  const handleOpenAdd = () => {
    resetForm();
    setShowAddModal(true);
  };

  const handleOpenEdit = (farm: Farm) => {
    setEditingFarm(farm);
    setName(farm.name);
    setState(farm.state);
    setDistrict(farm.district);
    setVillage(farm.village || '');
    setTotalArea(farm.totalArea.toString());
    setAreaUnit(farm.areaUnit);
    setCurrentCrop(farm.currentCrop || '');
    setPlannedSeason(farm.plannedSeason);
    setIrrigationType(farm.irrigationType);
    setWaterAvailability(farm.waterAvailability);
    setSoilType(farm.soilType || '');
    setKnownSalinityConcern(farm.knownSalinityConcern);
    setKnownDroughtConcern(farm.knownDroughtConcern);
    setNotes(farm.notes || '');
    setShowAddModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const farmPayload = {
      name: name.trim(),
      country: 'India',
      state: state.trim() || 'Regional State',
      district: district.trim() || 'Regional District',
      village: village.trim() || undefined,
      totalArea: parseFloat(totalArea) || 1.0,
      areaUnit,
      currentCrop: currentCrop.trim() || undefined,
      plannedSeason,
      irrigationType,
      waterAvailability,
      soilType: soilType.trim() || undefined,
      knownSalinityConcern,
      knownDroughtConcern,
      notes: notes.trim() || undefined,
      plots: editingFarm?.plots || [
        {
          id: `plot-${Date.now()}`,
          plotName: 'Primary Plot A',
          area: parseFloat(totalArea) || 1.0,
          currentCrop: currentCrop.trim() || undefined,
        },
      ],
      isArchived: false,
    };

    if (editingFarm) {
      store.updateFarm(editingFarm.id, farmPayload);
    } else {
      store.addFarm(farmPayload);
    }

    setShowAddModal(false);
    resetForm();
  };

  const handleDelete = (id: string) => {
    store.deleteFarm(id);
    setDeleteConfirmId(null);
  };

  return (
    <div className="space-y-6">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-gray-200 shadow-2xs">
        <div>
          <h2 className="text-xl font-bold text-gray-900">My Farm Parcels</h2>
          <p className="text-xs text-gray-500">
            Register land holdings, track irrigation sources, and attach plot-specific soil tests.
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer w-fit"
        >
          <Plus className="w-4 h-4" />
          <span>Register New Farm</span>
        </button>
      </div>

      {/* Farms List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {store.farms.map((farm) => {
          const isActive = farm.id === store.activeFarmId;
          const soilAssmt = store.getSoilAssessmentForFarm(farm.id);
          const finScenario = store.getFinancialScenarioForFarm(farm.id);

          return (
            <div
              key={farm.id}
              className={`bg-white rounded-2xl border p-6 space-y-4 transition-all shadow-2xs ${
                isActive ? 'border-emerald-700 ring-2 ring-emerald-100' : 'border-gray-200'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-gray-900 text-base">{farm.name}</h3>
                    {isActive && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                        Active Farm
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-gray-500">
                    <MapPin className="w-3.5 h-3.5 text-gray-400" />
                    <span>
                      {farm.village ? `${farm.village}, ` : ''}{farm.district}, {farm.state}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleOpenEdit(farm)}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100"
                    title="Edit Farm"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setDeleteConfirmId(farm.id)}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50"
                    title="Delete Farm"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Area & Plot Breakdown */}
              <div className="grid grid-cols-3 gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200/80 text-xs">
                <div>
                  <span className="text-gray-500 text-[11px] block">Acreage</span>
                  <strong className="text-gray-900">{farm.totalArea} {farm.areaUnit}</strong>
                  <span className="text-[10px] text-gray-400 block">
                    (~{convertArea(farm.totalArea, farm.areaUnit, 'hectare').toFixed(2)} ha)
                  </span>
                </div>
                <div>
                  <span className="text-gray-500 text-[11px] block">Irrigation</span>
                  <strong className="text-gray-900 truncate block">{farm.irrigationType}</strong>
                  <span className="text-[10px] text-gray-500 block">{farm.waterAvailability} supply</span>
                </div>
                <div>
                  <span className="text-gray-500 text-[11px] block">Season</span>
                  <strong className="text-gray-900 truncate block">{farm.plannedSeason}</strong>
                  <span className="text-[10px] text-emerald-700 block truncate">{farm.currentCrop || 'Rice'}</span>
                </div>
              </div>

              {/* Salinity / Drought Concerns */}
              <div className="flex flex-wrap gap-2 text-xs">
                {farm.knownSalinityConcern && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-amber-50 text-amber-800 border border-amber-200 text-[11px] font-medium">
                    <AlertTriangle className="w-3 h-3 text-amber-600" />
                    <span>Salinity Concern Noted</span>
                  </span>
                )}
                {farm.knownDroughtConcern && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-orange-50 text-orange-800 border border-orange-200 text-[11px] font-medium">
                    <Droplets className="w-3 h-3 text-orange-600" />
                    <span>Drought Concern Noted</span>
                  </span>
                )}
                <span className="text-[11px] text-gray-500 py-1">
                  Plots: {farm.plots?.length || 1}
                </span>
              </div>

              {/* Linked Records Summary */}
              <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
                <div className="space-x-3 text-gray-500 text-[11px]">
                  <span>Soil: {soilAssmt ? '✓ Tested' : 'Pending'}</span>
                  <span>Profit: {finScenario ? '✓ Modeled' : 'Pending'}</span>
                </div>

                {!isActive ? (
                  <button
                    onClick={() => store.setActiveFarmId(farm.id)}
                    className="font-bold text-emerald-800 hover:underline"
                  >
                    Set as Active Farm →
                  </button>
                ) : (
                  <span className="text-emerald-700 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Selected</span>
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Delete confirmation modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 bg-gray-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl space-y-4">
            <h3 className="font-bold text-gray-900 text-base">Delete Farm Parcel?</h3>
            <p className="text-xs text-gray-600">
              This action will remove the farm profile and its associated soil and profit records. This action cannot be undone.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-lg text-xs"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteConfirmId)}
                className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg text-xs"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-gray-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto animate-scaleUp">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="font-bold text-gray-900 text-base">
                {editingFarm ? 'Edit Farm Profile' : 'Register New Farm Parcel'}
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <label className="block font-semibold text-gray-700 mb-1">Farm Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Cauvery Coastal Lowland Plot - Field A"
                    className="w-full p-2 border border-gray-300 rounded-lg text-xs focus:ring-1 focus:ring-emerald-700"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">State / Province</label>
                  <input
                    type="text"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    placeholder="e.g. Tamil Nadu"
                    className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">District</label>
                  <input
                    type="text"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    placeholder="e.g. Nagapattinam"
                    className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-semibold text-gray-700 mb-1">Village / Locality (Optional)</label>
                  <input
                    type="text"
                    value={village}
                    onChange={(e) => setVillage(e.target.value)}
                    placeholder="e.g. Keezhavalavu coastal belt"
                    className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Total Land Area *</label>
                  <input
                    type="number"
                    required
                    step="0.1"
                    min="0.1"
                    value={totalArea}
                    onChange={(e) => setTotalArea(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Area Unit</label>
                  <select
                    value={areaUnit}
                    onChange={(e) => setAreaUnit(e.target.value as any)}
                    className="w-full p-2 border border-gray-300 rounded-lg text-xs bg-white"
                  >
                    <option value="acre">Acres</option>
                    <option value="hectare">Hectares</option>
                    <option value="sq_meter">Square Metres</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Planned Season</label>
                  <input
                    type="text"
                    value={plannedSeason}
                    onChange={(e) => setPlannedSeason(e.target.value)}
                    placeholder="e.g. Samba / Thaladi (Late Monsoon)"
                    className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Current / Target Crop</label>
                  <input
                    type="text"
                    value={currentCrop}
                    onChange={(e) => setCurrentCrop(e.target.value)}
                    placeholder="e.g. Rice (Oryza sativa)"
                    className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Irrigation Source</label>
                  <select
                    value={irrigationType}
                    onChange={(e) => setIrrigationType(e.target.value as any)}
                    className="w-full p-2 border border-gray-300 rounded-lg text-xs bg-white"
                  >
                    <option value="Borewell/Tubewell">Borewell / Tubewell</option>
                    <option value="Canal">Canal System</option>
                    <option value="Drip">Drip Irrigation</option>
                    <option value="Tank">Tank / Reservoir</option>
                    <option value="Rainfed">Purely Rainfed</option>
                    <option value="Other">Other</option>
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
              </div>

              {/* Stress concerns flags */}
              <div className="pt-2 border-t border-gray-100 space-y-2">
                <span className="block font-semibold text-gray-700">Environmental Observations</span>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={knownSalinityConcern}
                      onChange={(e) => setKnownSalinityConcern(e.target.checked)}
                      className="rounded text-emerald-700"
                    />
                    <span>Known Salinity Concern</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={knownDroughtConcern}
                      onChange={(e) => setKnownDroughtConcern(e.target.checked)}
                      className="rounded text-emerald-700"
                    />
                    <span>Known Drought / Water Scarcity Concern</span>
                  </label>
                </div>
                <p className="text-[11px] text-gray-400 italic">
                  *Do not assume soil is saline from appearance alone. Always confirm via SoilSense electrical conductivity measurements.
                </p>
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Additional Notes</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Coastal belt subject to periodic groundwater saltwater intrusion during dry spells."
                  className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                />
              </div>

              <div className="pt-3 border-t border-gray-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-lg text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-lg text-xs shadow-xs"
                >
                  {editingFarm ? 'Update Farm' : 'Save Farm'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
