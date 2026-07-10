const fs = require('fs');

let content = fs.readFileSync('d:/meradigitalapp/apipanel/src/routes/panel.tsx', 'utf8');

const advancedTableComponent = `
function AdvancedTransactionTable({ title, icon: Icon, data, columns, renderRow, services = [] }: any) {
  const [fromDate, setFromDate] = React.useState("");
  const [toDate, setToDate] = React.useState("");
  const [status, setStatus] = React.useState("All");
  const [service, setService] = React.useState("All");
  const [search, setSearch] = React.useState("");

  const filteredData = data.filter((item: any) => {
    if (status !== "All" && item.status && item.status.toLowerCase() !== status.toLowerCase()) return false;
    if (service !== "All" && item.type !== service && item.category !== service && item.service !== service && item.biller !== service) return false;
    if (search && !JSON.stringify(item).toLowerCase().includes(search.toLowerCase())) return false;
    if (fromDate && item.date && new Date(item.date) < new Date(fromDate)) return false;
    if (toDate && item.date && new Date(item.date) > new Date(toDate)) return false;
    return true;
  });

  return (
    <div className="flex flex-col gap-4">
      {/* HEADER & FILTERS */}
      <section className="bg-card rounded-xl border border-border p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5 pb-4 border-b border-border">
          <h2 className="font-bold text-lg flex items-center gap-2 text-foreground">
            {Icon && <Icon className="h-5 w-5 text-blue-500" />} {title}
          </h2>
          <div className="bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full text-xs font-bold border border-blue-100 dark:border-blue-800">
            {filteredData.length} Records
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

      {/* TABLE */}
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
              {filteredData.length > 0 ? filteredData.map((row: any, idx: number) => renderRow(row, idx)) : (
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

function ModernStatusBadge({ status }: { status: string }) {
  const s = (status || "").toLowerCase();
  if (s === "success" || s === "completed" || s === "active" || s === "approved") return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800"><CheckCircle2 className="h-3.5 w-3.5" /> {status}</span>;
  if (s === "pending" || s === "in process" || s === "open") return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-600 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800"><Clock className="h-3.5 w-3.5" /> {status}</span>;
  if (s === "failed" || s === "rejected" || s === "closed") return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-600 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800"><XCircle className="h-3.5 w-3.5" /> {status}</span>;
  return <span className="px-2 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-700">{status}</span>;
}
`;

if (!content.includes('function AdvancedTransactionTable')) {
  content = content.replace('function UnifiedPanel() {', advancedTableComponent + '\n\nfunction UnifiedPanel() {');
}

const bbpsReplacement = 
'function BBPSRequestPage({ activePage }: { activePage: string }) {\n' +
'  return (\n' +
'    <AdvancedTransactionTable \n' +
'      title={activePage} \n' +
'      icon={Receipt} \n' +
'      data={bbpsData} \n' +
'      services={["API", "Reseller", "Electricity", "Water", "Gas"]} \n' +
'      columns={["ID", "Partner", "Type", "Biller", "Amount", "Status", "Actions"]} \n' +
'      renderRow={(b: any, idx: number) => (\n' +
'        <tr key={b.id} className={`border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`}>\n' +
'          <td className="px-4 py-3.5 font-mono text-xs">{b.id}</td>\n' +
'          <td className="px-4 py-3.5 font-semibold text-foreground">{b.partner}</td>\n' +
'          <td className="px-4 py-3.5"><span className="px-2 py-0.5 rounded-md text-xs font-semibold bg-blue-100 text-blue-800">{b.type}</span></td>\n' +
'          <td className="px-4 py-3.5 text-sm">{b.biller}</td>\n' +
'          <td className="px-4 py-3.5 font-bold">₹{b.amount}</td>\n' +
'          <td className="px-4 py-3.5"><ModernStatusBadge status={b.status} /></td>\n' +
'          <td className="px-4 py-3.5"><button className="text-blue-500 hover:bg-blue-50 p-1.5 rounded"><FileText className="h-4 w-4" /></button></td>\n' +
'        </tr>\n' +
'      )}\n' +
'    />\n' +
'  );\n' +
'}';

content = content.replace(/function BBPSRequestPage[\s\S]*?function BankingPage/, bbpsReplacement + '\n\nfunction BankingPage');

