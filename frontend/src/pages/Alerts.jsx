import { useEffect, useState } from 'react';
import AlertList from '../components/AlertList.jsx';
import { acknowledgeAlert, fetchAlerts, resolveAlert, triggerTestAlert } from '../services/api.js';
import useDashboardStore from '../store/useDashboardStore.js';

const AlertsPage = () => {
  const alerts = useDashboardStore((state) => state.alerts);
  const setAlerts = useDashboardStore((state) => state.setAlerts);
  const [loading, setLoading] = useState(false);

  const loadAlerts = async () => {
    setLoading(true);
    const { data } = await fetchAlerts();
    setAlerts(data);
    setLoading(false);
  };

  useEffect(() => {
    loadAlerts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleAcknowledge = async (id) => {
    await acknowledgeAlert(id);
    loadAlerts();
  };

  const handleResolve = async (id) => {
    await resolveAlert(id);
    loadAlerts();
  };

  const handleTriggerTest = async () => {
    await triggerTestAlert();
    loadAlerts();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
        <div>
          <p className="text-xs uppercase tracking-widest text-slate-400">Smart alerting</p>
          <h2 className="text-2xl font-semibold text-slate-900">Deduplicated issue tracker</h2>
          <p className="text-sm text-slate-500">
            Severity-based escalation, grouping, and manual acknowledgements
          </p>
        </div>
        <button
          type="button"
          onClick={handleTriggerTest}
          className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          Trigger test alert
        </button>
      </div>

      <AlertList alerts={alerts} onAcknowledge={handleAcknowledge} onResolve={handleResolve} />
      {loading && <p className="text-sm text-slate-500">Syncing alerts...</p>}
    </div>
  );
};

export default AlertsPage;

