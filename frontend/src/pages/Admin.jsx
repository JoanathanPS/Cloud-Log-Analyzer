import { useEffect, useState } from 'react';
import RuleForm from '../components/RuleForm.jsx';
import ServiceForm from '../components/ServiceForm.jsx';
import {
  createRule,
  deleteRule,
  fetchRules,
  fetchServices,
  createService,
  deleteService,
} from '../services/api.js';
import useDashboardStore from '../store/useDashboardStore.js';

const AdminPage = () => {
  const [rules, setRules] = useState([]);
  const services = useDashboardStore((state) => state.services);
  const setServices = useDashboardStore((state) => state.setServices);
  const [loading, setLoading] = useState(false);

  const loadData = async () => {
    setLoading(true);
    const [ruleRes, serviceRes] = await Promise.all([fetchRules(), fetchServices()]);
    setRules(ruleRes.data);
    setServices(serviceRes.data);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleRuleSubmit = async (payload) => {
    await createRule(payload);
    loadData();
  };

  const handleRuleDelete = async (id) => {
    await deleteRule(id);
    loadData();
  };

  const handleServiceSubmit = async (payload) => {
    await createService(payload);
    loadData();
  };

  const handleServiceDelete = async (id) => {
    await deleteService(id);
    loadData();
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
        <p className="text-xs uppercase tracking-widest text-slate-400">Admin console</p>
        <h2 className="text-2xl font-semibold text-slate-900">Detection rules & service catalog</h2>
        <p className="text-sm text-slate-500">
          Configure rule-based, threshold, and anomaly guardrails aligned with PPT module view.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Detection rules</h3>
          <RuleForm onSubmit={handleRuleSubmit} />
          <div className="mt-4 space-y-3">
            {rules.map((rule) => (
              <div key={rule._id} className="rounded-2xl border border-slate-100 bg-white p-4 shadow-card">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-base font-semibold text-slate-900">{rule.name}</p>
                    <p className="text-sm text-slate-500">
                      Service: {rule.service} • Severity: {rule.severity}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRuleDelete(rule._id)}
                    className="rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-600 hover:bg-rose-100"
                  >
                    Delete
                  </button>
                </div>
                <p className="mt-2 text-sm text-slate-600">{rule.description}</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Service inventory</h3>
          <ServiceForm onSubmit={handleServiceSubmit} />
          <div className="mt-4 space-y-3">
            {services.map((service) => (
              <div
                key={service._id}
                className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-4 shadow-card"
              >
                <div>
                  <p className="text-base font-semibold text-slate-900">{service.name}</p>
                  <p className="text-sm text-slate-500">{service.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleServiceDelete(service._id)}
                  className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
      {loading && <p className="text-sm text-slate-500">Syncing admin data...</p>}
    </div>
  );
};

export default AdminPage;

