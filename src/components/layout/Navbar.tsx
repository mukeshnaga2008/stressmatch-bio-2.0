import React, { useState } from 'react';
import { 
  Sprout, 
  Menu, 
  X, 
  ShieldCheck, 
  ChevronRight,
  BookOpen,
  FlaskConical,
  Sparkles
} from 'lucide-react';
import { store } from '../../services/store';

interface NavbarProps {
  currentPath: string;
  navigate: (path: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, navigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Our Solution', path: '/solution' },
    { label: 'How It Works', path: '/how-it-works' },
    { label: 'Scientific Approach', path: '/scientific-approach' },
    { label: 'Impact', path: '/impact' },
    { label: 'About Us', path: '/about' },
    { label: 'Research & References', path: '/references' },
  ];

  const handleNavClick = (path: string) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  const handleDemoClick = () => {
    store.loginDemoUser();
    navigate('/app/dashboard');
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-emerald-900/10 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Logo & Brand */}
          <div 
            className="flex items-center gap-3 cursor-pointer select-none group"
            onClick={() => handleNavClick('/')}
          >
            <div className="w-10 h-10 rounded-xl bg-linear-to-br from-emerald-800 to-teal-700 flex items-center justify-center text-white shadow-md shadow-emerald-900/20 group-hover:scale-105 transition-transform">
              <Sprout className="w-6 h-6 text-emerald-100" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-xl tracking-tight text-gray-900">StressMatch Bio</span>
                <span className="text-xs font-bold px-1.5 py-0.5 rounded-sm bg-emerald-100 text-emerald-800 border border-emerald-300">2.0</span>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-800">
                <span>By Team VITALSYNC</span>
                <span className="text-gray-300">•</span>
                <span className="text-gray-500">Team ID: 10</span>
              </div>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden xl:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = currentPath === link.path;
              return (
                <button
                  key={link.path}
                  onClick={() => handleNavClick(link.path)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive 
                      ? 'text-emerald-800 bg-emerald-50 font-semibold' 
                      : 'text-gray-600 hover:text-emerald-800 hover:bg-gray-50'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden md:flex items-center gap-2.5">
            <button
              onClick={handleDemoClick}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 hover:bg-teal-100 transition-colors shadow-2xs cursor-pointer"
              title="Explore seeded rice & salinity demo dataset"
            >
              <Sparkles className="w-3.5 h-3.5 text-teal-600" />
              <span>Explore Demo</span>
            </button>

            <button
              onClick={() => handleNavClick('/login')}
              className="px-3.5 py-2 rounded-lg text-sm font-semibold text-gray-700 hover:text-emerald-800 hover:bg-gray-100 transition-colors cursor-pointer"
            >
              Login
            </button>

            <button
              onClick={() => handleNavClick('/signup')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-emerald-800 hover:bg-emerald-900 shadow-sm transition-colors cursor-pointer"
            >
              <span>Get Started</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={handleDemoClick}
              className="px-2 py-1.5 rounded-md text-xs font-semibold bg-teal-50 text-teal-800 border border-teal-200"
            >
              Demo
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white px-4 pt-3 pb-6 space-y-2 shadow-xl animate-fadeIn">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => handleNavClick(link.path)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-base font-medium ${
                  currentPath === link.path
                    ? 'text-emerald-900 bg-emerald-50 font-semibold'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-gray-100 flex flex-col gap-2">
            <button
              onClick={handleDemoClick}
              className="w-full py-2.5 px-4 rounded-lg text-sm font-bold text-center text-teal-800 bg-teal-50 border border-teal-200"
            >
              ✨ Explore Seeded Demo Account
            </button>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                onClick={() => handleNavClick('/login')}
                className="w-full py-2.5 px-4 rounded-lg text-sm font-semibold text-center text-gray-800 bg-gray-100 hover:bg-gray-200"
              >
                Login
              </button>
              <button
                onClick={() => handleNavClick('/signup')}
                className="w-full py-2.5 px-4 rounded-lg text-sm font-semibold text-center text-white bg-emerald-800 hover:bg-emerald-900"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
