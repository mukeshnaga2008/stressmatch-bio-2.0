import React, { useState } from 'react';
import {
  Sprout,
  ArrowRight,
  ShieldCheck,
  FlaskConical,
  Wheat,
  Coins,
  Dna,
  Network,
  ClipboardList,
  FileSpreadsheet,
  AlertTriangle,
  ExternalLink,
  ChevronRight,
  Users,
  CheckCircle2,
  Sparkles,
  Layers,
  Leaf,
  Droplets,
  BookOpen
} from 'lucide-react';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { SEED_REFERENCES } from '../../data/seedData';
import { store } from '../../services/store';

interface LandingPageProps {
  navigate: (path: string) => void;
  initialTab?: string;
}

export const LandingPage: React.FC<LandingPageProps> = ({ navigate, initialTab }) => {
  const [selectedSolutionModal, setSelectedSolutionModal] = useState<string | null>(null);
  const [activeWorkflowStep, setActiveWorkflowStep] = useState(1);
  const [editableRoles, setEditableRoles] = useState<{ [key: string]: string }>({
    'MUKESH M': 'Product Architect & Full-Stack Lead',
    'KANISHA M': 'Microbiology Research Data Engineer',
    'MUGIL P S': 'Agronomic Systems & UI/UX Specialist',
  });
  const [isEditingRoles, setIsEditingRoles] = useState(false);

  const handleDemoLaunch = () => {
    store.loginDemoUser();
    navigate('/app/dashboard');
  };

  const solutionModules = [
    {
      id: 'soilsense',
      name: 'SoilSense',
      subtitle: 'Soil & Water Diagnostics',
      icon: FlaskConical,
      color: 'emerald',
      description: 'Structured entry of soil pH, electrical conductivity (EC with method & units), texture, organic carbon, and irrigation water EC with diagnostic constraint detection.',
      details: 'Evaluates salinity risk against standardized saturated paste thresholds (ECe), flags sodium adsorption risks, and identifies missing critical laboratory tests to prevent blind recommendations.',
    },
    {
      id: 'cropmatch',
      name: 'CropMatch',
      subtitle: 'Explainable Suitability Engine',
      icon: Wheat,
      color: 'amber',
      description: 'Rule-based crop comparison analyzing salinity thresholds, water availability, and growing seasons with our primary scientific demonstration in Rice (Oryza sativa).',
      details: 'Calculates yield loss percentages based on verified FAO models. Clearly outlines positive matching factors, risks, and missing measurements rather than producing opaque rankings.',
    },
    {
      id: 'farmprofit',
      name: 'FarmProfit',
      subtitle: 'Acreage & Cultivation Economics',
      icon: Coins,
      color: 'teal',
      description: 'Transparent financial calculator with customizable itemized costs, yield assumptions, break-even selling prices, and Conservative/Baseline/Optimistic scenario modeling.',
      details: 'Automatically scales costs across acreage, hectares, and square meters. Prevents division-by-zero errors and provides sensitivity analysis for fluctuating market prices.',
    },
    {
      id: 'evidence-engine',
      name: 'StressMatch Bio Evidence Engine',
      subtitle: 'Traceable Microbial Screening',
      icon: Dna,
      color: 'indigo',
      description: 'Curated scientific database of plant-growth-promoting microbes with exact strain IDs, experimental designs, stress intensities, and biosafety verification flags.',
      details: 'Features an automated Stress-Mismatch Detector that contrasts candidate study conditions (e.g. in vitro vs greenhouse) against your target farm environment.',
    },
    {
      id: 'consortium-studio',
      name: 'Consortium Design Studio',
      subtitle: 'Biological Synergy & Conflict Matrix',
      icon: Network,
      color: 'purple',
      description: 'Interactive workspace to explore multi-strain combinations, analyze trait complementarity (ACC deaminase, EPS, siderophores), and examine known compatibility evidence.',
      details: 'Distinguishes between directly tested compatible pairings and hypothetical combinations. Automatically generates conflict alerts for potential antimicrobial antagonism.',
    },
    {
      id: 'validation-planner',
      name: 'Validation Planner',
      subtitle: 'Controlled Experiment Architect',
      icon: ClipboardList,
      color: 'blue',
      description: 'Guided protocol creator for rice under salinity stress, incorporating unstressed controls, stressed controls, biological replicates, and sampling schedules.',
      details: 'Generates structured data recording tables, statistical analysis methodologies (ANOVA with Tukey HSD), and a rigorous laboratory biosafety checklist for expert review.',
    },
    {
      id: 'unified-report',
      name: 'Unified Decision Report',
      subtitle: 'Comprehensive Agronomic Dossier',
      icon: FileSpreadsheet,
      color: 'rose',
      description: 'Connects farm acreage, soil constraints, crop comparisons, financial scenarios, microbial evidence, and validation plans into a downloadable and print-ready dossier.',
      details: 'Provides a prioritized next-action sequence answering "What to do next" with clear differentiation between verified data and user assumptions.',
    },
  ];

  const workflowSteps = [
    {
      step: 1,
      title: 'Enter Farm & Land Profile',
      desc: 'Define land acreage, location, planned season, and irrigation access.',
      icon: Sprout,
    },
    {
      step: 2,
      title: 'Assess Soil & Water Constraints',
      desc: 'Record soil pH, EC (with method), texture, NPK, and irrigation water EC.',
      icon: FlaskConical,
    },
    {
      step: 3,
      title: 'Compare Crops & Model Profit',
      desc: 'Screen rice and alternate crops against salinity thresholds and run scenario budgets.',
      icon: Wheat,
    },
    {
      step: 4,
      title: 'Screen Microbes & Design Consortium',
      desc: 'Evaluate traceable strains, flag stress mismatches, and identify complementary traits.',
      icon: Dna,
    },
    {
      step: 5,
      title: 'Generate Plan & Unified Dossier',
      desc: 'Export a rigorous experimental validation protocol and unified decision report.',
      icon: FileSpreadsheet,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar currentPath="/" navigate={navigate} />

      {/* 4.2 Hero Section */}
      <section className="relative overflow-hidden bg-linear-to-b from-emerald-950 via-slate-900 to-slate-900 text-white pt-16 pb-24 border-b border-emerald-900/40">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            {/* Introductory Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-900/60 border border-emerald-700/60 text-emerald-300 text-xs font-semibold backdrop-blur-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>An agricultural biotechnology decision-support platform by Team VITALSYNC</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Turn Stressed Soil Into <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-300 via-teal-200 to-emerald-400">
                Smarter Farming Decisions.
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Connect soil assessment, crop suitability, farm economics and evidence-based microbial screening in one transparent decision-support platform.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => navigate('/signup')}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold text-white bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-900/50 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => navigate('/solution')}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-semibold text-slate-200 bg-slate-800/90 hover:bg-slate-700 border border-slate-700 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>Explore Our Solution</span>
              </button>

              <button
                onClick={handleDemoLaunch}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-semibold text-teal-300 bg-teal-950/80 hover:bg-teal-900/90 border border-teal-700/80 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-teal-400" />
                <span>Explore Demo (Instant)</span>
              </button>
            </div>

            <p className="text-xs text-slate-400 italic pt-1">
              *StressMatch Bio 2.0 does not guarantee crop yield, profit, or stress resistance. All microbial consortium hypotheses require formal laboratory and greenhouse validation.
            </p>
          </div>

          {/* Interactive Biological-to-Decision Architecture Diagram */}
          <div className="mt-14 max-w-5xl mx-auto p-6 rounded-2xl bg-slate-800/80 border border-slate-700/80 shadow-2xl backdrop-blur-md">
            <div className="text-center mb-5">
              <span className="text-xs uppercase tracking-wider font-bold text-emerald-400">Connected System Flow</span>
              <h3 className="text-lg font-bold text-white mt-1">From Root-Zone Biology to Economic Farm Decisions</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-3 relative">
              {/* Node 1 */}
              <div className="p-4 rounded-xl bg-slate-900/90 border border-amber-900/40 text-center space-y-2">
                <div className="w-10 h-10 mx-auto rounded-lg bg-amber-950/70 border border-amber-700/50 flex items-center justify-center text-amber-400">
                  <FlaskConical className="w-5 h-5" />
                </div>
                <div className="font-bold text-sm text-amber-200">1. Stressed Soil</div>
                <p className="text-[11px] text-slate-400">Salinity (ECe), alkalinity (pH), low organic carbon & irrigation water salts</p>
              </div>

              {/* Node 2 */}
              <div className="p-4 rounded-xl bg-slate-900/90 border border-emerald-900/40 text-center space-y-2">
                <div className="w-10 h-10 mx-auto rounded-lg bg-emerald-950/70 border border-emerald-700/50 flex items-center justify-center text-emerald-400">
                  <Leaf className="w-5 h-5" />
                </div>
                <div className="font-bold text-sm text-emerald-200">2. Plant Roots</div>
                <p className="text-[11px] text-slate-400">Rice (*Oryza sativa*) root elongation, ethylene surge & Na+/K+ disruption</p>
              </div>

              {/* Node 3 */}
              <div className="p-4 rounded-xl bg-slate-900/90 border border-teal-900/40 text-center space-y-2">
                <div className="w-10 h-10 mx-auto rounded-lg bg-teal-950/70 border border-teal-700/50 flex items-center justify-center text-teal-400">
                  <Dna className="w-5 h-5" />
                </div>
                <div className="font-bold text-sm text-teal-200">3. Beneficial Microbes</div>
                <p className="text-[11px] text-slate-400">Traceable PGPR: ACC deaminase, EPS biofilm, auxin & phosphate solubilization</p>
              </div>

              {/* Node 4 */}
              <div className="p-4 rounded-xl bg-slate-900/90 border border-blue-900/40 text-center space-y-2">
                <div className="w-10 h-10 mx-auto rounded-lg bg-blue-950/70 border border-blue-700/50 flex items-center justify-center text-blue-400">
                  <Wheat className="w-5 h-5" />
                </div>
                <div className="font-bold text-sm text-blue-200">4. Crop Suitability</div>
                <p className="text-[11px] text-slate-400">Salinity threshold models (ECe &gt; 3.0 dS/m), season & water demand</p>
              </div>

              {/* Node 5 */}
              <div className="p-4 rounded-xl bg-slate-900/90 border border-rose-900/40 text-center space-y-2">
                <div className="w-10 h-10 mx-auto rounded-lg bg-rose-950/70 border border-rose-700/50 flex items-center justify-center text-rose-400">
                  <Coins className="w-5 h-5" />
                </div>
                <div className="font-bold text-sm text-rose-200">5. Farm Economics</div>
                <p className="text-[11px] text-slate-400">Yield expectations, break-even price, itemized costs & net return modeling</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4.3 Problem Section */}
      <section className="py-20 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
            <span className="text-xs font-bold text-emerald-700 tracking-wider uppercase bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              The Agricultural Dilemma
            </span>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight sm:text-4xl">
              One farming challenge. Multiple connected decisions.
            </h2>
            <p className="text-gray-600 text-base leading-relaxed">
              When farmland faces environmental stress, farmers and researchers often encounter isolated tools. Crop choice is handled separately from soil analysis, farm budgets rarely model salinity yield penalties, and microbial research remains buried in complex scientific journals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-200/80 text-amber-900 flex items-center justify-center font-bold">1</div>
              <h3 className="font-bold text-gray-900 text-lg">Soil Salinity & Drought Risk</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Salinity and water scarcity reduce plant cell turgor and trigger toxic ethylene surges, but soil test methods (e.g. 1:2.5 suspension vs ECe) are frequently confused.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-200/80 text-emerald-900 flex items-center justify-center font-bold">2</div>
              <h3 className="font-bold text-gray-900 text-lg">Crop Suitability Uncertainty</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Recommending crops based solely on soil color or generalized regional averages ignores specific crop tolerance thresholds and seasonal water availability.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-teal-50/70 border border-teal-200/80 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-teal-200/80 text-teal-900 flex items-center justify-center font-bold">3</div>
              <h3 className="font-bold text-gray-900 text-lg">Financial Uncertainty</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Farmers invest high input costs into fertilizers and seeds without calculating break-even prices or accounting for stress-induced yield reductions.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-rose-50/70 border border-rose-200/80 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-rose-200/80 text-rose-900 flex items-center justify-center font-bold">4</div>
              <h3 className="font-bold text-gray-900 text-lg">Inconsistent Microbial Performance</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Bio-fertilizers often fail in the field because laboratory strains are deployed without verifying target stress compatibility, biological antagonism, or biosafety.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4.4 Our Solution Section */}
      <section id="solution" className="py-20 bg-slate-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
            <span className="text-xs font-bold text-teal-700 tracking-wider uppercase bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
              The Architecture
            </span>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight sm:text-4xl">
              A connected path from soil assessment to scientific validation.
            </h2>
            <p className="text-gray-600 text-base">
              Seven integrated modules designed to provide explainable answers at each stage of the farming and research cycle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {solutionModules.map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.id}
                  className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center border border-emerald-100">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">{mod.subtitle}</span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">{mod.name}</h3>
                    <p className="text-xs text-gray-600 leading-relaxed">{mod.description}</p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-gray-100 flex items-center justify-between">
                    <button
                      onClick={() => setSelectedSolutionModal(mod.id)}
                      className="text-xs font-bold text-emerald-800 hover:text-emerald-900 flex items-center gap-1 cursor-pointer"
                    >
                      <span>Learn More</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={handleDemoLaunch}
                      className="text-[11px] font-medium text-gray-500 hover:text-emerald-700"
                    >
                      Try in App →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Solution Detail Modal */}
      {selectedSolutionModal && (
        <div className="fixed inset-0 z-50 bg-gray-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 animate-scaleUp">
            {(() => {
              const mod = solutionModules.find((m) => m.id === selectedSolutionModal);
              if (!mod) return null;
              const Icon = mod.icon;
              return (
                <>
                  <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center border border-emerald-200">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-gray-900">{mod.name}</h3>
                        <p className="text-xs text-emerald-700 font-medium">{mod.subtitle}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedSolutionModal(null)}
                      className="text-gray-400 hover:text-gray-600 text-lg font-bold"
                    >
                      ✕
                    </button>
                  </div>
                  <div className="space-y-3 text-xs text-gray-700 leading-relaxed">
                    <p className="font-medium text-gray-900">{mod.description}</p>
                    <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-gray-600">
                      <strong className="text-gray-900 block mb-1">Detailed Technical Implementation:</strong>
                      {mod.details}
                    </div>
                  </div>
                  <div className="pt-3 border-t border-gray-100 flex items-center justify-end gap-2">
                    <button
                      onClick={() => setSelectedSolutionModal(null)}
                      className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold rounded-lg text-xs"
                    >
                      Close
                    </button>
                    <button
                      onClick={() => {
                        setSelectedSolutionModal(null);
                        handleDemoLaunch();
                      }}
                      className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-semibold rounded-lg text-xs"
                    >
                      Launch in Demo
                    </button>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}

      {/* 4.5 How It Works Section */}
      <section id="how-it-works" className="py-20 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
            <span className="text-xs font-bold text-emerald-700 tracking-wider uppercase bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              Interactive Stepper
            </span>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight sm:text-4xl">
              Five stages to scientific clarity.
            </h2>
            <p className="text-gray-600 text-base">
              Explore how StressMatch Bio 2.0 guides users from raw land inputs to validated experimental outlines.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {/* Horizontal Stepper Indicator */}
            <div className="flex items-center justify-between relative mb-8">
              <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-200 -translate-y-1/2 z-0"></div>
              {workflowSteps.map((step) => {
                const isActive = activeWorkflowStep === step.step;
                const isPassed = activeWorkflowStep > step.step;
                return (
                  <button
                    key={step.step}
                    onClick={() => setActiveWorkflowStep(step.step)}
                    className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all cursor-pointer ${
                      isActive
                        ? 'bg-emerald-800 text-white ring-4 ring-emerald-100 scale-110'
                        : isPassed
                        ? 'bg-emerald-600 text-white'
                        : 'bg-white border-2 border-gray-300 text-gray-500 hover:border-emerald-600'
                    }`}
                  >
                    {step.step}
                  </button>
                );
              })}
            </div>

            {/* Active Step Showcase */}
            {(() => {
              const current = workflowSteps.find((s) => s.step === activeWorkflowStep) || workflowSteps[0];
              const Icon = current.icon;
              return (
                <div className="p-8 rounded-2xl bg-linear-to-br from-emerald-950 to-slate-900 text-white shadow-xl border border-emerald-900/50 flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="space-y-3 text-center md:text-left">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900/80 text-emerald-300 text-xs font-semibold">
                      <span>Stage {current.step} of 5</span>
                    </div>
                    <h3 className="text-2xl font-bold text-white">{current.title}</h3>
                    <p className="text-slate-300 text-sm max-w-lg leading-relaxed">{current.desc}</p>
                  </div>
                  <div className="w-20 h-20 rounded-2xl bg-emerald-800/60 border border-emerald-600/40 flex items-center justify-center shrink-0">
                    <Icon className="w-10 h-10 text-emerald-300" />
                  </div>
                </div>
              );
            })()}

            <div className="flex justify-between mt-6">
              <button
                disabled={activeWorkflowStep === 1}
                onClick={() => setActiveWorkflowStep((prev) => Math.max(1, prev - 1))}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 disabled:opacity-40 cursor-pointer"
              >
                ← Previous Stage
              </button>
              <button
                disabled={activeWorkflowStep === 5}
                onClick={() => setActiveWorkflowStep((prev) => Math.min(5, prev + 1))}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-emerald-800 hover:bg-emerald-900 disabled:opacity-40 cursor-pointer"
              >
                Next Stage →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4.6 Vision & 4.7 Mission Section */}
      <section className="py-20 bg-slate-900 text-white border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Vision */}
            <div className="p-8 rounded-2xl bg-slate-800/70 border border-emerald-900/50 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950 text-emerald-400 text-xs font-semibold border border-emerald-800">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Our Vision</span>
              </div>
              <blockquote className="text-lg text-slate-200 font-medium italic leading-relaxed">
                “To support a future where agricultural decisions are more resilient, transparent and evidence-driven, helping farmers and researchers respond to environmental stress with better information.”
              </blockquote>
              <p className="text-xs text-slate-400">
                Resilience begins with uncompromised scientific truth, acknowledging the boundaries of our knowledge while testing biological hypotheses methodically.
              </p>
            </div>

            {/* Mission */}
            <div className="p-8 rounded-2xl bg-slate-800/70 border border-teal-900/50 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-950 text-teal-400 text-xs font-semibold border border-teal-800">
                <Sprout className="w-3.5 h-3.5" />
                <span>Our Mission</span>
              </div>
              <blockquote className="text-lg text-slate-200 font-medium italic leading-relaxed">
                “To integrate soil intelligence, crop suitability, farm economics and traceable microbial research into an accessible platform that helps users make informed decisions and plan scientific validation.”
              </blockquote>
              <p className="text-xs text-slate-400">
                Eliminating opaque algorithms by exposing every assumption, calculation rule, and literature source directly to the end-user.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4.8 Who Benefits Section */}
      <section className="py-20 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
            <span className="text-xs font-bold text-emerald-700 tracking-wider uppercase bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              User Personas
            </span>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight sm:text-4xl">
              Who benefits from StressMatch Bio 2.0?
            </h2>
            <p className="text-gray-600 text-base">
              Built for diverse agricultural stakeholders without promising unverified crop yields or miraculous profits.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            <div className="p-5 rounded-xl bg-slate-50 border border-gray-200 space-y-2">
              <h3 className="font-bold text-gray-900 text-sm">Farmers & Farm Managers</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Gain structured understanding of soil tests, compare realistic crop choices under salinity, and calculate true break-even yields before sowing.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-slate-50 border border-gray-200 space-y-2">
              <h3 className="font-bold text-gray-900 text-sm">Agricultural Students</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Explore real-world connections between soil chemistry (EC/pH), plant stress physiology, and biological PGPR mechanisms in cereal crops.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-slate-50 border border-gray-200 space-y-2">
              <h3 className="font-bold text-gray-900 text-sm">Microbiology Researchers</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Screen traceable strains, contrast experimental conditions with farm realities using the Stress-Mismatch Detector, and plan structured trials.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-slate-50 border border-gray-200 space-y-2">
              <h3 className="font-bold text-gray-900 text-sm">Agronomists & Consultants</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Provide client farmers with transparent, documented decision reports that substantiate recommendations with peer-reviewed literature.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-slate-50 border border-gray-200 space-y-2">
              <h3 className="font-bold text-gray-900 text-sm">Research Institutions</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Standardize multi-strain consortium hypotheses and generate reproducible validation protocols with ANOVA statistical designs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4.9 Impact Section */}
      <section id="impact" className="py-20 bg-slate-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
            <span className="text-xs font-bold text-teal-700 tracking-wider uppercase bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
              Potential Contributions
            </span>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight sm:text-4xl">
              Intended scientific & agricultural impact.
            </h2>
            <p className="text-gray-600 text-base">
              Clearly labeled as intended or potential benefits, rather than unsubstantiated measured claims.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Structured Soil & Water Assessment', desc: 'Prevents misinterpretation between soil suspension ratios and saturated paste salinity.' },
              { title: 'Transparent Crop Comparisons', desc: 'Highlights missing measurements and evaluates crops against documented salinity thresholds.' },
              { title: 'Informed Cultivation Budgeting', desc: 'Allows scenario testing across acreage sizes to understand financial break-even requirements.' },
              { title: 'Traceable Microbial Evidence', desc: 'Every reported microbial trait is linked to specific strains, DOIs, and experimental designs.' },
              { title: 'Better-Organized Consortium Hypotheses', desc: 'Flags unverified compatibility and biological antagonism risks before laboratory mixing.' },
              { title: 'Clearer Experimental Planning', desc: 'Generates structured treatments, biological replicates, and measurement timelines.' },
            ].map((impact, i) => (
              <div key={i} className="p-5 rounded-xl bg-white border border-gray-200/80 shadow-2xs space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{impact.title}</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">{impact.desc}</p>
                <div className="pt-2 text-[10px] text-gray-400 italic">Potential Intended Impact</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4.10 About VITALSYNC Section */}
      <section id="about" className="py-20 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
            <span className="text-xs font-bold text-emerald-700 tracking-wider uppercase bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              Project Development Team
            </span>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight sm:text-4xl">
              Team VITALSYNC — Team ID 10
            </h2>
            <p className="text-gray-600 text-base">
              Developing StressMatch Bio 2.0 as a proposed agricultural biotechnology decision-support solution.
            </p>
          </div>

          <div className="max-w-3xl mx-auto bg-slate-50 border border-gray-200 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-gray-200 pb-4">
              <div>
                <h3 className="font-bold text-gray-900 text-lg">Team VITALSYNC Members</h3>
                <p className="text-xs text-gray-500">Official registered student team</p>
              </div>
              <button
                onClick={() => setIsEditingRoles(!isEditingRoles)}
                className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
              >
                {isEditingRoles ? 'Done Editing' : 'Edit Member Roles'}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {['MUKESH M', 'KANISHA M', 'MUGIL P S'].map((member) => (
                <div key={member} className="p-4 rounded-xl bg-white border border-gray-200/90 shadow-2xs space-y-2">
                  <div className="w-10 h-10 rounded-full bg-emerald-800 text-white font-bold text-xs flex items-center justify-center">
                    {member.slice(0, 2)}
                  </div>
                  <div className="font-bold text-gray-900 text-sm">{member}</div>
                  {isEditingRoles ? (
                    <input
                      type="text"
                      value={editableRoles[member] || ''}
                      onChange={(e) =>
                        setEditableRoles({ ...editableRoles, [member]: e.target.value })
                      }
                      className="w-full text-xs p-1.5 border border-gray-300 rounded focus:ring-1 focus:ring-emerald-700"
                      placeholder="Add role..."
                    />
                  ) : (
                    <div className="text-xs text-emerald-800 font-medium">
                      {editableRoles[member] || 'Team Contributor'}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs text-emerald-950 space-y-1">
              <strong className="block font-semibold">Integrity Commitment:</strong>
              <p>
                Team member identities are presented factually without fabricated external credentials, fake corporate associations, or unverified claims. Roles can be refined by team members through the profile settings.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4.11 Research & References Section */}
      <section id="references" className="py-20 bg-slate-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
            <span className="text-xs font-bold text-teal-700 tracking-wider uppercase bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
              Scientific Evidence Base
            </span>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight sm:text-4xl">
              Research Foundations & References
            </h2>
            <p className="text-gray-600 text-base">
              Peer-reviewed scientific publications anchoring StressMatch Bio 2.0’s microbial screening and salinity evaluation logic.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            {SEED_REFERENCES.map((ref) => (
              <div
                key={ref.id}
                className="p-6 rounded-2xl bg-white border border-gray-200 shadow-xs hover:border-emerald-300 transition-colors space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="text-xs font-bold text-emerald-800 px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-200 w-fit">
                    {ref.citationShort}
                  </span>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-medium text-teal-700 hover:text-teal-900 flex items-center gap-1 hover:underline"
                  >
                    <span>DOI: {ref.doi}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <h3 className="font-bold text-gray-900 text-base">{ref.title}</h3>

                <p className="text-xs text-gray-500">
                  <strong>Authors:</strong> {ref.authors} ({ref.year}) • <em>{ref.journal}</em>
                </p>

                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-gray-700 space-y-1">
                  <div className="font-semibold text-gray-900">Key Scientific Findings:</div>
                  <p>{ref.keyFindings}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-600 pt-1">
                  <div>
                    <span className="font-semibold text-gray-800">Target Crop & Stress: </span>
                    {ref.targetCrop} | {ref.targetStress}
                  </div>
                  <div>
                    <span className="font-semibold text-gray-800">Study Limitations: </span>
                    {ref.studyLimitations}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer navigate={navigate} />
    </div>
  );
};
