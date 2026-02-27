import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import FilterPanel from '@/components/filters/FilterPanel';
import IntensityChart from '@/components/charts/IntensityChart';
import RegionalPieChart from '@/components/charts/RegionalPieChart';
import TopicDoughnutChart from '@/components/charts/TopicDoughnutChart';
import DataTable from '@/components/tables/DataTable';
import { fetchFilters, fetchStatistics, fetchInsights } from '@/services/api';

// SVG Icons for KPI Cards
const Icons = {
  chart: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  ),
  bolt: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  target: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  star: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
    </svg>
  ),
};

export default function Dashboard() {
  const [filters, setFilters] = useState({});
  const [filterOptions, setFilterOptions] = useState<any>({});
  const [stats, setStats] = useState<any>(null);
  const [chartData, setChartData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFilters().then(data => setFilterOptions(data)).catch(console.error);
  }, []);

  useEffect(() => {
    setLoading(true);
    const fetchData = async () => {
      try {
        const [statsData, insightsData] = await Promise.all([
          fetchStatistics(filters),
          fetchInsights(filters)
        ]);
        setStats(statsData);
        setChartData(Array.isArray(insightsData) ? insightsData : insightsData.results || []);
      } catch (error) {
        console.error("Failed to load dashboard data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [filters]);

  const KPICard = ({ title, value, icon, delay }: any) => (
    <div className={`animate-fade-in ${delay} group`}>
      <div className="relative overflow-hidden rounded-2xl p-6 bg-white border border-slate-200 shadow-sm hover:shadow-lg hover:border-violet-200 transition-all duration-300 hover:-translate-y-1">
        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-violet-500/5 to-indigo-500/10 rounded-full -translate-y-8 translate-x-8 group-hover:scale-150 transition-transform duration-500" />
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-violet-500/25">
              {icon}
            </div>
            <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>
          <p className="text-slate-500 text-sm font-medium mb-1">{title}</p>
          <p className="text-3xl font-bold text-slate-800">{value ?? '—'}</p>
        </div>
      </div>
    </div>
  );

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-8 animate-fade-in">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/30">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Executive Overview</h1>
            <p className="text-slate-500">Global Energy & Economic Insights Dashboard</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <FilterPanel
        filterOptions={filterOptions}
        currentFilters={filters}
        onFilterChange={setFilters}
      />

      {loading && !stats ? (
        <div className="flex flex-col items-center justify-center h-64 gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center animate-pulse shadow-lg shadow-violet-500/30">
            <svg className="w-8 h-8 text-white animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </div>
          <p className="text-slate-500 font-medium">Loading insights...</p>
        </div>
      ) : (
        <div className="space-y-8">
          {/* KPI Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <KPICard
              title="Total Insights"
              value={stats?.total_records?.toLocaleString()}
              icon={Icons.chart}
              delay="stagger-1"
            />
            <KPICard
              title="Avg. Intensity"
              value={stats?.avg_intensity?.toFixed(1)}
              icon={Icons.bolt}
              delay="stagger-2"
            />
            <KPICard
              title="Avg. Likelihood"
              value={stats?.avg_likelihood?.toFixed(1)}
              icon={Icons.target}
              delay="stagger-3"
            />
            <KPICard
              title="Avg. Relevance"
              value={stats?.avg_relevance?.toFixed(1)}
              icon={Icons.star}
              delay="stagger-4"
            />
          </div>

          {/* Main Bar Chart */}
          <div className="animate-fade-in">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 hover:shadow-lg hover:border-violet-200 transition-all duration-300">
              <div className="h-[520px]">
                {stats?.by_sector && <IntensityChart data={stats.by_sector} />}
              </div>
            </div>
          </div>

          {/* Two Column Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="animate-fade-in stagger-1">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 hover:shadow-lg hover:border-violet-200 transition-all duration-300">
                <div className="h-[450px]">
                  {stats?.by_topic && <TopicDoughnutChart data={stats.by_topic} />}
                </div>
              </div>
            </div>

            <div className="animate-fade-in stagger-2">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 hover:shadow-lg hover:border-violet-200 transition-all duration-300">
                <div className="h-[450px]">
                  {stats?.by_region && <RegionalPieChart data={stats.by_region} />}
                </div>
              </div>
            </div>
          </div>

          {/* Data Table */}
          <div className="animate-fade-in">
            <DataTable data={chartData} />
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
