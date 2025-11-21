import { useMemo } from 'react';
import {
  Line,
  LineChart,
  Bar,
  BarChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  Legend,
  Cell,
} from 'recharts';
import useDashboardStore from '../store/useDashboardStore.js';

const colors = ['#1b7fff', '#f97316', '#facc15', '#22c55e', '#a855f7'];

const AnalyticsPage = () => {
  const logs = useDashboardStore((state) => state.logs);
  const alerts = useDashboardStore((state) => state.alerts);

  const hourlyData = useMemo(() => {
    const buckets = {};
    logs.forEach((log) => {
      const hour = new Date(log.timestamp).getHours();
      buckets[hour] = (buckets[hour] || 0) + 1;
    });
    return Array.from({ length: 12 }).map((_, index) => {
      const hour = (index + 12) % 24;
      return { hour: `${hour}:00`, value: buckets[hour] || 0 };
    });
  }, [logs]);

  const severityData = useMemo(() => {
    const data = { ERROR: 0, WARN: 0, INFO: 0 };
    logs.forEach((log) => {
      data[log.severity] += 1;
    });
    return Object.entries(data).map(([name, value]) => ({ name, value }));
  }, [logs]);

  const alertServiceData = useMemo(() => {
    const data = {};
    alerts.forEach((alert) => {
      data[alert.service] = (data[alert.service] || 0) + alert.occurrences;
    });
    return Object.entries(data).map(([service, count]) => ({ service, count }));
  }, [alerts]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
        <p className="text-xs uppercase tracking-widest text-slate-400">Analytics</p>
        <h2 className="text-2xl font-semibold text-slate-900">
          Trends, peak periods, service reliability
        </h2>
        <p className="text-sm text-slate-500">
          Mirrors PPT analytics page with correlation-ready visuals.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
          <h3 className="text-lg font-semibold text-slate-900">Hourly error throughput</h3>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={hourlyData}>
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="value" stroke="#1b7fff" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
          <h3 className="text-lg font-semibold text-slate-900">Severity mix</h3>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={severityData} dataKey="value" nameKey="name" innerRadius={60} outerRadius={90}>
                  {severityData.map((entry, index) => (
                    <Cell key={entry.name} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
                <Legend />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
        <h3 className="text-lg font-semibold text-slate-900">Service reliability index</h3>
        <div className="mt-4 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={alertServiceData}>
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#f97316" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;

