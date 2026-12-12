import React, { useState } from 'react';
import {
  Menu,
  Bell,
  Tractor,
  User,
  ChevronDown,
  Sparkles,
  HelpCircle,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Info
} from 'lucide-react';
import { store } from '../../services/store';

interface TopBarProps {
  pageTitle: string;
  navigate: (path: string) => void;
  setIsOpenMobile: (open: boolean) => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  pageTitle,
  navigate,
  setIsOpenMobile,
}) => {
  const [showFarmDropdown, setShowFarmDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);

  const activeFarm = store.getActiveFarm();
  const unreadNotifications = store.notifications.filter((n) => !n.isRead);

  const handleSelectFarm = (farmId: string) => {
    store.setActiveFarmId(farmId);
    setShowFarmDropdown(false);
  };

  return (
    <>
      <header className="sticky top-0 z-30 h-18 bg-white border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between shadow-2xs">
        {/* Left: Hamburger & Page Title */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsOpenMobile(true)}
            className="p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 lg:hidden"
            aria-label="Open sidebar menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg sm:text-xl font-bold text-gray-900 tracking-tight">{pageTitle}</h1>
              {store.isDemoMode && (
                <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200">
                  <Sparkles className="w-3 h-3 text-teal-600" /> Demo Dataset
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Farm Selector Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowFarmDropdown(!showFarmDropdown)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-200 bg-gray-50 hover:bg-gray-100 text-xs font-medium text-gray-800 transition-colors cursor-pointer"
            >
              <Tractor className="w-3.5 h-3.5 text-emerald-700" />
              <span className="max-w-[120px] sm:max-w-[180px] truncate font-semibold">
                {activeFarm ? activeFarm.name : 'No Farm Selected'}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
            </button>

            {showFarmDropdown && (
              <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-gray-200 py-2 z-50 animate-fadeIn">
                <div className="px-3 py-1.5 border-b border-gray-100 text-[11px] font-semibold text-gray-500 uppercase tracking-wider">
                  Active Farm Profile
                </div>
                {store.farms.length === 0 ? (
                  <div className="p-3 text-xs text-gray-500 text-center">
                    No registered farms yet.
                  </div>
                ) : (
                  store.farms.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => handleSelectFarm(f.id)}
                      className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between hover:bg-emerald-50 transition-colors ${
                        f.id === store.activeFarmId ? 'bg-emerald-50/80 font-bold text-emerald-900' : 'text-gray-700'
                      }`}
                    >
                      <div className="truncate">
                        <div className="font-medium text-gray-900 truncate">{f.name}</div>
                        <div className="text-[11px] text-gray-500">
                          {f.totalArea} {f.areaUnit} • {f.district || f.state}
                        </div>
                      </div>
                      {f.id === store.activeFarmId && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 ml-2" />
                      )}
                    </button>
                  ))
                )}
                <div className="mt-2 pt-2 border-t border-gray-100 px-3">
                  <button
                    onClick={() => {
                      setShowFarmDropdown(false);
                      navigate('/app/farms');
                    }}
                    className="w-full py-1.5 rounded-lg text-center text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100"
                  >
                    + Manage & Add Farms
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 relative cursor-pointer"
              aria-label="View notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadNotifications.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-amber-500"></span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-xl shadow-xl border border-gray-200 py-2 z-50 animate-fadeIn">
                <div className="px-4 py-2 border-b border-gray-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-900">Task Notifications</span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                    {unreadNotifications.length} active
                  </span>
                </div>
                <div className="max-h-80 overflow-y-auto divide-y divide-gray-100">
                  {store.notifications.length === 0 ? (
                    <div className="p-4 text-center text-xs text-gray-500">
                      No notifications or pending alerts.
                    </div>
                  ) : (
                    store.notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className={`p-3 text-xs transition-colors ${notif.isRead ? 'bg-gray-50/50' : 'bg-white'}`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="font-semibold text-gray-900 flex items-center gap-1.5">
                            {notif.type === 'warning' && <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0" />}
                            {notif.type === 'action_needed' && <AlertTriangle className="w-3.5 h-3.5 text-red-500 shrink-0" />}
                            {notif.type === 'info' && <Info className="w-3.5 h-3.5 text-blue-500 shrink-0" />}
                            <span>{notif.title}</span>
                          </div>
                          {!notif.isRead && (
                            <button
                              onClick={() => store.markNotificationRead(notif.id)}
                              className="text-[10px] text-emerald-700 hover:underline shrink-0"
                            >
                              Mark read
                            </button>
                          )}
                        </div>
                        <p className="text-gray-600 mt-1 leading-snug">{notif.message}</p>
                        <div className="mt-2 flex items-center justify-between">
                          <button
                            onClick={() => {
                              store.markNotificationRead(notif.id);
                              setShowNotifications(false);
                              navigate(notif.routeLink);
                            }}
                            className="text-[11px] font-semibold text-emerald-800 hover:underline"
                          >
                            Go to Action →
                          </button>
                          <button
                            onClick={() => store.dismissNotification(notif.id)}
                            className="text-[10px] text-gray-400 hover:text-gray-600"
                          >
                            Dismiss
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Help Button */}
          <button
            onClick={() => setShowHelpModal(true)}
            className="p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 cursor-pointer"
            title="Scientific Platform Guidance"
          >
            <HelpCircle className="w-4 h-4" />
          </button>

          {/* User Profile Pill */}
          <div 
            onClick={() => navigate('/app/settings')}
            className="flex items-center gap-2 pl-2 border-l border-gray-200 cursor-pointer hover:opacity-85 transition-opacity"
          >
            <div className="w-8 h-8 rounded-full bg-emerald-800 text-white font-bold text-xs flex items-center justify-center">
              {store.currentUser?.name?.slice(0, 2).toUpperCase() || 'US'}
            </div>
            <div className="hidden md:block text-left">
              <div className="text-xs font-bold text-gray-900 leading-tight">
                {store.currentUser?.name || 'User'}
              </div>
              <div className="text-[10px] text-gray-500">
                {store.currentUser?.role || 'Farmer'}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Help Modal */}
      {showHelpModal && (
        <div className="fixed inset-0 z-50 bg-gray-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl space-y-4 animate-scaleUp">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-emerald-700" />
                <h3 className="text-base font-bold text-gray-900">StressMatch Bio 2.0 User Guidance</h3>
              </div>
              <button
                onClick={() => setShowHelpModal(false)}
                className="text-gray-400 hover:text-gray-600 text-lg font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs text-gray-700 leading-relaxed max-h-96 overflow-y-auto pr-1">
              <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200">
                <h4 className="font-bold text-emerald-900 mb-1">Target Scientific Demonstration</h4>
                <p>
                  Target Crop: <strong>Rice (Oryza sativa L.)</strong> | Target Stress: <strong>Salinity</strong>.
                  The platform allows screening traceable microbial candidates (e.g. <em>B. amyloliquefaciens RWL-1</em> from Khan et al. 2020), examining complementary traits, detecting stress mismatches, and configuring experimental validation protocols.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 mb-1">Workflow Overview</h4>
                <ol className="list-decimal pl-4 space-y-1 text-gray-600">
                  <li><strong>My Farms:</strong> Set up your location, land area, and irrigation source.</li>
                  <li><strong>SoilSense:</strong> Enter laboratory soil EC, pH, texture, and irrigation water EC.</li>
                  <li><strong>CropMatch:</strong> Compare crop suitability against soil salinity thresholds.</li>
                  <li><strong>FarmProfit:</strong> Model cultivation revenues, customizable costs, and break-even metrics.</li>
                  <li><strong>Microbial Evidence:</strong> Review peer-reviewed candidate strains and inspect stress mismatches.</li>
                  <li><strong>Consortium Design:</strong> Formulate candidate combinations with explicit compatibility risk warnings.</li>
                  <li><strong>Validation Planner:</strong> Structure controlled experimental treatments, controls, and schedules.</li>
                  <li><strong>Decision Reports:</strong> Compile unified decision dossiers for expert agronomic review.</li>
                </ol>
              </div>

              <div className="p-3 bg-amber-50 rounded-lg border border-amber-200 text-amber-900">
                <h4 className="font-bold mb-1">Scientific Integrity Rule</h4>
                <p>
                  Untested microbial combinations must remain labeled as <em>"Proposed consortium hypothesis — biological compatibility and plant benefit have not yet been established."</em> Never deploy unvalidated strains directly to field production without expert clearance.
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-gray-100 flex justify-end">
              <button
                onClick={() => setShowHelpModal(false)}
                className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-semibold rounded-lg text-xs"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
