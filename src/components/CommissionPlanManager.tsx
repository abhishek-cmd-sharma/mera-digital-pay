import React, { useState, useEffect } from 'react';
import { Save, CheckCircle, Percent, Banknote, RefreshCw, Plus, Trash2, Edit2 } from 'lucide-react';
import { API_BASE } from '../lib/api-config';

export function CommissionPlanManager({ isPartner = false }: { isPartner?: boolean }) {
  const [plans, setPlans] = useState<any[]>([]);
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    isDefault: false,
    targetUserCategory: 'Retailer',
    services: [] as any[]
  });

  useEffect(() => {
    fetchPlans();
    fetchServices();
  }, []);

  const fetchPlans = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_BASE}/api/v1/commissions/plans`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.status) {
        setPlans(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch plans', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchServices = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/v1/app-services`);
      const data = await res.json();
      if (data.success && data.data) {
        setServices(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch services', error);
    }
  };

  const handleOpenModal = (plan = null) => {
    if (plan) {
      setEditingPlan(plan);
      setFormData({
        name: plan.name,
        description: plan.description || '',
        isDefault: plan.isDefault || false,
        targetUserCategory: plan.targetUserCategory || 'Retailer',
        services: plan.services || []
      });
    } else {
      setEditingPlan(null);
      // Initialize with all active services
      const initialServices = services.filter(s => s.isActive).map(s => ({
        serviceId: s._id,
        serviceName: s.name,
        commissionType: 'flat',
        commissionValue: 0,
        chargeType: 'flat',
        chargeValue: 0
      }));
      setFormData({
        name: '',
        description: '',
        isDefault: false,
        targetUserCategory: 'Retailer',
        services: initialServices
      });
    }
    setIsModalOpen(true);
  };

  const handleServiceChange = (serviceId: string, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.map(s => 
        s.serviceId === serviceId || s.serviceId?._id === serviceId ? { ...s, [field]: value } : s
      )
    }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const token = localStorage.getItem('token');
      const url = editingPlan 
        ? `${API_BASE}/api/v1/commissions/plans/${editingPlan._id}`
        : `${API_BASE}/api/v1/commissions/plans`;
        
      // Ensure we only send serviceId as string
      const payload = {
        ...formData,
        services: formData.services.map(s => ({
          ...s,
          serviceId: typeof s.serviceId === 'object' ? s.serviceId._id : s.serviceId
        }))
      };

      const res = await fetch(url, {
        method: editingPlan ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });
      
      const data = await res.json();
      if (data.status) {
        alert(editingPlan ? 'Plan updated successfully!' : 'Plan created successfully!');
        setIsModalOpen(false);
        fetchPlans();
      } else {
        alert(data.message || 'Failed to save plan');
      }
    } catch (error) {
      console.error('Save error', error);
      alert('Error saving plan');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this plan?')) return;
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_BASE}/api/v1/commissions/plans/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.status) {
        fetchPlans();
      } else {
        alert(data.message || 'Failed to delete');
      }
    } catch (error) {
      alert('Error deleting plan');
    }
  };

  if (loading && plans.length === 0) {
    return <div className="p-10 text-center"><RefreshCw className="animate-spin inline-block mr-2" /> Loading Plans...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-card p-6 rounded-xl border shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-foreground">Commission Plans</h2>
          <p className="text-muted-foreground text-sm">Create and manage commission packages for your downline network.</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition"
        >
          <Plus className="h-4 w-4" /> Create New Plan
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plans.map(plan => (
          <div key={plan._id} className="bg-card rounded-xl border shadow-sm overflow-hidden flex flex-col">
            <div className="p-5 border-b bg-muted/30">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg">{plan.name}</h3>
                {plan.isDefault && <span className="bg-emerald-100 text-emerald-700 text-xs px-2 py-1 rounded font-bold">Default</span>}
              </div>
              <p className="text-sm text-muted-foreground">{plan.description || 'No description'}</p>
              <div className="mt-3 inline-block bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded border border-indigo-100 font-medium">
                For: {plan.targetUserCategory || 'Retailer'}
              </div>
            </div>
            <div className="p-5 flex-1">
              <p className="text-sm font-medium mb-3">Configured Services: {plan.services?.length || 0}</p>
            </div>
            <div className="p-4 border-t bg-muted/10 flex gap-2">
              <button 
                onClick={() => handleOpenModal(plan)}
                className="flex-1 bg-secondary hover:bg-secondary/80 text-secondary-foreground py-2 rounded-lg text-sm font-medium transition flex items-center justify-center gap-2"
              >
                <Edit2 className="h-4 w-4" /> Edit Plan
              </button>
              <button 
                onClick={() => handleDelete(plan._id)}
                className="w-10 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg flex items-center justify-center transition"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
        {plans.length === 0 && (
          <div className="col-span-full p-10 text-center border rounded-xl border-dashed bg-muted/20">
            <Banknote className="h-10 w-10 mx-auto text-muted-foreground mb-3 opacity-50" />
            <p className="text-muted-foreground font-medium">No commission plans found.</p>
            <p className="text-sm text-muted-foreground mt-1">Create your first plan to start assigning commissions.</p>
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex justify-center items-center p-4">
          <div className="bg-card rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden">
            <div className="p-5 border-b flex justify-between items-center bg-muted/20">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <Banknote className="text-indigo-500" />
                {editingPlan ? 'Edit Commission Plan' : 'Create New Plan'}
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="text-muted-foreground hover:text-foreground">✕</button>
            </div>
            
            <div className="p-6 overflow-y-auto flex-1">
              <form id="planForm" onSubmit={handleSave} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-1">Plan Name *</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      className="w-full border bg-background rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                      placeholder="e.g. Bronze Retailer Plan"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Target User Category</label>
                    <select 
                      value={formData.targetUserCategory}
                      onChange={e => setFormData({...formData, targetUserCategory: e.target.value})}
                      className="w-full border bg-background rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                    >
                      <option value="Retailer">Retailer</option>
                      <option value="Distributor">Distributor</option>
                      <option value="Franchise">Franchise</option>
                      {!isPartner && (
                        <>
                          <option value="Api partner">API Partner</option>
                          <option value="B2b partner">B2B Partner</option>
                          <option value="Reseller partner">Reseller Partner</option>
                        </>
                      )}
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-1">Description</label>
                    <input 
                      type="text" 
                      value={formData.description}
                      onChange={e => setFormData({...formData, description: e.target.value})}
                      className="w-full border bg-background rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                      placeholder="Optional details about this plan"
                    />
                  </div>
                  <div className="md:col-span-2 flex items-center gap-3 bg-indigo-50/50 p-4 rounded-lg border border-indigo-100">
                    <input 
                      type="checkbox" 
                      id="isDefault"
                      checked={formData.isDefault}
                      onChange={e => setFormData({...formData, isDefault: e.target.checked})}
                      className="w-5 h-5 text-indigo-600 rounded"
                    />
                    <div>
                      <label htmlFor="isDefault" className="font-bold text-indigo-900 cursor-pointer">Set as Default Plan</label>
                      <p className="text-sm text-indigo-700">New {formData.targetUserCategory}s will automatically be assigned this plan.</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <h3 className="font-bold text-lg mb-4 pb-2 border-b">Service Configurations</h3>
                  
                  <div className="overflow-x-auto border rounded-xl shadow-sm">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-muted text-muted-foreground uppercase text-xs font-bold">
                        <tr>
                          <th className="px-4 py-3">Service Name</th>
                          <th className="px-4 py-3 text-center">Charge Type</th>
                          <th className="px-4 py-3 text-center">Charge</th>
                          <th className="px-4 py-3 text-center">Commission Type</th>
                          <th className="px-4 py-3 text-center">Commission</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {formData.services.map((svc: any, idx) => {
                          const serviceId = typeof svc.serviceId === 'object' ? svc.serviceId._id : svc.serviceId;
                          const serviceName = svc.serviceName || (typeof svc.serviceId === 'object' ? svc.serviceId.name : services.find(s => s._id === serviceId)?.name || 'Unknown');
                          
                          return (
                            <tr key={idx} className="hover:bg-muted/20">
                              <td className="px-4 py-3 font-semibold">{serviceName}</td>
                              <td className="px-4 py-3 text-center">
                                <select 
                                  value={svc.chargeType} 
                                  onChange={e => handleServiceChange(serviceId, 'chargeType', e.target.value)}
                                  className="border rounded p-1 text-xs outline-none bg-background"
                                >
                                  <option value="flat">Flat (₹)</option>
                                  <option value="percentage">Percent (%)</option>
                                </select>
                              </td>
                              <td className="px-4 py-3 text-center">
                                <input 
                                  type="number" step="0.01" min="0"
                                  value={svc.chargeValue}
                                  onChange={e => handleServiceChange(serviceId, 'chargeValue', Number(e.target.value))}
                                  className="w-20 border rounded p-1 text-center bg-background"
                                />
                              </td>
                              <td className="px-4 py-3 text-center">
                                <select 
                                  value={svc.commissionType} 
                                  onChange={e => handleServiceChange(serviceId, 'commissionType', e.target.value)}
                                  className="border rounded p-1 text-xs outline-none bg-background"
                                >
                                  <option value="flat">Flat (₹)</option>
                                  <option value="percentage">Percent (%)</option>
                                </select>
                              </td>
                              <td className="px-4 py-3 text-center">
                                <input 
                                  type="number" step="0.01" min="0"
                                  value={svc.commissionValue}
                                  onChange={e => handleServiceChange(serviceId, 'commissionValue', Number(e.target.value))}
                                  className="w-20 border rounded p-1 text-center bg-background"
                                />
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </form>
            </div>
            
            <div className="p-5 border-t bg-muted/20 flex justify-end gap-3">
              <button 
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-5 py-2 rounded-lg font-medium bg-secondary hover:bg-secondary/80 transition"
              >
                Cancel
              </button>
              <button 
                type="submit"
                form="planForm"
                disabled={saving}
                className="px-5 py-2 rounded-lg font-medium bg-indigo-600 hover:bg-indigo-700 text-white flex items-center gap-2 transition disabled:opacity-50"
              >
                {saving ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} 
                {editingPlan ? 'Update Plan' : 'Create Plan'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
