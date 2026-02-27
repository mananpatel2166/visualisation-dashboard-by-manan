export default function FilterPanel({ filterOptions, currentFilters, onFilterChange }: any) {
    const handleChange = (key: string, value: string) => {
        onFilterChange({ ...currentFilters, [key]: value });
    };

    const filters = [
        { key: 'end_year', label: 'Year', options: filterOptions?.end_years, icon: '📅' },
        { key: 'topic', label: 'Topic', options: filterOptions?.topics, icon: '💡' },
        { key: 'sector', label: 'Sector', options: filterOptions?.sectors, icon: '🏢' },
        { key: 'region', label: 'Region', options: filterOptions?.regions, icon: '🌍' },
        { key: 'pestle', label: 'PESTLE', options: filterOptions?.pestles, icon: '📊' },
        { key: 'source', label: 'Source', options: filterOptions?.sources, icon: '📰' },
        { key: 'country', label: 'Country', options: filterOptions?.countries, icon: '🏳️' },
    ];

    const activeFiltersCount = Object.values(currentFilters || {}).filter(v => v).length;

    return (
        <div className="mb-8 animate-fade-in">
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-slate-200/60 shadow-lg shadow-slate-200/50 p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/30">
                            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                            </svg>
                        </div>
                        <div>
                            <h3 className="font-semibold text-slate-800">Filter Insights</h3>
                            <p className="text-xs text-slate-500">
                                {activeFiltersCount > 0 ? `${activeFiltersCount} filter${activeFiltersCount > 1 ? 's' : ''} active` : 'No filters applied'}
                            </p>
                        </div>
                    </div>

                    {activeFiltersCount > 0 && (
                        <button
                            onClick={() => onFilterChange({})}
                            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-xl transition-all duration-200"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                            Clear All
                        </button>
                    )}
                </div>

                {/* Filter Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
                    {filters.map((filter, index) => (
                        <div key={filter.key} className={`animate-fade-in stagger-${Math.min(index + 1, 4)}`}>
                            <label className="block text-xs font-medium text-slate-500 mb-1.5 ml-1">
                                {filter.label}
                            </label>
                            <select
                                className="select-modern w-full"
                                value={currentFilters?.[filter.key] || ''}
                                onChange={(e) => handleChange(filter.key, e.target.value)}
                            >
                                <option value="">All {filter.label}s</option>
                                {filter.options?.map((opt: any, idx: number) => (
                                    <option key={idx} value={opt}>{opt}</option>
                                ))}
                            </select>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
