import React, { useState, useEffect } from 'react';
import { Save, CheckCircle, Percent, Banknote, RefreshCw } from 'lucide-react';
import { API_BASE } from '../lib/api-config';

interface CommissionSlab {
  _id?: string;
  service: string;
  operator: string;
  minAmount: number;
  maxAmount: number;
  commission: number;
  charge: number;
  type: 'flat' | 'percentage';
  ownerId?: string | null;
}

interface CategoryInfo {
  title: string;
  service: string;
  operators: string[];
}

export function CommissionSettings({ ownerId = 'null' }: { ownerId?: string }) {
  const [slabs, setSlabs] = useState<Record<string, CommissionSlab>>({});
  const [categories, setCategories] = useState<CategoryInfo[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchData();
  }, [ownerId]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token') || sessionStorage.getItem('token');
      
      // Fetch both services and commissions in parallel
      const [servicesRes, commissionsRes] = await Promise.all([
        fetch(`${API_BASE}/api/v1/app-services`, { headers: { Authorization: `Bearer ${token}` } }),
        fetch(`${API_BASE}/api/v1/commissions?ownerId=${ownerId}`, { headers: { Authorization: `Bearer ${token}` } })
      ]);

      const servicesData = await servicesRes.json();
      const commData = await commissionsRes.json();

      if (servicesData.success || servicesData.status === 'success') {
        const dynamicCategories: CategoryInfo[] = servicesData.data.map((cat: any) => ({
          title: `${cat.category.name} Commission`,
          service: cat.category.name,
          operators: cat.services.map((s: any) => s.name)
        }));
        setCategories(dynamicCategories);
      }

      if (commData.success || commData.status === 'success') {
        const slabMap: Record<string, CommissionSlab> = {};
        if (commData.data) {
          commData.data.forEach((slab: CommissionSlab) => {
            slabMap[`${slab.service}_${slab.operator}`] = slab;
          });
        }
        setSlabs(slabMap);
      }
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getSlab = (service: string, operator: string): CommissionSlab => {
    const key = `${service}_${operator}`;
    if (slabs[key]) return slabs[key];
    return {
      service,
      operator,
      minAmount: 100000,
      maxAmount: 200000,
      commission: 2000,
      charge: 200,
      type: 'flat'
    };
  };

  const handleChange = (service: string, operator: string, field: keyof CommissionSlab, value: any) => {
    const key = `${service}_${operator}`;
    setSlabs(prev => ({
      ...prev,
      [key]: {
        ...(prev[key] || getSlab(service, operator)),
        [field]: value
      }
    }));
  };

  const handleSaveCategory = async (category: CategoryInfo) => {
    setSaving(true);
    try {
      const token = localStorage.getItem('token') || sessionStorage.getItem('token');
      for (const operator of category.operators) {
        const slab = getSlab(category.service, operator);
        await fetch(`${API_BASE}/api/v1/commissions`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ ...slab, ownerId: ownerId === 'null' ? null : ownerId })
        });
      }
      alert(`Saved commissions for ${category.title} successfully!`);
      fetchData(); // Refresh to get updated _id values if any
    } catch (error) {
      console.error('Failed to save', error);
      alert('Failed to save commissions.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-10 text-center text-muted-foreground"><RefreshCw className="animate-spin inline-block mr-2" /> Loading Commissions...</div>;
  }

  return (
    <div className="space-y-8">
      {categories.map((category, idx) => (
        <section key={idx} className="bg-card rounded-xl border border-border overflow-hidden shadow-sm">
          <div className="p-5 border-b border-border bg-muted/20 flex items-center justify-between">
            <h2 className="text-lg font-bold text-indigo-950 flex items-center gap-2">
              <Banknote className="h-5 w-5 text-indigo-500" />
              {category.title}
            </h2>
            <button 
              onClick={() => handleSaveCategory(category)}
              disabled={saving}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold shadow flex items-center gap-2 transition-colors disabled:opacity-50"
            >
              {saving ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Save Changes
            </button>
          </div>
          <div className="overflow-x-auto p-4">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/50 text-muted-foreground uppercase text-[10px] font-bold tracking-wider">
                <tr>
                  <th className="px-4 py-3 rounded-tl-lg">Service Name</th>
                  <th className="px-4 py-3">From - Amount</th>
                  <th className="px-4 py-3">To - Amount</th>
                  <th className="px-4 py-3">Commission</th>
                  <th className="px-4 py-3">Charge</th>
                  <th className="px-4 py-3 text-center">Flat</th>
                  <th className="px-4 py-3 text-center rounded-tr-lg">Percentage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {category.operators.map((operator, oIdx) => {
                  const slab = getSlab(category.service, operator);
                  return (
                    <tr key={oIdx} className="hover:bg-muted/20 transition-colors group">
                      <td className="px-4 py-3 font-semibold text-foreground/80">{operator}</td>
                      <td className="px-4 py-3">
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-xs">₹</span>
                          <input 
                            type="number" 
                            className="w-24 pl-7 pr-2 py-1.5 bg-secondary/50 border-0 rounded-md text-xs font-medium focus:ring-1 focus:ring-indigo-500" 
                            value={slab.minAmount}
                            onChange={(e) => handleChange(category.service, operator, 'minAmount', Number(e.target.value))}
                          />
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-xs">₹</span>
                          <input 
                            type="number" 
                            className="w-24 pl-7 pr-2 py-1.5 bg-secondary/50 border-0 rounded-md text-xs font-medium focus:ring-1 focus:ring-indigo-500" 
                            value={slab.maxAmount}
                            onChange={(e) => handleChange(category.service, operator, 'maxAmount', Number(e.target.value))}
                          />
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-xs">₹</span>
                          <input 
                            type="number" 
                            className="w-24 pl-7 pr-2 py-1.5 bg-secondary/50 border-0 rounded-md text-xs font-medium focus:ring-1 focus:ring-indigo-500" 
                            value={slab.commission}
                            onChange={(e) => handleChange(category.service, operator, 'commission', Number(e.target.value))}
                          />
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-xs">₹</span>
                          <input 
                            type="number" 
                            className="w-24 pl-7 pr-2 py-1.5 bg-secondary/50 border-0 rounded-md text-xs font-medium focus:ring-1 focus:ring-indigo-500" 
                            value={slab.charge}
                            onChange={(e) => handleChange(category.service, operator, 'charge', Number(e.target.value))}
                          />
                        </div>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input 
                            type="radio" 
                            name={`${category.service}_${operator}_type`} 
                            className="sr-only peer" 
                            checked={slab.type === 'flat'}
                            onChange={() => handleChange(category.service, operator, 'type', 'flat')}
                          />
                          <div className={`w-5 h-5 rounded flex items-center justify-center transition-colors ${slab.type === 'flat' ? 'bg-indigo-600 text-white' : 'bg-secondary text-transparent'}`}>
                            <CheckCircle className="w-3.5 h-3.5" strokeWidth={3} />
                          </div>
                        </label>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input 
                            type="radio" 
                            name={`${category.service}_${operator}_type`} 
                            className="sr-only peer" 
                            checked={slab.type === 'percentage'}
                            onChange={() => handleChange(category.service, operator, 'type', 'percentage')}
                          />
                          <div className={`w-5 h-5 rounded flex items-center justify-center transition-colors ${slab.type === 'percentage' ? 'bg-indigo-600 text-white' : 'bg-secondary text-transparent'}`}>
                            <Percent className="w-3.5 h-3.5" strokeWidth={3} />
                          </div>
                        </label>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </div>
  );
}
