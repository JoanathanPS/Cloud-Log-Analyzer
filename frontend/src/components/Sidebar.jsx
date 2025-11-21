import { NavLink } from 'react-router-dom';
import {
  ChartBarIcon,
  HomeIcon,
  SignalIcon,
  ExclamationTriangleIcon,
  Cog6ToothIcon,
  TableCellsIcon,
} from '@heroicons/react/24/outline';
import clsx from 'clsx';

const navItems = [
  { label: 'Dashboard', to: '/', icon: HomeIcon },
  { label: 'Logs', to: '/logs', icon: TableCellsIcon },
  { label: 'Alerts', to: '/alerts', icon: ExclamationTriangleIcon },
  { label: 'Analytics', to: '/analytics', icon: ChartBarIcon },
  { label: 'Admin', to: '/admin', icon: Cog6ToothIcon },
];

const Sidebar = () => (
  <aside className="hidden w-64 shrink-0 bg-slate-900 text-white lg:flex lg:flex-col">
    <div className="flex items-center gap-2 px-6 py-6 border-b border-white/10">
      <SignalIcon className="h-8 w-8 text-emerald-400" />
      <div>
        <p className="text-sm uppercase tracking-wide text-white/60">Cloud Analyzer</p>
        <p className="font-semibold">Smart Alerts</p>
      </div>
    </div>
    <nav className="flex-1 space-y-1 px-3 py-4">
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            clsx(
              'flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition hover:bg-white/10',
              isActive ? 'bg-white/10 text-white' : 'text-white/70'
            )
          }
        >
          <item.icon className="h-5 w-5" />
          {item.label}
        </NavLink>
      ))}
    </nav>
    <div className="px-6 pb-6">
      <p className="text-xs uppercase tracking-widest text-white/40">Status</p>
      <div className="mt-3 rounded-xl border border-white/10 bg-white/5 px-3 py-4">
        <p className="text-sm font-semibold">Stream Healthy</p>
        <p className="text-xs text-white/60">Kafka → Processor → UI synced</p>
      </div>
    </div>
  </aside>
);

export default Sidebar;

