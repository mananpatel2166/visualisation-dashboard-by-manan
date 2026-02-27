import { Bar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

export default function IntensityChart({ data }: { data: any[] }) {
    if (!data || data.length === 0) {
        return <div className="flex items-center justify-center h-full text-slate-400">No data available</div>;
    }

    // Filter out empty sectors and sort by intensity
    const filteredData = data
        .filter(item => item.sector && item.sector.trim() !== '')
        .sort((a, b) => (b.avg_intensity || 0) - (a.avg_intensity || 0));

    const chartData = {
        labels: filteredData.map(item => item.sector),
        datasets: [
            {
                label: 'Average Intensity',
                data: filteredData.map(item => item.avg_intensity || item.intensity || 0),
                backgroundColor: (context: any) => {
                    const chart = context.chart;
                    const { ctx, chartArea } = chart;
                    if (!chartArea) return 'rgba(124, 58, 237, 0.8)';
                    const gradient = ctx.createLinearGradient(0, chartArea.bottom, 0, chartArea.top);
                    gradient.addColorStop(0, 'rgba(124, 58, 237, 0.4)');
                    gradient.addColorStop(1, 'rgba(99, 102, 241, 0.9)');
                    return gradient;
                },
                borderColor: 'rgba(124, 58, 237, 1)',
                borderWidth: 0,
                borderRadius: 8,
                borderSkipped: false,
                barThickness: 40,
                maxBarThickness: 50,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false,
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
                displayColors: false,
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: {
                    color: 'rgba(148, 163, 184, 0.1)',
                    drawBorder: false,
                },
                ticks: {
                    color: '#64748b',
                    font: { size: 11 },
                    padding: 8,
                },
                border: { display: false },
            },
            x: {
                grid: {
                    display: false,
                },
                ticks: {
                    color: '#64748b',
                    font: { size: 11 },
                    maxRotation: 45,
                    minRotation: 45,
                },
                border: { display: false },
            }
        },
        animation: {
            duration: 1000,
            easing: 'easeOutQuart' as const,
        }
    };

    return (
        <div className="h-full">
            {/* Custom Header */}
            <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-md">
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                </div>
                <div>
                    <h3 className="font-bold text-slate-800">Average Intensity by Sector</h3>
                    <p className="text-xs text-slate-500">Top performing sectors by intensity score</p>
                </div>
            </div>
            <div className="h-[calc(100%-70px)]">
                <Bar data={chartData} options={options} />
            </div>
        </div>
    );
}
