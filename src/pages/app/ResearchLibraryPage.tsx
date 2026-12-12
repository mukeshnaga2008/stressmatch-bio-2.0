import React, { useState } from 'react';
import {
  BookOpen,
  Search,
  ExternalLink,
  Plus,
  Filter,
  CheckCircle2,
  X,
  FileText
} from 'lucide-react';
import { store } from '../../services/store';
import { ResearchReference } from '../../types';

interface ResearchLibraryPageProps {
  navigate: (path: string) => void;
}

export const ResearchLibraryPage: React.FC<ResearchLibraryPageProps> = ({ navigate }) => {
  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [authors, setAuthors] = useState('');
  const [year, setYear] = useState('2024');
  const [journal, setJournal] = useState('');
  const [doi, setDoi] = useState('');
  const [url, setUrl] = useState('');
  const [crop, setCrop] = useState('Rice (Oryza sativa L.)');
  const [stress, setStress] = useState('Salinity');
  const [findings, setFindings] = useState('');
  const [limitations, setLimitations] = useState('');

  const filteredRefs = store.references.filter((ref) => {
    const q = search.toLowerCase();
    return (
      ref.title.toLowerCase().includes(q) ||
      ref.authors.toLowerCase().includes(q) ||
      ref.citationShort.toLowerCase().includes(q) ||
      ref.journal.toLowerCase().includes(q) ||
      ref.targetCrop.toLowerCase().includes(q)
    );
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !authors.trim()) return;

    store.addReference({
      citationShort: `${authors.split(',')[0]} et al. (${year})`,
      title: title.trim(),
      authors: authors.trim(),
      journal: journal.trim() || 'Agricultural Journal',
      year: parseInt(year) || 2024,
      doi: doi.trim() || 'N/A',
      url: url.trim() || '#',
      targetCrop: crop.trim(),
      targetStress: stress.trim(),
      candidateStrains: ['User-submitted isolate'],
      keyFindings: findings.trim() || 'Documented plant growth promotion under abiotic stress.',
      studyLimitations: limitations.trim() || 'Specific field verification pending.',
      relevantPagesTablesFigures: 'Manuscript data',
      isPeerReviewed: true,
      isCoreReference: false,
    });

    setShowAddModal(false);
    setTitle('');
    setAuthors('');
    setJournal('');
    setDoi('');
    setUrl('');
    setFindings('');
    setLimitations('');
  };

  return (
    <div className="space-y-6">
      {/* Title Bar */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-gray-900">Research Literature Library</h2>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
              {store.references.length} Peer-Reviewed Citations
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Traceable academic literature anchoring StressMatch Bio’s microbial evaluations and salinity thresholds.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer w-fit"
        >
          <Plus className="w-4 h-4" />
          <span>Add Research Paper</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-2xs">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-gray-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Search publications by author, journal, crop or keyword (e.g. Khan, Frontiers, Rice)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-xs"
          />
        </div>
      </div>

      {/* References Grid */}
      <div className="space-y-4">
        {filteredRefs.map((ref) => (
          <div
            key={ref.id}
            className="bg-white rounded-2xl border border-gray-200 shadow-2xs p-6 space-y-3 hover:border-emerald-300 transition-colors"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-emerald-800 px-2.5 py-1 rounded bg-emerald-50 border border-emerald-200">
                  {ref.citationShort}
                </span>
                {ref.isCoreReference && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-teal-100 text-teal-800">
                    Core Benchmark
                  </span>
                )}
              </div>

              {ref.doi && ref.doi !== 'N/A' && (
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-medium text-teal-700 hover:underline flex items-center gap-1"
                >
                  <span>DOI: {ref.doi}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>

            <h3 className="font-bold text-gray-900 text-base">{ref.title}</h3>

            <p className="text-xs text-gray-500">
              {ref.authors} ({ref.year}) • <em>{ref.journal}</em>
            </p>

            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs text-gray-700 space-y-1">
              <strong className="text-gray-900 block text-[11px]">Key Scientific Findings:</strong>
              <p className="leading-relaxed">{ref.keyFindings}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-600 pt-1">
              <div>
                <span className="font-semibold text-gray-800">Target Context: </span>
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

      {/* Add Reference Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-gray-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto animate-scaleUp">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="font-bold text-gray-900 text-base">Add Research Publication</h3>
              <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAdd} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-gray-700 mb-1">Paper Title *</label>
                <input
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Endophytic colonization of rice under salinity..."
                  className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Authors (e.g. Khan et al.) *</label>
                  <input
                    required
                    value={authors}
                    onChange={(e) => setAuthors(e.target.value)}
                    placeholder="Khan, A. L., et al."
                    className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Year</label>
                  <input
                    type="number"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Journal Name</label>
                  <input
                    value={journal}
                    onChange={(e) => setJournal(e.target.value)}
                    placeholder="e.g. Plant Biology"
                    className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">DOI</label>
                  <input
                    value={doi}
                    onChange={(e) => setDoi(e.target.value)}
                    placeholder="10.1111/..."
                    className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Key Scientific Findings</label>
                <textarea
                  rows={2}
                  value={findings}
                  onChange={(e) => setFindings(e.target.value)}
                  placeholder="Main outcomes, hormonal pathways, biomass changes..."
                  className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Study Limitations</label>
                <input
                  value={limitations}
                  onChange={(e) => setLimitations(e.target.value)}
                  placeholder="e.g. Tested only up to seedling stage in growth chamber."
                  className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                />
              </div>

              <div className="pt-3 border-t border-gray-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-800 text-white rounded-lg font-bold"
                >
                  Save Citation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
