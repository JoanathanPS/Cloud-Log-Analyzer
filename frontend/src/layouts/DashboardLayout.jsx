import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar.jsx';
import Topbar from '../components/Topbar.jsx';

const DashboardLayout = () => (
  <div className="flex min-h-screen bg-slate-50 text-slate-900">
    <Sidebar />
    <div className="flex flex-1 flex-col">
      <Topbar />
      <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-6 lg:px-10">
        <Outlet />
      </main>
    </div>
  </div>
);

export default DashboardLayout;

