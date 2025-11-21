import { create } from 'zustand';
import dayjs from 'dayjs';

const maxLogItems = 200;

const buildStatsFromLogs = (logs, baseStats = {}) => ({
  ...baseStats,
  totalLogs: logs.length,
  errors: logs.filter((log) => log.severity === 'ERROR').length,
  warnings: logs.filter((log) => log.severity === 'WARN').length,
});

const useDashboardStore = create((set, get) => ({
  logs: [],
  alerts: [],
  stats: {
    totalLogs: 0,
    errors: 0,
    warnings: 0,
    anomalies: 0,
    serviceDistribution: [],
  },
  filters: {
    service: '',
    severity: '',
    search: '',
    from: '',
    to: '',
  },
  services: [],
  setStats: (payload) =>
    set((state) => ({
      stats: typeof payload === 'function' ? payload(state.stats) : payload,
    })),
  setLogs: (logs) =>
    set({
      logs: logs.slice(0, maxLogItems),
      stats: buildStatsFromLogs(logs, get().stats),
    }),
  addLog: (log) =>
    set((state) => {
      const logs = [log, ...state.logs].slice(0, maxLogItems);
      return {
        logs,
        stats: buildStatsFromLogs(logs, state.stats),
      };
    }),
  setAlerts: (alerts) =>
    set({
      alerts,
      stats: { ...get().stats, anomalies: alerts.filter((a) => a.tags?.includes('anomaly')).length },
    }),
  upsertAlert: (alert) =>
    set((state) => {
      const existingIndex = state.alerts.findIndex((a) => a._id === alert._id);
      let nextAlerts;
      if (existingIndex >= 0) {
        nextAlerts = [...state.alerts];
        nextAlerts[existingIndex] = alert;
      } else {
        nextAlerts = [alert, ...state.alerts];
      }
      return {
        alerts: nextAlerts,
        stats: {
          ...state.stats,
          anomalies: nextAlerts.filter((a) => a.tags?.includes('anomaly')).length,
        },
      };
    }),
  setServices: (services) => set({ services }),
  setFilters: (updates) =>
    set((state) => ({
      filters: { ...state.filters, ...updates },
    })),
  getTrendSeries: () => {
    const buckets = {};
    get().logs.forEach((log) => {
      const minute = dayjs(log.timestamp).format('HH:mm');
      if (!buckets[minute]) {
        buckets[minute] = { time: minute, ERROR: 0, WARN: 0, INFO: 0 };
      }
      buckets[minute][log.severity] += 1;
    });
    return Object.values(buckets).reverse().slice(0, 12);
  },
}));

export default useDashboardStore;

