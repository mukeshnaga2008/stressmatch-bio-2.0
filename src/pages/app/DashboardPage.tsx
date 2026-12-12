import React, { useState } from 'react';
import {
  Tractor,
  FlaskConical,
  Wheat,
  Coins,
  Dna,
  FileSpreadsheet,
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  ArrowUpRight,
  TrendingUp,
  ShieldCheck,
  Plus
} from 'lucide-react';
import { store } from '../../services/store';
import { calculateDecisionReadiness } from '../../services/calculations';

interface DashboardPageProps {
  navigate: (path: string) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ navigate }) => {
  const user = store.currentUser;
  const activeFarm = store.getActiveFarm();
  const soilAssessment = activeFarm ? store.getSoilAssessmentForFarm(activeFarm.id) : undefined;
  const financialScenario = activeFarm ? store.getFinancialScenarioForFarm(activeFarm.id) : undefined;

  const totalAcreage = store.farms.reduce((acc, f) => acc + f.totalArea, 0);

  const readiness = calculateDecisionReadiness(
    activeFarm,
    soilAssessment,
    store.crops.length > 0,
    !!financialScenario,
    store.microbialCandidates.length > 0
  );

  return (
    <div className="space-y-6">
      {/* Welcome Panel */}
      <div className="bg-linear-to-r from-emerald-950 via-slate-900 to-slate-900 rounded-2xl p-6 sm:p-8 text-white border border-emerald-900/40 shadow-md relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-3xl space-y-3 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-900/60 text-emerald-300 text-xs font-semibold border border-emerald-700/50">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>VITALSYNC Agricultural Intelligence Suite</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome back, {user?.name || 'Researcher'}
          </h2>

          <p className="text-sm text-slate-300 leading-relaxed">
            Explore your farm conditions, crop options and research-backed microbial evidence.
          </p>

          {/* Primary Quick Action Pills */}
          <div className="pt-3 flex flex-wrap gap-2">
            <button
              onClick={() => navigate('/app/farms')}
              className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer border border-white/10"
            >
              <Tractor className="w-3.5 h-3.5 text-emerald-300" />
              <span>Add a Farm</span>
            </button>

            <button
              onClick={() => navigate('/app/soil')}
              className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer border border-white/10"
            >
              <FlaskConical className="w-3.5 h-3.5 text-amber-300" />
              <span>Assess Soil</span>
            </button>

            <button
              onClick={() => navigate('/app/crops')}
              className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer border border-white/10"
            >
              <Wheat className="w-3.5 h-3.5 text-yellow-300" />
              <span>Compare Crops</span>
            </button>

            <button
              onClick={() => navigate('/app/profit')}
              className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer border border-white/10"
            >
              <Coins className="w-3.5 h-3.5 text-teal-300" />
              <span>Calculate Profit</span>
            </button>

            <button
              onClick={() => navigate('/app/microbial-evidence')}
              className="px-3.5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
            >
              <Dna className="w-3.5 h-3.5 text-emerald-200" />
              <span>Screen Microbes</span>
            </button>

            <button
              onClick={() => navigate('/app/decision-reports')}
              className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer border border-white/10"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-rose-300" />
              <span>Create a Report</span>
            </button>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-2xs space-y-1">
          <div className="text-gray-500 text-xs font-medium flex items-center justify-between">
            <span>Registered Farms</span>
            <Tractor className="w-4 h-4 text-emerald-700" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{store.farms.length}</div>
          <p className="text-[11px] text-gray-400">Total active parcels</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-2xs space-y-1">
          <div className="text-gray-500 text-xs font-medium flex items-center justify-between">
            <span>Total Acreage</span>
            <TrendingUp className="w-4 h-4 text-teal-700" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{totalAcreage.toFixed(1)}</div>
          <p className="text-[11px] text-gray-400">Standard acreage units</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-2xs space-y-1">
          <div className="text-gray-500 text-xs font-medium flex items-center justify-between">
            <span>Soil Assessments</span>
            <FlaskConical className="w-4 h-4 text-amber-700" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{store.soilAssessments.length}</div>
          <p className="text-[11px] text-gray-400">Laboratory & kit logs</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-2xs space-y-1">
          <div className="text-gray-500 text-xs font-medium flex items-center justify-between">
            <span>Candidate Microbes</span>
            <Dna className="w-4 h-4 text-indigo-700" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{store.microbialCandidates.length}</div>
          <p className="text-[11px] text-gray-400">Traceable PGPR strains</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-2xs space-y-1">
          <div className="text-gray-500 text-xs font-medium flex items-center justify-between">
            <span>Validation Plans</span>
            <FileSpreadsheet className="w-4 h-4 text-rose-700" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{store.validationPlans.length}</div>
          <p className="text-[11px] text-gray-400">Structured experiment drafts</p>
        </div>
      </div>

      {/* Two Column Layout: Active Farm Snapshot & Decision Readiness Indicator */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left (2 cols): Active Farm Overview */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 shadow-2xs p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div className="flex items-center gap-2">
              <Tractor className="w-5 h-5 text-emerald-800" />
              <div>
                <h3 className="font-bold text-gray-900 text-base">Active Farm Overview</h3>
                <p className="text-xs text-gray-500">Live operational diagnostic parameters</p>
              </div>
            </div>
            {activeFarm && (
              <button
                onClick={() => navigate('/app/farms')}
                className="text-xs font-semibold text-emerald-800 hover:underline flex items-center gap-1"
              >
                <span>Edit Profile</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {!activeFarm ? (
            <div className="py-12 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-gray-100 text-gray-400 mx-auto flex items-center justify-center">
                <Tractor className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-gray-800 text-sm">No Farm Profile Active</h4>
              <p className="text-xs text-gray-500 max-w-sm mx-auto">
                Create your first farm record to calculate crop suitability and evaluate soil salinity.
              </p>
              <button
                onClick={() => navigate('/app/farms')}
                className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-semibold rounded-lg text-xs"
              >
                + Register First Farm
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200/80 text-xs">
                <div>
                  <span className="text-gray-500 block">Farm Name</span>
                  <strong className="text-gray-900 truncate block">{activeFarm.name}</strong>
                </div>
                <div>
                  <span className="text-gray-500 block">Location</span>
                  <strong className="text-gray-900 truncate block">{activeFarm.district || activeFarm.state}</strong>
                </div>
                <div>
                  <span className="text-gray-500 block">Total Area</span>
                  <strong className="text-gray-900 block">{activeFarm.totalArea} {activeFarm.areaUnit}</strong>
                </div>
                <div>
                  <span className="text-gray-500 block">Planned Crop / Season</span>
                  <strong className="text-gray-900 truncate block">{activeFarm.currentCrop || 'Rice (Target)'}</strong>
                </div>
              </div>

              {/* Linked Soil & Water Metrics */}
              <div>
                <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Soil & Irrigation Status</h4>
                {soilAssessment ? (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    <div className="p-3 rounded-lg border border-gray-200 bg-white">
                      <span className="text-gray-500 block">Soil EC</span>
                      <strong className="text-gray-900 text-base">{soilAssessment.soilEC ?? 'Not Tested'} {soilAssessment.ecUnit}</strong>
                      <span className="text-[10px] text-gray-400 block truncate">{soilAssessment.ecMethod}</span>
                    </div>

                    <div className="p-3 rounded-lg border border-gray-200 bg-white">
                      <span className="text-gray-500 block">Soil pH</span>
                      <strong className="text-gray-900 text-base">{soilAssessment.soilPH ?? 'Not Tested'}</strong>
                      <span className="text-[10px] text-emerald-700 font-semibold block">{soilAssessment.phClass}</span>
                    </div>

                    <div className="p-3 rounded-lg border border-gray-200 bg-white">
                      <span className="text-gray-500 block">Soil Texture</span>
                      <strong className="text-gray-900 text-sm block mt-1">{soilAssessment.soilTexture || 'Unknown'}</strong>
                      <span className="text-[10px] text-gray-400 block">{soilAssessment.drainageCondition}</span>
                    </div>

                    <div className="p-3 rounded-lg border border-gray-200 bg-white">
                      <span className="text-gray-500 block">Water EC</span>
                      <strong className="text-gray-900 text-base">{soilAssessment.waterEC ?? 'Not Tested'} {soilAssessment.waterECUnit}</strong>
                      <span className="text-[10px] text-amber-700 font-semibold block truncate">{soilAssessment.waterQualityCategory}</span>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 text-xs text-amber-900 flex items-center justify-between">
                    <span>No soil assessment recorded yet for this farm.</span>
                    <button
                      onClick={() => navigate('/app/soil')}
                      className="font-bold underline text-amber-950"
                    >
                      Enter Soil Measurements →
                    </button>
                  </div>
                )}
              </div>

              {/* Identified Constraints */}
              {soilAssessment?.identifiedConstraints && soilAssessment.identifiedConstraints.length > 0 && (
                <div className="p-4 rounded-xl bg-red-50/60 border border-red-200 text-xs space-y-1.5">
                  <div className="font-bold text-red-900 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-red-600" />
                    <span>Identified Soil & Water Constraints ({soilAssessment.identifiedConstraints.length})</span>
                  </div>
                  <ul className="list-disc pl-5 space-y-1 text-red-800">
                    {soilAssessment.identifiedConstraints.slice(0, 3).map((c, i) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right (1 col): Decision Readiness Indicator */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-2xs p-6 space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-gray-900 text-base">Decision Readiness</h3>
              <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                readiness.status === 'Ready for a more detailed review'
                  ? 'bg-emerald-100 text-emerald-800'
                  : readiness.status === 'Ready for preliminary comparison'
                  ? 'bg-amber-100 text-amber-800'
                  : 'bg-red-100 text-red-800'
              }`}>
                {readiness.status}
              </span>
            </div>

            <p className="text-xs text-gray-500 leading-snug">
              Transparent indicator determining whether sufficient data has been logged to compare crops and screen microbes.
            </p>

            {/* Progress bar */}
            <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden mt-2">
              <div
                className={`h-full transition-all duration-300 ${
                  readiness.score >= 80 ? 'bg-emerald-600' : readiness.score >= 50 ? 'bg-amber-500' : 'bg-red-500'
                }`}
                style={{ width: `${readiness.score}%` }}
              ></div>
            </div>
            <div className="text-right text-[11px] text-gray-500 font-medium">
              {readiness.score}% Data Completeness
            </div>

            {/* Criteria Checklist */}
            <div className="pt-2 space-y-2 text-xs">
              {readiness.criteriaMet.map((c, i) => (
                <div key={i} className="flex items-center justify-between text-xs py-1 border-b border-gray-100 last:border-none">
                  <span className={c.passed ? 'text-gray-800' : 'text-gray-400'}>{c.label}</span>
                  {c.passed ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  ) : (
                    <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded">Pending</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-gray-100">
            <p className="text-[10px] text-gray-400 italic mb-2">
              *Not an agronomic certification. Indicates data presence for model comparisons.
            </p>
            <button
              onClick={() => navigate('/app/decision-reports')}
              className="w-full py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-lg text-xs transition-colors"
            >
              Generate Unified Decision Dossier →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