const payoutReplacement = 
'function PayoutRequestPage({ activePage }: { activePage: string }) {\n' +
'  return (\n' +
'    <AdvancedTransactionTable \n' +
'      title={activePage} \n' +
'      icon={Banknote} \n' +
'      data={payoutData} \n' +
'      services={["API", "B2B", "Reseller", "IMPS", "NEFT"]} \n' +
'      columns={["ID", "Partner", "Type", "Amount", "Bank", "Status", "Actions"]} \n' +
'      renderRow={(p: any, idx: number) => (\n' +
'        <tr key={p.id} className={`border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`}>\n' +
'          <td className="px-4 py-3.5 font-mono text-xs">{p.id}</td>\n' +
'          <td className="px-4 py-3.5 font-semibold text-foreground">{p.partner}</td>\n' +
'          <td className="px-4 py-3.5"><span className="px-2 py-0.5 rounded-md text-xs font-semibold bg-purple-100 text-purple-800">{p.type || "Payout"}</span></td>\n' +
'          <td className="px-4 py-3.5 font-bold">₹{p.amount}</td>\n' +
'          <td className="px-4 py-3.5 text-sm">{p.bank}</td>\n' +
'          <td className="px-4 py-3.5"><ModernStatusBadge status={p.status} /></td>\n' +
'          <td className="px-4 py-3.5"><button className="text-blue-500 hover:bg-blue-50 p-1.5 rounded"><FileText className="h-4 w-4" /></button></td>\n' +
'        </tr>\n' +
'      )}\n' +
'    />\n' +
'  );\n' +
'}';
content = content.replace(/function PayoutRequestPage[\s\S]*?function BBPSRequestPage/, payoutReplacement + '\n\nfunction BBPSRequestPage');

const fundRequestReplacement = 
'function FundRequestPage({ activePage }: { activePage: string }) {\n' +
'  return (\n' +
'    <AdvancedTransactionTable \n' +
'      title={activePage} \n' +
'      icon={Send} \n' +
'      data={fundRequestData} \n' +
'      services={["API", "B2B", "Reseller"]} \n' +
'      columns={["ID", "Partner", "Type", "Amount", "Date", "Status", "Actions"]} \n' +
'      renderRow={(f: any, idx: number) => (\n' +
'        <tr key={f.id} className={`border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`}>\n' +
'          <td className="px-4 py-3.5 font-mono text-xs">{f.id}</td>\n' +
'          <td className="px-4 py-3.5 font-semibold text-foreground">{f.partner}</td>\n' +
'          <td className="px-4 py-3.5"><span className="px-2 py-0.5 rounded-md text-xs font-semibold bg-gray-100 text-gray-800">{f.type || "Request"}</span></td>\n' +
'          <td className="px-4 py-3.5 font-bold">₹{f.amount}</td>\n' +
'          <td className="px-4 py-3.5 text-xs text-muted-foreground">{f.date}</td>\n' +
'          <td className="px-4 py-3.5"><ModernStatusBadge status={f.status} /></td>\n' +
'          <td className="px-4 py-3.5"><div className="flex gap-2"><button className="text-emerald-500 hover:bg-emerald-50 p-1.5 rounded"><CheckCircle2 className="h-4 w-4" /></button><button className="text-rose-500 hover:bg-rose-50 p-1.5 rounded"><XCircle className="h-4 w-4" /></button></div></td>\n' +
'        </tr>\n' +
'      )}\n' +
'    />\n' +
'  );\n' +
'}';
content = content.replace(/function FundRequestPage[\s\S]*?function PayoutRequestPage/, fundRequestReplacement + '\n\nfunction PayoutRequestPage');

const oldRecentTxns = 
'          <div className="mt-8">\n' +
'            <h3 className="font-semibold text-sm mb-3">Recent Transactions</h3>\n' +
'            <div className="bg-card rounded-xl border border-border overflow-hidden">\n' +
'              <table className="w-full text-sm">\n' +
'                <thead><tr className="bg-muted/50 border-b border-border"><th className="p-3 text-left">Txn ID</th><th className="p-3 text-left">Amount</th><th className="p-3 text-left">Status</th></tr></thead>\n' +
'                <tbody>\n' +
'                  {[1, 2, 3].map(i => (\n' +
'                    <tr key={i} className="border-b border-border"><td className="p-3">TXN_000{i}</td><td className="p-3">₹500</td><td className="p-3 text-emerald-500">Success</td></tr>\n' +
'                  ))}\n' +
'                </tbody>\n' +
'              </table>\n' +
'            </div>\n' +
'          </div>';

const newRecentTxns = 
'          <div className="mt-8">\n' +
'            <AdvancedTransactionTable title="Recent Transactions" data={walletData} columns={["Txn ID", "Partner", "Type", "Amount", "Status"]} renderRow={(t: any, idx: number) => (\n' +
'              <tr key={idx} className="border-b border-border hover:bg-muted/30">\n' +
'                <td className="px-4 py-3 text-xs font-mono">{t.id}</td>\n' +
'                <td className="px-4 py-3 font-semibold">{t.partner}</td>\n' +
'                <td className="px-4 py-3">{t.type}</td>\n' +
'                <td className="px-4 py-3 font-bold">₹{t.amount}</td>\n' +
'                <td className="px-4 py-3"><ModernStatusBadge status={t.status || "Success"} /></td>\n' +
'              </tr>\n' +
'            )} />\n' +
'          </div>';

content = content.split(oldRecentTxns).join(newRecentTxns);

fs.writeFileSync('d:/meradigitalapp/apipanel/src/routes/panel.tsx', content);
console.log("Modern transaction screens patched safely");
