const StatCard = ({ label, value, trend, accent = 'text-emerald-600', description }) => (
  <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
    <div className="flex items-center justify-between">
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <span className={`text-xs font-semibold ${accent}`}>{trend}</span>
    </div>
    <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">{value}</p>
    {description && <p className="mt-2 text-sm text-slate-500">{description}</p>}
  </div>
);

export default StatCard;

