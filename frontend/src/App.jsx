import { Navigate, Route, Routes } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout.jsx';
import Dashboard from './pages/Dashboard.jsx';
import LogsPage from './pages/Logs.jsx';
import AlertsPage from './pages/Alerts.jsx';
import AnalyticsPage from './pages/Analytics.jsx';
import AdminPage from './pages/Admin.jsx';
import LoginPage from './pages/Login.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import useStream from './hooks/useStream.js';

const App = () => {
  useStream();
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="logs" element={<LogsPage />} />
          <Route path="alerts" element={<AlertsPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
          <Route path="admin" element={<AdminPage />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;
