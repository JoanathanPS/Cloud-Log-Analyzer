import { useState } from 'react';

const defaultService = {
  name: '',
  description: '',
  ownerTeam: '',
};

const ServiceForm = ({ onSubmit }) => {
  const [form, setForm] = useState(defaultService);

  const handleChange = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(form);
    setForm(defaultService);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-card">
      <div>
        <label className="text-sm font-medium text-slate-600">Service name</label>
        <input
          required
          value={form.name}
          onChange={(e) => handleChange('name', e.target.value)}
          className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-slate-600">Owner team</label>
        <input
          value={form.ownerTeam}
          onChange={(e) => handleChange('ownerTeam', e.target.value)}
          className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-slate-600">Description</label>
        <textarea
          rows={3}
          value={form.description}
          onChange={(e) => handleChange('description', e.target.value)}
          className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
        />
      </div>
      <button
        type="submit"
        className="w-full rounded-xl bg-emerald-600 py-2 text-sm font-semibold text-white hover:bg-emerald-500"
      >
        Add service
      </button>
    </form>
  );
};

export default ServiceForm;

