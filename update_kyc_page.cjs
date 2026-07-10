const fs = require('fs');
let content = fs.readFileSync('src/routes/panel.tsx', 'utf8');

const regex = /function KYCPage\(\{\s*activePage\s*\}\:\s*\{\s*activePage\:\s*string\s*\}\)\s*\{[\s\S]*?return\s*\(\s*\<\>([\s\S]*?)\<\/\>\s*\)\;\s*\}/;

const newComponent = unction KYCPage({ activePage }: { activePage: string }) {
  const [kycs, setKycs] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchKycs = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch((window.location.hostname === 'localhost' ? 'http://localhost:5000' : 'https://api.meradigitalpay.com') + '/api/v1/kyc/all', {
          headers: { 'Authorization': \Bearer \\ }
        });
        const data = await res.json();
        if (data && data.success && data.data && data.data.docs) {
          setKycs(data.data.docs);
        } else if (Array.isArray(data)) {
          setKycs(data);
        }
      } catch (err) {
        console.error("Failed to fetch KYCs", err);
      } finally {
        setLoading(false);
      }
    };
    fetchKycs();
  }, []);

  const filtered = activePage === "Pending partner ekyc" ? kycs.filter(k => k.status === "pending") :
    activePage === "Approve partner ekyc" ? kycs.filter(k => k.status === "verified" || k.status === "Approved") :
      activePage === "Reject partner ekyc" ? kycs.filter(k => k.status === "rejected" || k.status === "Rejected") :
        kycs;

  const statusIcon = activePage.includes("Pending") ? <Clock className="h-5 w-5 text-amber-500" /> :
    activePage.includes("Approve") ? <CheckCircle2 className="h-5 w-5 text-emerald-500" /> :
      activePage.includes("Reject") ? <XCircle className="h-5 w-5 text-rose-500" /> :
        <Trash2 className="h-5 w-5 text-gray-500" />;

  return (
    <>
      <section className="bg-card rounded-xl border border-border p-4 flex items-center gap-3">
        {statusIcon}
        <h2 className="font-semibold text-base">{activePage}</h2>
        <span className="text-xs bg-muted px-3 py-1 rounded-full font-semibold ml-auto">{loading ? "Loading..." : \\ Records\}</span>
      </section>
      <section className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50 border-b border-border">
                {["KYC ID", "Partner Name", "Aadhaar", "Status", "Date", "Actions"].map(h => (
                  <th key={h} className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((k, idx) => (
                <tr key={k._id || idx} className={\order-b border-border hover:bg-muted/30 transition-colors \\}>
                  <td className="px-4 py-3 font-mono text-xs">{k._id ? k._id.toString().slice(-8).toUpperCase() : 'N/A'}</td>
                  <td className="px-4 py-3 font-medium">{k.firstName} {k.lastName}</td>
                  <td className="px-4 py-3 font-mono text-xs">{k.aadhaarKyc?.aadhaarNumber || 'N/A'}</td>
                  <td className="px-4 py-3"><StatusBadge status={k.status === 'pending' ? 'Pending' : k.status === 'verified' ? 'Approved' : k.status === 'rejected' ? 'Rejected' : k.status} /></td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{new Date(k.createdAt).toLocaleDateString()}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <ActionBtn icon={CheckCircle2} color="green" />
                      <ActionBtn icon={XCircle} color="red" />
                      <ActionBtn icon={FileText} color="blue" />
                    </div>
                  </td>
                </tr>
              ))}
              {!loading && filtered.length === 0 && (
                <tr><td colSpan={6} className="text-center py-8 text-muted-foreground">No records found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
};

content = content.replace(regex, newComponent);
fs.writeFileSync('src/routes/panel.tsx', content);
