import { useEffect, useState, useMemo } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from 'recharts';
import StatCard from '../components/StatCard.jsx';
import LogTable from '../components/LogTable.jsx';
import AlertList from '../components/AlertList.jsx';
import LogIngestion from '../components/LogIngestion.jsx';
import useDashboardStore from '../store/useDashboardStore.js';
import {
  fetchAlerts,
  fetchLogs,
  fetchServices,
  fetchStats,
  acknowledgeAlert,
  resolveAlert,
} from '../services/api.js';

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const logs = useDashboardStore((state) => state.logs);
  const alerts = useDashboardStore((state) => state.alerts);
  const stats = useDashboardStore((state) => state.stats);

  // Compute trend series from logs with memoization to avoid unnecessary re-renders
  const trendSeries = useMemo(() => {
    const buckets = {};
    logs.forEach((log) => {
      const minute = new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      if (!buckets[minute]) {
        buckets[minute] = { time: minute, ERROR: 0, WARN: 0, INFO: 0 };
      }
      buckets[minute][log.severity] += 1;
    });
    return Object.values(buckets).reverse().slice(0, 12);
  }, [logs]);
  const setLogs = useDashboardStore((state) => state.setLogs);
  const setAlerts = useDashboardStore((state) => state.setAlerts);
  const setStats = useDashboardStore((state) => state.setStats);
  const setServices = useDashboardStore((state) => state.setServices);

  useEffect(() => {
    const load = async () => {
      try {
        const [logsRes, alertsRes, statsRes, servicesRes] = await Promise.all([
          fetchLogs({ limit: 60 }),
          fetchAlerts({ status: 'active' }),
          fetchStats(),
          fetchServices(),
        ]);
        setLogs(logsRes.data);
        setAlerts(alertsRes.data);
        setStats((prev) => ({
          ...prev,
          serviceDistribution: statsRes.data,
        }));
        setServices(servicesRes.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load dashboard data');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [setLogs, setAlerts, setStats, setServices]);

  const handleAck = async (id) => {
    await acknowledgeAlert(id);
  };
  const handleResolve = async (id) => {
    await resolveAlert(id);
  };

  const serviceDistribution = stats.serviceDistribution.reduce((acc, bucket) => {
    const key = bucket._id.service;
    return {
      ...acc,
      [key]: (acc[key] || 0) + bucket.count,
    };
  }, {});

  const serviceDistributionList = Object.entries(serviceDistribution).map(([service, count]) => ({
    service,
    count,
  }));

  return (
    <div className="space-y-6">
      {error && (
        <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </p>
      )}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total logs (live)"
          value={stats.totalLogs}
          trend="+12% vs last hour"
          description="Ingested via Kafka/WebSocket"
        />
        <StatCard
          label="Errors detected"
          value={stats.errors}
          trend="Rule & anomaly based"
          accent="text-rose-600"
          description="Smart dedupe reduces alert fatigue"
        />
        <StatCard
          label="Warnings (threshold)"
          value={stats.warnings}
          accent="text-amber-600"
          trend="Auto-ticket ready"
          description="Watchlist for service owners"
        />
        <StatCard
          label="Anomaly alerts"
          value={stats.anomalies}
          accent="text-purple-600"
          trend="AI model"
          description="Frequency spikes flagged"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-widest text-slate-400">Telemetry trend</p>
              <h3 className="text-xl font-semibold text-slate-900">Error velocity (last hour)</h3>
            </div>
          </div>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendSeries}>
                <defs>
                  <linearGradient id="colorError" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorWarn" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="time" stroke="#94a3b8" />
                <Tooltip />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="ERROR"
                  stroke="#f97316"
                  fillOpacity={1}
                  fill="url(#colorError)"
                />
                <Area
                  type="monotone"
                  dataKey="WARN"
                  stroke="#22c55e"
                  fillOpacity={1}
                  fill="url(#colorWarn)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
          <p className="text-xs uppercase tracking-widest text-slate-400">Service health</p>
          <h3 className="text-xl font-semibold text-slate-900">Distribution</h3>
          <ul className="mt-4 space-y-3">
            {serviceDistributionList.map((item) => (
              <li key={item.service} className="flex items-center justify-between text-sm">
                <span className="font-medium text-slate-700">{item.service}</span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-500">
                  {item.count} logs
                </span>
              </li>
            ))}
            {serviceDistributionList.length === 0 && (
              <li className="text-sm text-slate-500">No stats yet — ingest logs to begin.</li>
            )}
          </ul>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-900">Real-time log feed</h3>
          </div>
          <LogTable logs={logs.slice(0, 10)} />
        </div>
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-900">Active alerts</h3>
            <span className="text-xs text-slate-400">auto grouped & deduped</span>
          </div>
          <AlertList alerts={alerts.slice(0, 4)} onAcknowledge={handleAck} onResolve={handleResolve} />
        </div>
      </div>

      <LogIngestion />

      {loading && (
        <p className="text-sm text-slate-500">Loading cloud telemetry and alerts...</p>
      )}
    </div>
  );
};

export default Dashboard;

