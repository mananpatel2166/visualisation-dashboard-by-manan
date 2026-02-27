export default function DataTable({ data }: { data: any[] }) {
    if (!data || data.length === 0) {
        return (
            <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 border border-slate-100 p-12 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-slate-100 flex items-center justify-center">
                    <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                    </svg>
                </div>
                <p className="text-slate-500 font-medium">No data available</p>
                <p className="text-slate-400 text-sm mt-1">Try adjusting your filters</p>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 border border-slate-100 overflow-hidden">
            {/* Header */}
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-md">
                        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                        </svg>
                    </div>
                    <div>
                        <h3 className="font-semibold text-slate-800">Insights Data</h3>
                        <p className="text-xs text-slate-500">Showing {Math.min(50, data.length)} of {data.length} records</p>
                    </div>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-sm font-medium text-slate-700 transition">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Export
                </button>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                        <tr>
                            <th className="px-6 py-4 font-semibold">Title</th>
                            <th className="px-6 py-4 font-semibold">Sector</th>
                            <th className="px-6 py-4 font-semibold">Topic</th>
                            <th className="px-6 py-4 font-semibold text-center">Intensity</th>
                            <th className="px-6 py-4 font-semibold text-center">Likelihood</th>
                            <th className="px-6 py-4 font-semibold">Region</th>
                            <th className="px-6 py-4 font-semibold">Country</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {data.slice(0, 50).map((row, index) => (
                            <tr key={row.id || index} className="hover:bg-slate-50/50 transition-colors group">
                                <td className="px-6 py-4">
                                    <p className="max-w-xs truncate font-medium text-slate-800 group-hover:text-violet-600 transition-colors" title={row.title}>
                                        {row.title || '—'}
                                    </p>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-slate-600">{row.sector || '—'}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-violet-100 text-violet-700">
                                        {row.topic || 'General'}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-center">
                                    <span className={`inline-flex items-center justify-center w-8 h-8 rounded-lg text-sm font-bold ${row.intensity >= 7 ? 'bg-rose-100 text-rose-700' :
                                            row.intensity >= 4 ? 'bg-amber-100 text-amber-700' :
                                                'bg-emerald-100 text-emerald-700'
                                        }`}>
                                        {row.intensity ?? '—'}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-center">
                                    <span className="text-slate-600 font-medium">{row.likelihood ?? '—'}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-slate-500 text-sm">{row.region || '—'}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-slate-500 text-sm">{row.country || '—'}</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
