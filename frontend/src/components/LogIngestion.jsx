import { useState } from 'react';
import { PlusCircleIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import { ingestLog } from '../services/api.js';

const LogIngestion = () => {
  const [formData, setFormData] = useState({
    service: '',
    severity: 'INFO',
    message: '',
    tags: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    try {
      const tagsArray = formData.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);

      await ingestLog({
        service: formData.service,
        severity: formData.severity,
        message: formData.message,
        tags: tagsArray,
        metadata: { source: 'manual-ingestion', timestamp: new Date().toISOString() },
      });

      setSuccess(true);
      setFormData({ service: '', severity: 'INFO', message: '', tags: '' });
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error('Ingestion failed:', err);
      alert('Failed to ingest log. Check console for details.');
    } finally {
      setLoading(false);
    }
  };

  const quickExamples = [
    { service: 'auth-service', severity: 'ERROR', message: 'Failed login attempt: invalid credentials', tags: 'security,authentication' },
    { service: 'billing-service', severity: 'WARN', message: 'Payment gateway timeout after 5s retry', tags: 'payment,timeout' },
    { service: 'web-frontend', severity: 'INFO', message: 'User session created successfully', tags: 'session' },
    { service: 'api-gateway', severity: 'ERROR', message: 'Rate limit exceeded for IP 192.168.1.100', tags: 'rate-limit,security' },
  ];

  const fillExample = (example) => {
    setFormData({
      service: example.service,
      severity: example.severity,
      message: example.message,
      tags: example.tags,
    });
  };

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
      <div className="flex items-center gap-3 mb-4">
        <PlusCircleIcon className="h-6 w-6 text-emerald-600" />
        <h3 className="text-lg font-semibold text-slate-900">Ingest Log Entry</h3>
      </div>
      <p className="text-sm text-slate-600 mb-4">
        Send a log entry to the system. It will be processed, analyzed, and trigger alerts if matching rules are found.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Service Name</label>
          <input
            type="text"
            required
            value={formData.service}
            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
            placeholder="e.g., auth-service, billing-service"
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Severity</label>
          <select
            value={formData.severity}
            onChange={(e) => setFormData({ ...formData, severity: e.target.value })}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          >
            <option value="INFO">INFO</option>
            <option value="WARN">WARN</option>
            <option value="ERROR">ERROR</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
          <textarea
            required
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            placeholder="Log message content"
            rows={3}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Tags (comma-separated)</label>
          <input
            type="text"
            value={formData.tags}
            onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
            placeholder="e.g., security, payment, timeout"
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
        </div>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700 disabled:opacity-50"
          >
            {loading ? (
              'Sending...'
            ) : success ? (
              <>
                <CheckCircleIcon className="h-4 w-4" />
                Sent!
              </>
            ) : (
              <>
                <PlusCircleIcon className="h-4 w-4" />
                Ingest Log
              </>
            )}
          </button>
        </div>
      </form>

      <div className="mt-6 border-t border-slate-200 pt-4">
        <p className="text-xs font-medium text-slate-600 mb-2">Quick Examples (click to fill):</p>
        <div className="grid gap-2 sm:grid-cols-2">
          {quickExamples.map((ex, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => fillExample(ex)}
              className="text-left rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs transition hover:bg-slate-100 hover:border-slate-300"
            >
              <span className="font-medium text-slate-700">{ex.service}</span>
              <span className={`ml-2 text-xs px-1.5 py-0.5 rounded ${
                ex.severity === 'ERROR' ? 'bg-rose-100 text-rose-700' :
                ex.severity === 'WARN' ? 'bg-amber-100 text-amber-700' :
                'bg-blue-100 text-blue-700'
              }`}>
                {ex.severity}
              </span>
              <p className="mt-1 text-slate-600 truncate">{ex.message}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LogIngestion;

