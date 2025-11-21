import { useCallback, useEffect, useState } from 'react';
import LogTable from '../components/LogTable.jsx';
import LogIngestion from '../components/LogIngestion.jsx';
import useDashboardStore from '../store/useDashboardStore.js';
import { fetchLogs, fetchServices } from '../services/api.js';

const severityOptions = ['INFO', 'WARN', 'ERROR'];

const LogsPage = () => {
  const [loading, setLoading] = useState(false);
  const logs = useDashboardStore((state) => state.logs);
  const setLogs = useDashboardStore((state) => state.setLogs);
  const filters = useDashboardStore((state) => state.filters);
  const setFilters = useDashboardStore((state) => state.setFilters);
  const services = useDashboardStore((state) => state.services);
  const setServices = useDashboardStore((state) => state.setServices);

  useEffect(() => {
    const loadServices = async () => {
      const { data } = await fetchServices();
      setServices(data);
    };
    loadServices();
  }, [setServices]);

  const loadLogs = useCallback(async () => {
    setLoading(true);
    const { data } = await fetchLogs({ ...filters, limit: 100 });
    setLogs(data);
    setLoading(false);
  }, [filters, setLogs]);

  useEffect(() => {
    loadLogs();
  }, [loadLogs]);

  const updateFilter = (field, value) => setFilters({ [field]: value });

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-slate-400">Log explorer</p>
            <h2 className="text-2xl font-semibold text-slate-900">Stream viewer with filters</h2>
          </div>
          <button
            type="button"
            onClick={loadLogs}
            className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Refresh feed
          </button>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <div>
            <label className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              Service
            </label>
            <select
              value={filters.service}
              onChange={(e) => updateFilter('service', e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            >
              <option value="">All services</option>
              {services.map((service) => (
                <option key={service._id} value={service.name}>
                  {service.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              Severity
            </label>
            <select
              value={filters.severity}
              onChange={(e) => updateFilter('severity', e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            >
              <option value="">All severities</option>
              {severityOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              From
            </label>
            <input
              type="datetime-local"
              value={filters.from}
              onChange={(e) => updateFilter('from', e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              To
            </label>
            <input
              type="datetime-local"
              value={filters.to}
              onChange={(e) => updateFilter('to', e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
        </div>
        <div className="mt-4">
          <label className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            Search terms
          </label>
          <input
            type="text"
            value={filters.search}
            onChange={(e) => updateFilter('search', e.target.value)}
            placeholder="Regex or keywords (e.g. timeout, 500)"
            className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
        </div>
      </div>
      <LogTable logs={logs} />
      {loading && <p className="text-sm text-slate-500">Loading filtered logs...</p>}
      
      <div className="mt-6">
        <LogIngestion />
      </div>
    </div>
  );
};

export default LogsPage;

