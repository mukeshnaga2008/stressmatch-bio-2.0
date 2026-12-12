import React, { useState } from 'react';
import {
  Coins,
  TrendingUp,
  Download,
  Plus,
  Trash2,
  DollarSign,
  Scale,
  ShieldAlert,
  Save,
  CheckCircle2,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { store } from '../../services/store';
import { calculateFinancialScenario } from '../../services/calculations';
import { CostItem } from '../../types';

interface FarmProfitPageProps {
  navigate: (path: string) => void;
}

export const FarmProfitPage: React.FC<FarmProfitPageProps> = ({ navigate }) => {
  const activeFarm = store.getActiveFarm();
  const existingScenario = activeFarm ? store.getFinancialScenarioForFarm(activeFarm.id) : undefined;

  const [cropName, setCropName] = useState(existingScenario?.cropName || 'Rice (Salt-Tolerant Variety)');
  const [cultivatedArea, setCultivatedArea] = useState<number>(activeFarm ? activeFarm.totalArea : 5.0);
  const [areaUnit, setAreaUnit] = useState(activeFarm ? activeFarm.areaUnit : 'acre');
  const [currency, setCurrency] = useState(store.currentUser?.defaultCurrency || 'INR');
  const [expectedYield, setExpectedYield] = useState<number>(existingScenario?.expectedYieldPerUnit || 24.0);
  const [sellingPrice, setSellingPrice] = useState<number>(existingScenario?.sellingPricePerUnit || 2350);
  const [sourceNotes, setSourceNotes] = useState(existingScenario?.sourceAndDateNotes || 'User-provided estimate grounded in 2025-2026 agricultural baselines');

  // Itemized costs list
  const [costItems, setCostItems] = useState<CostItem[]>(
    existingScenario?.costItems || [
      { id: '1', category: 'Seed', label: 'Certified Rice Seed (CSR-27)', amount: 2800, isPerAcre: true },
      { id: '2', category: 'Fertilizer', label: 'Nutrients (Urea, DAP, MOP + Zinc)', amount: 6200, isPerAcre: true },
      { id: '3', category: 'Labour', label: 'Transplanting, Weeding & Bunding', amount: 9500, isPerAcre: true },
      { id: '4', category: 'Irrigation & Energy', label: 'Borewell pump electricity & canal dues', amount: 2400, isPerAcre: true },
      { id: '5', category: 'Machinery', label: 'Tractor puddling & laser leveling', amount: 4500, isPerAcre: true },
      { id: '6', category: 'Crop Protection', label: 'Eco-friendly biocontrol sprays', amount: 2100, isPerAcre: true },
      { id: '7', category: 'Harvesting', label: 'Combine harvester & cartage', amount: 4000, isPerAcre: true },
      { id: '8', category: 'Transport & Market', label: 'Cartage to direct purchase center', amount: 1500, isPerAcre: true },
    ]
  );

  // New cost item inputs
  const [newCategory, setNewCategory] = useState<CostItem['category']>('Other');
  const [newLabel, setNewLabel] = useState('');
  const [newAmount, setNewAmount] = useState('');

  const [saveSuccess, setSaveSuccess] = useState(false);

  // Run calculation
  const calculations = calculateFinancialScenario(
    cultivatedArea,
    areaUnit,
    expectedYield,
    sellingPrice,
    costItems,
    currency
  );

  const handleAddCost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLabel.trim() || !newAmount) return;
    setCostItems([
      ...costItems,
      {
        id: `c-${Date.now()}`,
        category: newCategory,
        label: newLabel.trim(),
        amount: parseFloat(newAmount) || 0,
        isPerAcre: true,
      },
    ]);
    setNewLabel('');
    setNewAmount('');
  };

  const handleRemoveCost = (id: string) => {
    setCostItems(costItems.filter((c) => c.id !== id));
  };

  const handleSaveScenario = () => {
    if (!activeFarm) return;
    store.saveFinancialScenario({
      farmId: activeFarm.id,
      cropName,
      cultivatedArea,
      areaUnit,
      currency,
      expectedYieldPerUnit: expectedYield,
      yieldUnitName: 'quintals',
      sellingPricePerUnit: sellingPrice,
      costItems,
      sourceAndDateNotes: sourceNotes,
      totalHarvest: calculations.totalHarvest,
      totalRevenue: calculations.totalRevenue,
      totalCultivationCost: calculations.totalCultivationCost,
      estimatedNetReturn: calculations.estimatedNetReturn,
      netReturnPerAreaUnit: calculations.netReturnPerAreaUnit,
      breakEvenSellingPrice: calculations.breakEvenSellingPrice,
      breakEvenYield: calculations.breakEvenYield,
      scenarios: calculations.scenarios,
    });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleExportCsv = () => {
    const headers = ['Category', 'Item Description', 'Cost Per Area Unit', 'Total Scaled Cost'];
    const rows = costItems.map((item) => [
      item.category,
      `"${item.label}"`,
      item.amount,
      item.amount * cultivatedArea,
    ]);
    rows.push(['SUMMARY', 'Total Cultivation Cost', '', calculations.totalCultivationCost]);
    rows.push(['SUMMARY', 'Total Gross Revenue', '', calculations.totalRevenue]);
    rows.push(['SUMMARY', 'Estimated Net Return', '', calculations.estimatedNetReturn]);
    rows.push(['SUMMARY', 'Break-even Selling Price', '', calculations.breakEvenSellingPrice.toFixed(2)]);
    rows.push(['SUMMARY', 'Break-even Yield Required', '', calculations.breakEvenYield.toFixed(2)]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `farmprofit_${cropName.replace(/\s+/g, '_')}_budget.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const currencySymbol = currency === 'INR' ? '₹' : currency === 'USD' ? '$' : currency === 'EUR' ? '€' : '£';

  return (
    <div className="space-y-6">
      {/* Title Bar */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-gray-900">FarmProfit Financial Modeling</h2>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-teal-100 text-teal-800">
              {activeFarm ? activeFarm.name : 'Active Farm'}
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Dynamic cost-of-cultivation budgeter with scenario stress-testing and break-even metrics.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {saveSuccess && (
            <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> Saved!
            </span>
          )}
          <button
            onClick={handleExportCsv}
            className="px-3.5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold rounded-xl text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={handleSaveScenario}
            disabled={!activeFarm}
            className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 disabled:opacity-50 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save Scenario</span>
          </button>
        </div>
      </div>

      {/* Primary KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-2xs space-y-1">
          <span className="text-gray-500 text-xs font-medium block">Total Revenue</span>
          <div className="text-xl sm:text-2xl font-bold text-emerald-700">
            {currencySymbol}{calculations.totalRevenue.toLocaleString()}
          </div>
          <span className="text-[11px] text-gray-400 block">
            {calculations.totalHarvest} quintals harvest
          </span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-2xs space-y-1">
          <span className="text-gray-500 text-xs font-medium block">Total Cultivation Cost</span>
          <div className="text-xl sm:text-2xl font-bold text-slate-800">
            {currencySymbol}{calculations.totalCultivationCost.toLocaleString()}
          </div>
          <span className="text-[11px] text-gray-400 block">
            Across {cultivatedArea} {areaUnit}s
          </span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-2xs space-y-1">
          <span className="text-gray-500 text-xs font-medium block">Estimated Net Return</span>
          <div className={`text-xl sm:text-2xl font-bold ${
            calculations.estimatedNetReturn >= 0 ? 'text-teal-700' : 'text-red-600'
          }`}>
            {currencySymbol}{calculations.estimatedNetReturn.toLocaleString()}
          </div>
          <span className="text-[11px] text-gray-400 block">
            {currencySymbol}{Math.round(calculations.netReturnPerAreaUnit).toLocaleString()} / {areaUnit}
          </span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-2xs space-y-1">
          <span className="text-gray-500 text-xs font-medium block">Break-Even Thresholds</span>
          <div className="text-sm font-bold text-gray-800">
            Price: {currencySymbol}{calculations.breakEvenSellingPrice.toFixed(0)}/qtl
          </div>
          <div className="text-xs text-gray-600">
            Yield: {calculations.breakEvenYield.toFixed(1)} qtl/{areaUnit}
          </div>
        </div>
      </div>

      {/* Main Budget Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Form: Assumptions & Itemized Costs (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Base Parameters */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-2xs p-6 space-y-4">
            <h3 className="font-bold text-gray-900 text-sm border-b border-gray-100 pb-2">
              Cultivation & Market Assumptions
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-gray-700 mb-1">Target Crop</label>
                <input
                  type="text"
                  value={cropName}
                  onChange={(e) => setCropName(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Cultivated Area</label>
                <input
                  type="number"
                  step="0.5"
                  min="0.1"
                  value={cultivatedArea}
                  onChange={(e) => setCultivatedArea(parseFloat(e.target.value) || 0)}
                  className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Expected Yield ({areaUnit})</label>
                <input
                  type="number"
                  step="0.5"
                  value={expectedYield}
                  onChange={(e) => setExpectedYield(parseFloat(e.target.value) || 0)}
                  className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                />
                <span className="text-[10px] text-gray-400">Quintals per {areaUnit}</span>
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Selling Price (per qtl)</label>
                <input
                  type="number"
                  step="50"
                  value={sellingPrice}
                  onChange={(e) => setSellingPrice(parseFloat(e.target.value) || 0)}
                  className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                />
                <span className="text-[10px] text-gray-400">Market or MSP benchmark</span>
              </div>
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-1">Source / Basis of Assumptions</label>
              <input
                type="text"
                value={sourceNotes}
                onChange={(e) => setSourceNotes(e.target.value)}
                placeholder="e.g. State Agricultural Dept budget + Local mandi rate"
                className="w-full p-2 border border-gray-300 rounded-lg text-xs"
              />
            </div>
          </div>

          {/* Itemized Costs Table */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-2xs p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-2">
              <h3 className="font-bold text-gray-900 text-sm">
                Itemized Cultivation Costs ({costItems.length})
              </h3>
              <span className="text-xs font-bold text-gray-700">
                Total: {currencySymbol}{calculations.totalCultivationCost.toLocaleString()}
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="bg-slate-50 border-b border-gray-200 text-gray-600">
                    <th className="p-2.5">Category</th>
                    <th className="p-2.5">Item Description</th>
                    <th className="p-2.5">Amount / {areaUnit}</th>
                    <th className="p-2.5">Scaled Total</th>
                    <th className="p-2.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {costItems.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50/50">
                      <td className="p-2.5 font-semibold text-emerald-900">{item.category}</td>
                      <td className="p-2.5 text-gray-800">{item.label}</td>
                      <td className="p-2.5 text-gray-700">{currencySymbol}{item.amount.toLocaleString()}</td>
                      <td className="p-2.5 font-bold text-gray-900">{currencySymbol}{(item.amount * cultivatedArea).toLocaleString()}</td>
                      <td className="p-2.5 text-right">
                        <button
                          onClick={() => handleRemoveCost(item.id)}
                          className="text-gray-400 hover:text-red-600"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Add Custom Cost Form */}
            <form onSubmit={handleAddCost} className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex flex-wrap gap-2 items-center text-xs">
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as any)}
                className="p-1.5 border border-gray-300 rounded text-xs bg-white"
              >
                <option value="Seed">Seed</option>
                <option value="Fertilizer">Fertilizer</option>
                <option value="Labour">Labour</option>
                <option value="Irrigation & Energy">Irrigation & Energy</option>
                <option value="Machinery">Machinery</option>
                <option value="Crop Protection">Crop Protection</option>
                <option value="Harvesting">Harvesting</option>
                <option value="Transport & Market">Transport & Market</option>
                <option value="Land Rent">Land Rent</option>
                <option value="Other">Other / Bio-inoculants</option>
              </select>

              <input
                type="text"
                placeholder="Cost description..."
                value={newLabel}
                onChange={(e) => setNewLabel(e.target.value)}
                className="p-1.5 border border-gray-300 rounded text-xs flex-1 min-w-[140px] bg-white"
              />

              <input
                type="number"
                placeholder={`Amount per ${areaUnit}`}
                value={newAmount}
                onChange={(e) => setNewAmount(e.target.value)}
                className="p-1.5 border border-gray-300 rounded text-xs w-28 bg-white"
              />

              <button
                type="submit"
                className="px-3 py-1.5 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded text-xs flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Cost
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Scenario Stress Testing & Sensitivity (1 col) */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-2xs p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-2">
              <h3 className="font-bold text-gray-900 text-sm">Three Scenario Projections</h3>
              <Scale className="w-4 h-4 text-emerald-700" />
            </div>

            {/* Scenario Cards */}
            <div className="space-y-3">
              {/* Conservative */}
              <div className="p-3.5 rounded-xl bg-orange-50/70 border border-orange-200 text-xs space-y-1">
                <div className="flex items-center justify-between font-bold text-orange-900">
                  <span>Conservative Scenario</span>
                  <ArrowDownRight className="w-4 h-4 text-orange-600" />
                </div>
                <p className="text-[11px] text-orange-800/90">
                  -20% yield, -10% market price, +10% input costs
                </p>
                <div className="pt-1 flex justify-between items-baseline">
                  <span className="text-gray-600 text-[11px]">Net Return:</span>
                  <strong className="text-orange-950 font-bold text-sm">
                    {currencySymbol}{Math.round(calculations.scenarios.conservative.netReturn).toLocaleString()}
                  </strong>
                </div>
              </div>

              {/* Baseline */}
              <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs space-y-1">
                <div className="flex items-center justify-between font-bold text-emerald-900">
                  <span>Baseline Target</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                </div>
                <p className="text-[11px] text-emerald-800/90">
                  Normal season conditions & expected mandi rates
                </p>
                <div className="pt-1 flex justify-between items-baseline">
                  <span className="text-gray-600 text-[11px]">Net Return:</span>
                  <strong className="text-emerald-950 font-bold text-sm">
                    {currencySymbol}{Math.round(calculations.scenarios.baseline.netReturn).toLocaleString()}
                  </strong>
                </div>
              </div>

              {/* Optimistic */}
              <div className="p-3.5 rounded-xl bg-teal-50/70 border border-teal-200 text-xs space-y-1">
                <div className="flex items-center justify-between font-bold text-teal-900">
                  <span>Optimistic Scenario</span>
                  <ArrowUpRight className="w-4 h-4 text-teal-600" />
                </div>
                <p className="text-[11px] text-teal-800/90">
                  +15% yield, +10% price, -5% operational efficiency
                </p>
                <div className="pt-1 flex justify-between items-baseline">
                  <span className="text-gray-600 text-[11px]">Net Return:</span>
                  <strong className="text-teal-950 font-bold text-sm">
                    {currencySymbol}{Math.round(calculations.scenarios.optimistic.netReturn).toLocaleString()}
                  </strong>
                </div>
              </div>
            </div>
          </div>

          {/* Transparent Financial Disclaimer */}
          <div className="p-4 rounded-xl bg-slate-900 text-slate-300 text-xs border border-slate-800 space-y-2">
            <div className="flex items-center gap-1.5 text-amber-400 font-bold">
              <ShieldAlert className="w-4 h-4" />
              <span>Financial Disclaimer</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Financial results are estimates, not guarantees. Actual returns depend on local yields, weather events, input inflation, and market price fluctuations. Bio-inoculant treatments represent variable experimental costs until verified.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
