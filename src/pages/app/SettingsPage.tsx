import React, { useState } from 'react';
import {
  Settings,
  User,
  Shield,
  Download,
  Trash2,
  Save,
  CheckCircle2,
  Sparkles,
  AlertTriangle,
  Globe,
  Coins
} from 'lucide-react';
import { store } from '../../services/store';
import { UserRole } from '../../types';

interface SettingsPageProps {
  navigate: (path: string) => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({ navigate }) => {
  const user = store.currentUser;

  const [name, setName] = useState(user?.name || '');
  const [role, setRole] = useState<UserRole>(user?.role || 'Farmer');
  const [organization, setOrganization] = useState(user?.organization || '');
  const [language, setLanguage] = useState(user?.preferredLanguage || 'en');
  const [unit, setUnit] = useState(user?.defaultUnit || 'acre');
  const [currency, setCurrency] = useState(user?.defaultCurrency || 'INR');
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    store.updateProfile({
      name,
      role,
      organization,
      preferredLanguage: language,
      defaultUnit: unit as any,
      defaultCurrency: currency as any,
    });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleExportJson = () => {
    const jsonStr = store.exportAllDataJson();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `stressmatch_bio_backup_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDeleteAccount = () => {
    localStorage.clear();
    window.location.reload();
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Title Bar */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-2xs flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Profile & Regional Settings</h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Manage your personal profile, unit preferences, data backups, and demo session state.
          </p>
        </div>

        {saveSuccess && (
          <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4" /> Preferences Saved!
          </span>
        )}
      </div>

      {/* Profile Form */}
      <form onSubmit={handleSave} className="bg-white rounded-2xl border border-gray-200 shadow-2xs p-6 space-y-6">
        <div className="space-y-3">
          <h3 className="font-bold text-gray-900 text-sm border-b border-gray-100 pb-2 flex items-center gap-2">
            <User className="w-4 h-4 text-emerald-800" />
            <span>Personal Information</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-semibold text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-2.5 border border-gray-300 rounded-lg text-xs"
              />
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-1">Registered Email</label>
              <input
                type="text"
                disabled
                value={user?.email || 'demo@vitalsync.org'}
                className="w-full p-2.5 border border-gray-200 bg-gray-50 text-gray-500 rounded-lg text-xs cursor-not-allowed"
              />
              <span className="text-[10px] text-gray-400">Email is tied to your account identity.</span>
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-1">Primary Role / Stakeholder Type</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as UserRole)}
                className="w-full p-2.5 border border-gray-300 rounded-lg text-xs bg-white"
              >
                <option value="Farmer">Farmer / Farm Manager</option>
                <option value="Researcher">Microbiology / Plant Science Researcher</option>
                <option value="Student">Agricultural Student</option>
                <option value="Agronomist">Agronomist / Consultant</option>
                <option value="Other">Other Agricultural Professional</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-1">Affiliated Organization / Institution</label>
              <input
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="e.g. VITALSYNC Agrigenomics Lab"
                className="w-full p-2.5 border border-gray-300 rounded-lg text-xs"
              />
            </div>
          </div>
        </div>

        {/* Regional & Measurement Defaults */}
        <div className="space-y-3">
          <h3 className="font-bold text-gray-900 text-sm border-b border-gray-100 pb-2 flex items-center gap-2">
            <Globe className="w-4 h-4 text-teal-800" />
            <span>Measurement Units & Regional Localization</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block font-semibold text-gray-700 mb-1">Default Acreage Unit</label>
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value as any)}
                className="w-full p-2.5 border border-gray-300 rounded-lg text-xs bg-white"
              >
                <option value="acre">Acres (Standard)</option>
                <option value="hectare">Hectares (Metric ha)</option>
                <option value="sq_meter">Square Metres (m²)</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-1">Default Currency</label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as any)}
                className="w-full p-2.5 border border-gray-300 rounded-lg text-xs bg-white"
              >
                <option value="INR">₹ INR (Indian Rupee)</option>
                <option value="USD">$ USD (US Dollar)</option>
                <option value="EUR">€ EUR (Euro)</option>
                <option value="GBP">£ GBP (British Pound)</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-1">Interface Language</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full p-2.5 border border-gray-300 rounded-lg text-xs bg-white"
              >
                <option value="en">English (Complete)</option>
                <option value="ta" disabled>தமிழ் (Tamil - Scheduled in V2.1)</option>
              </select>
            </div>
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            className="px-6 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-xl text-xs shadow-sm cursor-pointer"
          >
            Save Preferences
          </button>
        </div>
      </form>

      {/* Data Management & Demo Controls */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-2xs p-6 space-y-4">
        <h3 className="font-bold text-gray-900 text-sm border-b border-gray-100 pb-2">
          Data Portability & Demonstration State
        </h3>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs p-3.5 bg-slate-50 rounded-xl border border-slate-200">
          <div>
            <strong className="text-gray-900 block">Export All Data (JSON Dossier)</strong>
            <p className="text-gray-500 text-[11px]">
              Download full backup including farms, soil tests, crop budgets, and validation plans.
            </p>
          </div>
          <button
            type="button"
            onClick={handleExportJson}
            className="px-4 py-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-800 font-semibold rounded-lg text-xs flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download Backup</span>
          </button>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs p-3.5 bg-teal-50 rounded-xl border border-teal-200 text-teal-900">
          <div>
            <strong className="text-teal-950 block flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-teal-600" /> Reset Demo Dataset
            </strong>
            <p className="text-teal-800/90 text-[11px]">
              Restore the seeded Cauvery Delta rice salinity demonstration dataset and literature citations.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              store.resetDemoData();
              alert('Demo dataset has been reset to default state.');
            }}
            className="px-4 py-2 bg-teal-800 hover:bg-teal-900 text-white font-bold rounded-lg text-xs shrink-0 cursor-pointer"
          >
            Reset Demo Data
          </button>
        </div>

        {/* Destructive Zone */}
        <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs">
          <div>
            <span className="font-bold text-red-900 block">Danger Zone: Purge Account Data</span>
            <p className="text-[11px] text-gray-500">Permanently clears local session and saved farm profiles.</p>
          </div>
          <button
            type="button"
            onClick={() => setShowDeleteConfirm(true)}
            className="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-700 font-bold rounded-lg text-xs border border-red-200"
          >
            Clear All Data
          </button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 bg-gray-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl space-y-4">
            <h3 className="font-bold text-gray-900 text-base flex items-center gap-1.5 text-red-700">
              <AlertTriangle className="w-5 h-5" /> Clear All Local Data?
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              This will permanently delete all registered farms, soil assessments, custom microbial entries, and generated reports from your browser.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="px-3 py-1.5 bg-gray-100 text-gray-700 font-semibold rounded-lg text-xs"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteAccount}
                className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg text-xs"
              >
                Yes, Purge Everything
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
