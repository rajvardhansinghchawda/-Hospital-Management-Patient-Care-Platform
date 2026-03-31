import React, { useState, useEffect } from 'react';
import { apiFetch } from '../../../utils/auth';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler);

export default function DashboardSection({ hospitalId }) {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await apiFetch(`/api/analytics/hospital/${hospitalId}/`);
        if (res.ok) {
          const data = await res.json();
          setAnalytics(data);
        }
      } catch (e) {
        console.error("Failed to fetch analytics:", e);
      } finally {
        setLoading(false);
      }
    };
    if (hospitalId) fetchAnalytics();
  }, [hospitalId]);

  // Transform backend data for Chart.js
  const admissionsData = analytics?.admissions || [0, 0, 0, 0, 0, 0, 0];
  const utilData = analytics?.utilisation || [];
  
  const lineData = {
    labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Today'],
    datasets: [
      {
        label: 'ICU Utilization',
        data: utilData.map(u => u.icu || 0),
        borderColor: '#1B4332',
        backgroundColor: 'rgba(27, 67, 50, 0.1)',
        fill: true,
        tension: 0.4,
        borderWidth: 3,
      },
      {
        label: 'General Ward',
        data: utilData.map(u => u.general || 0),
        borderColor: '#2D6A4F',
        borderDash: [5, 5],
        fill: false,
        tension: 0.4,
      }
    ]
  };

  const barData = {
    labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Today'],
    datasets: [
      {
        label: 'Admissions',
        data: admissionsData,
        backgroundColor: '#1B4332',
        borderRadius: 8
      }
    ]
  };

  const doughnutData = {
    labels: ['General', 'ICU', 'Emergency'],
    datasets: [{
      data: [
        analytics?.resourceSplit?.general || 0,
        analytics?.resourceSplit?.icu || 0,
        analytics?.resourceSplit?.emergency || 0
      ],
      backgroundColor: ['#1B4332', '#2D6A4F', '#40916C'],
      borderWidth: 0
    }]
  };
  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: { beginAtZero: true, max: 100 },
      x: { grid: { display: false } }
    }
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '80%',
    plugins: { legend: { position: 'bottom' } }
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: { x: { grid: { display: false } }, y: { beginAtZero: true } }
  };

  if (loading) return <div className="p-20 text-center font-black text-gray-300 animate-pulse">ANALYZING GRID DATA...</div>;

  return (
    <div className="space-y-10 animate-scaleIn">
      {/* KPI Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm transition-all hover:-translate-y-2 hover:shadow-xl">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Total Admissions (7d)</p>
          <div className="flex items-end justify-between">
            <h3 className="text-4xl font-black text-gray-900">
              {admissionsData.reduce((a, b) => a + b, 0)}
            </h3>
            <span className="text-green-500 text-xs font-bold mb-1">Live</span>
          </div>
          <div className="mt-4 w-full bg-gray-50 h-1.5 rounded-full overflow-hidden">
            <div className="bg-green-500 h-full w-[65%]"></div>
          </div>
        </div>
        <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm transition-all hover:-translate-y-2 hover:shadow-xl">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Current ICU Utilization</p>
          <div className="flex items-end justify-between">
            <h3 className="text-4xl font-black text-gray-900">
              {utilData.length > 0 ? utilData[utilData.length - 1].icu : 0}%
            </h3>
            <span className="text-red-500 text-xs font-bold mb-1">Real-time</span>
          </div>
          <div className="mt-4 w-full bg-gray-50 h-1.5 rounded-full overflow-hidden">
            <div className="bg-red-500 h-full" style={{ width: `${utilData.length > 0 ? utilData[utilData.length - 1].icu : 0}%` }}></div>
          </div>
        </div>
        <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm transition-all hover:-translate-y-2 hover:shadow-xl">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Emergency Resource Load</p>
          <div className="flex items-end justify-between">
            <h3 className="text-4xl font-black text-gray-900">
              {analytics?.resourceSplit?.emergency || 0}
            </h3>
            <span className="text-gray-400 text-xs font-bold mb-1">Nodes</span>
          </div>
          <div className="mt-4 w-full bg-gray-50 h-1.5 rounded-full overflow-hidden">
            <div className="bg-blue-500 h-full w-[45%]"></div>
          </div>
        </div>
      </section>

      {/* Charts Section */}
      <section className="grid lg:grid-cols-2 gap-10">
        <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-lg font-black text-gray-900 uppercase tracking-tight">Bed Utilization Trend</h3>
            <div className="flex gap-2">
                <span className="w-3 h-3 bg-blue-500 rounded-full"></span>
                <span className="w-3 h-3 bg-green-500 rounded-full"></span>
            </div>
          </div>
          <div className="flex-1 h-[300px]">
            <Line data={lineData} options={lineOptions} />
          </div>
        </div>

        <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-lg font-black text-gray-900 uppercase tracking-tight">ICU vs General Split</h3>
            <span className="text-xs font-bold text-gray-400">Monthly Average</span>
          </div>
          <div className="flex items-center justify-center">
            <div className="w-64 h-64">
              <Doughnut data={doughnutData} options={doughnutOptions} />
            </div>
          </div>
        </div>
      </section>

      {/* Admissions vs Discharges */}
      <section className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex justify-between items-center mb-10">
          <h3 className="text-lg font-black text-gray-900 uppercase tracking-tight">Daily Admissions vs Discharges</h3>
          <select className="bg-gray-50 border border-gray-100 px-4 py-2 rounded-xl text-xs font-bold text-gray-500 outline-none cursor-pointer">
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
          </select>
        </div>
        <div className="h-[300px]">
          <Bar data={barData} options={barOptions} />
        </div>
      </section>
    </div>
  );
}
