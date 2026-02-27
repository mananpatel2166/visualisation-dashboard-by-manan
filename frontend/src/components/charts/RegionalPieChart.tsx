import { Pie } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

// Vibrant multi-color palette for better differentiation
const COLORS = [
    'rgba(239, 68, 68, 0.85)',   // red
    'rgba(249, 115, 22, 0.85)',  // orange
    'rgba(234, 179, 8, 0.85)',   // yellow
    'rgba(34, 197, 94, 0.85)',   // green
    'rgba(20, 184, 166, 0.85)',  // teal
    'rgba(6, 182, 212, 0.85)',   // cyan
    'rgba(59, 130, 246, 0.85)',  // blue
    'rgba(99, 102, 241, 0.85)',  // indigo
    'rgba(139, 92, 246, 0.85)',  // violet
    'rgba(236, 72, 153, 0.85)',  // pink
];

export default function RegionalPieChart({ data }: { data: any[] }) {
    if (!data || data.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-full text-slate-400">
                <svg className="w-12 h-12 mb-2 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-sm font-medium">No regional data</p>
            </div>
        );
    }

    // Filter empty regions
    const filteredData = data.filter(item => item.region && item.region.trim() !== '');

    const chartData = {
        labels: filteredData.map(item => item.region),
        datasets: [
            {
                data: filteredData.map(item => item.count),
                backgroundColor: COLORS,
                borderColor: '#fff',
                borderWidth: 3,
                hoverBorderWidth: 4,
                hoverOffset: 8,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'right' as const,
                labels: {
                    padding: 15,
                    usePointStyle: true,
                    pointStyle: 'circle',
                    font: { size: 11, family: 'Inter' }
                }
            },
            title: {
                display: false,
            },
            tooltip: {
                backgroundColor: 'rgba(15, 23, 42, 0.9)',
                titleFont: { size: 13, weight: 'bold' as const },
                bodyFont: { size: 12 },
                padding: 12,
                cornerRadius: 10,
            }
        },
        animation: {
            animateRotate: true,
            animateScale: true,
        }
    };

    return (
        <div className="h-full">
            {/* Custom Header */}
            <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-md">
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <div>
                    <h3 className="font-bold text-slate-800">Insights by Region</h3>
                    <p className="text-xs text-slate-500">Geographic distribution</p>
                </div>
            </div>
            <div className="h-[calc(100%-60px)]">
                <Pie data={chartData} options={options} />
            </div>
        </div>
    );
}
