import clsx from 'clsx';
import { SEVERITY_COLORS } from '../utils/constants';

const LogTable = ({ logs = [] }) => (
  <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-card">
    <table className="min-w-full divide-y divide-slate-200 text-sm">
      <thead className="bg-slate-50">
        <tr>
          <th className="px-4 py-3 text-left font-semibold text-slate-500">Timestamp</th>
          <th className="px-4 py-3 text-left font-semibold text-slate-500">Service</th>
          <th className="px-4 py-3 text-left font-semibold text-slate-500">Severity</th>
          <th className="px-4 py-3 text-left font-semibold text-slate-500">Message</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100">
        {logs.map((log) => (
          <tr key={log._id || log.id}>
            <td className="whitespace-nowrap px-4 py-3 text-slate-500">
              {new Date(log.timestamp).toLocaleString()}
            </td>
            <td className="px-4 py-3 font-medium text-slate-900">{log.service}</td>
            <td className="px-4 py-3">
              <span
                className={clsx(
                  'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold',
                  SEVERITY_COLORS[log.severity]
                )}
              >
                {log.severity}
              </span>
            </td>
            <td className="px-4 py-3 text-slate-600">{log.message}</td>
          </tr>
        ))}
      </tbody>
    </table>
    {logs.length === 0 && (
      <p className="px-4 py-6 text-center text-sm text-slate-500">
        No logs match your filters yet.
      </p>
    )}
  </div>
);

export default LogTable;

