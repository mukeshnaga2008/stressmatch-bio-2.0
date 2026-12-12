import React from 'react';
import { Sprout, ShieldAlert, BookOpen, Users, Compass, ExternalLink } from 'lucide-react';

interface FooterProps {
  navigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ navigate }) => {
  return (
    <footer className="bg-gray-900 text-gray-300 border-t border-gray-800 text-sm">
      {/* Top Banner: Scientific Transparency Warning */}
      <div className="bg-emerald-950/80 border-b border-emerald-900/60 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-start sm:items-center gap-3 text-xs text-emerald-200">
          <ShieldAlert className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5 sm:mt-0" />
          <p className="leading-relaxed">
            <span className="font-semibold text-white">Scientific Transparency Statement:</span> StressMatch Bio 2.0 provides research-grounded decision support and experimental planning. The platform does not guarantee crop yield, financial profit, or microbial persistence. All proposed microbial consortia are unvalidated biological hypotheses requiring prior in vitro antagonism and greenhouse tests before field deployment.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Col 1: Identity & Team */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-700 flex items-center justify-center text-white">
                <Sprout className="w-5 h-5 text-emerald-100" />
              </div>
              <span className="font-bold text-lg text-white tracking-tight">StressMatch Bio 2.0</span>
            </div>
            <p className="text-gray-400 text-xs leading-relaxed max-w-sm">
              An integrated soil-to-profit intelligence and microbial-resilience decision-support platform designed for stressed soils, targeting rice salinity and drought mitigation.
            </p>
            <div className="p-3 rounded-lg bg-gray-800/80 border border-gray-700/80 space-y-1.5 text-xs">
              <div className="flex items-center justify-between text-gray-300">
                <span className="font-semibold text-white flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-emerald-400" /> Team VITALSYNC
                </span>
                <span className="px-2 py-0.5 rounded bg-emerald-900/60 text-emerald-300 font-mono text-[11px] font-bold border border-emerald-700">
                  Team ID: 10
                </span>
              </div>
              <p className="text-gray-400 text-[11px]">
                Members: MUKESH M • KANISHA M • MUGIL P S
              </p>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="text-white font-semibold text-xs tracking-wider uppercase mb-3">Platform Navigation</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => navigate('/')} className="hover:text-emerald-400 transition-colors">Home</button>
              </li>
              <li>
                <button onClick={() => navigate('/solution')} className="hover:text-emerald-400 transition-colors">Our Solution</button>
              </li>
              <li>
                <button onClick={() => navigate('/how-it-works')} className="hover:text-emerald-400 transition-colors">How It Works</button>
              </li>
              <li>
                <button onClick={() => navigate('/scientific-approach')} className="hover:text-emerald-400 transition-colors">Scientific Approach</button>
              </li>
              <li>
                <button onClick={() => navigate('/impact')} className="hover:text-emerald-400 transition-colors">Impact & Benefits</button>
              </li>
              <li>
                <button onClick={() => navigate('/about')} className="hover:text-emerald-400 transition-colors">About Team VITALSYNC</button>
              </li>
            </ul>
          </div>

          {/* Col 3: Research & Foundations */}
          <div>
            <h4 className="text-white font-semibold text-xs tracking-wider uppercase mb-3">Literature & Science</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => navigate('/references')} className="hover:text-emerald-400 transition-colors flex items-center gap-1">
                  <span>Literature Repository</span>
                  <BookOpen className="w-3 h-3 text-emerald-400" />
                </button>
              </li>
              <li>
                <a 
                  href="https://doi.org/10.1111/plb.13124" 
                  target="_blank" 
                  rel="noreferrer"
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1 text-gray-400 hover:underline"
                >
                  <span>Khan et al. (2020)</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </li>
              <li>
                <a 
                  href="https://doi.org/10.3389/fmicb.2020.01216" 
                  target="_blank" 
                  rel="noreferrer"
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1 text-gray-400 hover:underline"
                >
                  <span>Kumar et al. (2020)</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </li>
              <li>
                <a 
                  href="https://hdl.handle.net/20.500.11766/70014" 
                  target="_blank" 
                  rel="noreferrer"
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1 text-gray-400 hover:underline"
                >
                  <span>Kibret et al. (2024)</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Vision & Mission */}
          <div>
            <h4 className="text-white font-semibold text-xs tracking-wider uppercase mb-3">Core Purpose</h4>
            <div className="space-y-3 text-[11px] text-gray-400">
              <div>
                <span className="text-emerald-400 font-semibold block mb-0.5">Vision</span>
                <p>To support resilient, transparent, and evidence-driven agricultural decisions responding to environmental stress.</p>
              </div>
              <div>
                <span className="text-teal-400 font-semibold block mb-0.5">Mission</span>
                <p>To integrate soil intelligence, crop suitability, farm economics, and traceable microbial research into an accessible validation platform.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© 2026 StressMatch Bio 2.0. Developed by Team VITALSYNC (Team ID: 10).</p>
          <div className="flex items-center gap-4 text-xs">
            <button onClick={() => navigate('/about')} className="hover:text-gray-300">Privacy Notice</button>
            <span>•</span>
            <button onClick={() => navigate('/about')} className="hover:text-gray-300">Terms of Use</button>
            <span>•</span>
            <span className="text-emerald-400">Target Demonstration: Rice Salinity Mitigation</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
