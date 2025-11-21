import { BellAlertIcon, PowerIcon } from '@heroicons/react/24/outline';
import { useAuth } from '../contexts/AuthContext.jsx';

const Topbar = () => {
  const { user, logout } = useAuth();
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-white/80 px-6 py-4 backdrop-blur">
      <div>
        <p className="text-xs uppercase tracking-widest text-slate-400">Cloud Log Analyzer</p>
        <h1 className="text-xl font-semibold text-slate-900">
          Real-Time Observability Control Center
        </h1>
      </div>
      <div className="flex items-center gap-4">
        <span className="flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
          Live Sync
        </span>
        <button
          type="button"
          className="relative rounded-full bg-slate-100 p-2 text-slate-600 hover:bg-slate-200"
        >
          <BellAlertIcon className="h-5 w-5" />
          <span className="absolute right-0 top-0 h-2 w-2 rounded-full bg-red-500" />
        </button>
        <div className="flex items-center gap-3 rounded-full border border-slate-200 px-3 py-1.5">
          <div className="text-sm">
            <p className="font-semibold text-slate-900">{user?.name}</p>
            <p className="text-xs text-slate-500">{user?.email}</p>
          </div>
          <button
            type="button"
            onClick={logout}
            className="rounded-full bg-rose-50 p-2 text-rose-600 hover:bg-rose-100"
          >
            <PowerIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Topbar;

