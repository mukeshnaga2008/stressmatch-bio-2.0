import React from 'react';
import {
  LayoutDashboard,
  Tractor,
  FlaskConical,
  Wheat,
  Coins,
  Dna,
  Network,
  ClipboardList,
  CloudSun,
  FileSpreadsheet,
  BookOpen,
  Settings,
  LogOut,
  ChevronRight,
  Sparkles,
  Info
} from 'lucide-react';
import { store } from '../../services/store';

interface SidebarProps {
  currentPath: string;
  navigate: (path: string) => void;
  isOpenMobile: boolean;
  setIsOpenMobile: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentPath,
  navigate,
  isOpenMobile,
  setIsOpenMobile,
}) => {
  const menuItems = [
    { label: 'Dashboard', path: '/app/dashboard', icon: LayoutDashboard },
    { label: 'My Farms', path: '/app/farms', icon: Tractor },
    { label: 'SoilSense', path: '/app/soil', icon: FlaskConical, badge: 'Soil & Water' },
    { label: 'CropMatch', path: '/app/crops', icon: Wheat, badge: 'Rice Focus' },
    { label: 'FarmProfit', path: '/app/profit', icon: Coins },
    { label: 'Microbial Evidence', path: '/app/microbial-evidence', icon: Dna, highlight: true },
    { label: 'Consortium Design', path: '/app/consortium', icon: Network },
    { label: 'Validation Planner', path: '/app/validation', icon: ClipboardList },
    { label: 'Climate & Water', path: '/app/environment', icon: CloudSun },
    { label: 'Decision Reports', path: '/app/decision-reports', icon: FileSpreadsheet },
    { label: 'Research Library', path: '/app/research-library', icon: BookOpen },
    { label: 'Profile & Settings', path: '/app/settings', icon: Settings },
  ];

  const handleNav = (path: string) => {
    navigate(path);
    setIsOpenMobile(false);
  };

  const handleLogout = () => {
    store.logout();
    navigate('/');
    setIsOpenMobile(false);
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpenMobile && (
        <div
          className="fixed inset-0 z-40 bg-gray-900/50 backdrop-blur-xs lg:hidden"
          onClick={() => setIsOpenMobile(false)}
        />
      )}

      {/* Sidebar container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800 transition-transform duration-200 ease-in-out lg:translate-x-0 ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand header */}
        <div className="h-18 px-5 flex items-center justify-between border-b border-slate-800">
          <div 
            className="flex items-center gap-2.5 cursor-pointer"
            onClick={() => handleNav('/app/dashboard')}
          >
            <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white font-bold">
              SM
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-white text-base tracking-tight">StressMatch Bio</span>
                <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-emerald-950 text-emerald-400 border border-emerald-800">2.0</span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium">VITALSYNC Decision Engine</p>
            </div>
          </div>
        </div>

        {/* Navigation list */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {menuItems.map((item) => {
            const isActive = currentPath === item.path;
            const Icon = item.icon;
            return (
              <button
                key={item.path}
                onClick={() => handleNav(item.path)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all group cursor-pointer ${
                  isActive
                    ? 'bg-emerald-800/90 text-white font-semibold shadow-xs'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 transition-colors ${
                      isActive ? 'text-emerald-300' : 'text-slate-400 group-hover:text-emerald-400'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`text-[10px] px-1.5 py-0.5 rounded ${
                    isActive ? 'bg-emerald-900 text-emerald-200' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {item.badge}
                  </span>
                )}
                {item.highlight && !item.badge && (
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
                )}
              </button>
            );
          })}
        </div>

        {/* Demo status & Reset box */}
        {store.isDemoMode && (
          <div className="mx-3 mb-3 p-3 rounded-lg bg-teal-950/70 border border-teal-800/80 text-xs">
            <div className="flex items-center gap-1.5 text-teal-300 font-semibold mb-1">
              <Sparkles className="w-3.5 h-3.5 text-teal-400" />
              <span>Demo Dataset Active</span>
            </div>
            <p className="text-[11px] text-teal-400/80 mb-2 leading-tight">
              Pre-seeded with Cauvery Delta rice salinity data & Khan et al. (2020) records.
            </p>
            <button
              onClick={() => {
                store.resetDemoData();
              }}
              className="w-full py-1 px-2 rounded bg-teal-900 hover:bg-teal-800 text-teal-100 text-[11px] font-medium border border-teal-700 transition-colors cursor-pointer"
            >
              Reset Demo Data
            </button>
          </div>
        )}

        {/* Footer logout */}
        <div className="p-3 border-t border-slate-800">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium text-red-400 hover:bg-red-950/40 hover:text-red-300 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
};
