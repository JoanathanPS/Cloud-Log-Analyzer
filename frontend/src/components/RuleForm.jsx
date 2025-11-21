import { useState } from 'react';

const defaultRule = {
  name: '',
  service: 'any',
  severity: 'MEDIUM',
  conditions: [{ field: 'message', type: 'contains', value: '' }],
  threshold: { count: 5, intervalSeconds: 60 },
  description: '',
};

const RuleForm = ({ onSubmit }) => {
  const [form, setForm] = useState(defaultRule);

  const updateField = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(form);
    setForm(defaultRule);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-card">
      <div>
        <label className="text-sm font-medium text-slate-600">Rule name</label>
        <input
          required
          value={form.name}
          onChange={(e) => updateField('name', e.target.value)}
          className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          placeholder="e.g. Auth errors spike"
        />
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <div>
          <label className="text-sm font-medium text-slate-600">Service</label>
          <input
            value={form.service}
            onChange={(e) => updateField('service', e.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-slate-600">Severity</label>
          <select
            value={form.severity}
            onChange={(e) => updateField('severity', e.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          >
            <option value="LOW">LOW</option>
            <option value="MEDIUM">MEDIUM</option>
            <option value="HIGH">HIGH</option>
            <option value="CRITICAL">CRITICAL</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-medium text-slate-600">Threshold count</label>
          <input
            type="number"
            value={form.threshold.count}
            onChange={(e) =>
              updateField('threshold', { ...form.threshold, count: Number(e.target.value) })
            }
            className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
        </div>
      </div>
      <div>
        <label className="text-sm font-medium text-slate-600">Condition contains</label>
        <input
          value={form.conditions[0].value}
          onChange={(e) =>
            updateField('conditions', [{ ...form.conditions[0], value: e.target.value }])
          }
          className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          placeholder="failed login"
        />
      </div>
      <button
        type="submit"
        className="w-full rounded-xl bg-slate-900 py-2 text-sm font-semibold text-white hover:bg-slate-800"
      >
        Save rule
      </button>
    </form>
  );
};

export default RuleForm;

