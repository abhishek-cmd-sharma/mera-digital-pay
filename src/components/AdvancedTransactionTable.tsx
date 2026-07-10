import React, { useState, useEffect } from 'react';
import { Search, CheckCircle2, Clock, XCircle, RefreshCcw } from 'lucide-react';
import { apiUrl, authHeaders } from '../lib/api-config';

export function ModernStatusBadge({ status }: { status: string }) {
  const s = (status || "").toLowerCase();
  if (s === "success" || s === "completed" || s === "active" || s === "approved" || s === "SUCCESS") return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800"><CheckCircle2 className="h-3.5 w-3.5" /> {status}</span>;
  if (s === "pending" || s === "in process" || s === "open" || s === "PENDING") return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-600 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800"><Clock className="h-3.5 w-3.5" /> {status}</span>;
  if (s === "failed" || s === "rejected" || s === "closed" || s === "FAILED") return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-600 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800"><XCircle className="h-3.5 w-3.5" /> {status}</span>;
  return <span className="px-2 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-700">{status}</span>;
}

export function AdvancedTransactionTable({ title, icon: Icon, columns, renderRow, services = [], defaultService = "" }: any) {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [status, setStatus] = useState("All");
  const [service, setService] = useState("All");
  const [search, setSearch] = useState("");
  
  const [fetchedData, setFetchedData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      // Always fetch from the standard endpoint which we know exists and returns all recent transactions for the user
      const url = apiUrl('/api/v1/b2b/transactions');
      const res = await fetch(url, { headers: authHeaders() });
      const json = await res.json();
      console.log('Transactions API Response:', json);
      
      let raw = [];
      if (Array.isArray(json)) {
        raw = json;
      } else if (json.status === 'success' || json.success) {
        raw = json.data || json.transactions || [];
      }

      // Map raw MongoDB ApiTransaction objects to expected table format
      const mapped = raw.map((txn: any) => {
        let num = "--";
        if (txn.requestBody) {
          num = txn.requestBody.mobile || txn.requestBody.account || txn.requestBody.aadhaar || txn.requestBody.customer || "--";
        }
        
        let stat = "Pending";
        if (txn.responseBody && txn.responseBody.status) {
          stat = txn.responseBody.status;
        } else if (txn.status) {
          stat = txn.status;
        } else if (txn.responseStatus === 200) {
          stat = "Success";
        }
        
        // Extract a simple service name from the endpoint for filtering
        let svc = txn.service || "";
        if (!svc && txn.endpoint) {
           if (txn.endpoint.includes('recharge')) svc = 'recharge';
           else if (txn.endpoint.includes('nsdl')) svc = 'nsdl';
           else if (txn.endpoint.includes('bbps')) svc = 'bbps';
           else if (txn.endpoint.includes('payout')) svc = 'payout';
           else if (txn.endpoint.includes('travel')) svc = 'travel';
           else if (txn.endpoint.includes('aeps')) svc = 'aeps';
        }

        return {
          ...txn,
          referenceId: txn.referenceId || txn._id || "--",
          number: txn.number || num,
          amount: txn.amount || txn.cost || 0,
          status: txn.status || stat,
          service: svc,
          date: txn.createdAt || txn.date || new Date().toISOString()
        };
      });
      
      setFetchedData(mapped);
    } catch (e) {
      console.error("Error fetching transactions", e);
      setFetchedData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const filteredData = fetchedData.filter((item: any) => {
    // Service Filter
    const activeService = service !== "All" ? service : (defaultService && defaultService !== "all" ? defaultService : "All");
    if (activeService !== "All") {
      const ep = (item.endpoint || item.service || "").toLowerCase();
      if (!ep.includes(activeService.toLowerCase())) return false;
    }
    
    // Status Filter
    if (status !== "All") {
       if ((item.status || "").toLowerCase() !== status.toLowerCase()) return false;
    }
    
    // Search Filter
    if (search) {
       const str = JSON.stringify(item).toLowerCase();
       if (!str.includes(search.toLowerCase())) return false;
    }
    
    // Date Filter
    if (fromDate && item.date && new Date(item.date) < new Date(fromDate)) return false;
    if (toDate && item.date && new Date(item.date) > new Date(toDate + "T23:59:59")) return false;
    
    return true;
  });

  return (
    <div className="flex flex-col gap-4 w-full">
      <section className="bg-card rounded-xl border border-border p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5 pb-4 border-b border-border">
          <h2 className="font-bold text-lg flex items-center gap-2 text-foreground">
            {Icon && <Icon className="h-5 w-5 text-blue-500" />} {title}
          </h2>
          <div className="flex items-center gap-3">
            <button onClick={fetchTransactions} disabled={loading} className="p-2 bg-muted rounded-full hover:bg-muted/80 disabled:opacity-50">
              <RefreshCcw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <div className="bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full text-xs font-bold border border-blue-100 dark:border-blue-800">
              {filteredData.length} Records
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-muted-foreground">From Date</label>
            <input type="date" value={fromDate} onChange={e => setFromDate(e.target.value)} className="w-full text-sm px-3 py-2 rounded-lg border border-border bg-background outline-none focus:border-blue-500 transition-colors" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-muted-foreground">To Date</label>
            <input type="date" value={toDate} onChange={e => setToDate(e.target.value)} className="w-full text-sm px-3 py-2 rounded-lg border border-border bg-background outline-none focus:border-blue-500 transition-colors" />
          </div>
          
          {services.length > 0 && (
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-muted-foreground">Service / Type</label>
              <select value={service} onChange={e => setService(e.target.value)} className="w-full text-sm px-3 py-2 rounded-lg border border-border bg-background outline-none focus:border-blue-500 transition-colors">
                <option value="All">All Services</option>
                {services.map((s: string) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-muted-foreground">Status</label>
            <select value={status} onChange={e => setStatus(e.target.value)} className="w-full text-sm px-3 py-2 rounded-lg border border-border bg-background outline-none focus:border-blue-500 transition-colors">
              <option value="All">All Statuses</option>
              <option value="Success">Success</option>
              <option value="Pending">Pending</option>
              <option value="Failed">Failed</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-muted-foreground">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input type="text" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} className="w-full text-sm pl-9 pr-3 py-2 rounded-lg border border-border bg-background outline-none focus:border-blue-500 transition-colors" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50 border-b border-border">
                {columns.map((h: string) => (
                  <th key={h} className="text-left px-4 py-3.5 font-bold text-xs uppercase tracking-wider text-muted-foreground whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={columns.length} className="px-4 py-12 text-center text-muted-foreground">
                    <RefreshCcw className="h-6 w-6 animate-spin mx-auto opacity-50" />
                  </td>
                </tr>
              ) : filteredData.length > 0 ? (
                filteredData.map((row: any, idx: number) => renderRow(row, idx))
              ) : (
                <tr>
                  <td colSpan={columns.length} className="px-4 py-12 text-center text-muted-foreground">
                    <div className="flex flex-col items-center gap-2">
                      <Search className="h-8 w-8 opacity-20" />
                      <p>No transactions found for the selected filters.</p>
                      <button onClick={() => { setFromDate(""); setToDate(""); setStatus("All"); setService("All"); setSearch(""); }} className="text-blue-500 hover:underline mt-2 text-sm font-semibold">Clear Filters</button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
