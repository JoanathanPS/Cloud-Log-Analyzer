import clsx from 'clsx';
import { ALERT_SEVERITY_BADGES } from '../utils/constants';

const AlertList = ({ alerts = [], onAcknowledge, onResolve }) => (
  <div className="space-y-4">
    {alerts.map((alert) => (
      <div
        key={alert._id}
        className="rounded-2xl border border-slate-100 bg-white p-4 shadow-card transition hover:-translate-y-0.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-lg font-semibold text-slate-900">{alert.title}</p>
            <p className="text-sm text-slate-500">{alert.service}</p>
          </div>
          <span
            className={clsx(
              'inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold',
              ALERT_SEVERITY_BADGES[alert.severity]
            )}
          >
            {alert.severity}
          </span>
        </div>
        <p className="mt-2 text-sm text-slate-600">{alert.message}</p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
          <p>Last triggered {new Date(alert.lastTriggeredAt).toLocaleString()}</p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onAcknowledge(alert._id)}
              className="rounded-full border border-slate-200 px-3 py-1 text-slate-600 hover:bg-slate-50"
            >
              Acknowledge
            </button>
            <button
              type="button"
              onClick={() => onResolve(alert._id)}
              className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-emerald-700 hover:bg-emerald-100"
            >
              Resolve
            </button>
          </div>
        </div>
      </div>
    ))}
    {alerts.length === 0 && (
      <p className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-4 py-6 text-center text-sm text-slate-500">
        All clear! No active alerts.
      </p>
    )}
  </div>
);

export default AlertList;

