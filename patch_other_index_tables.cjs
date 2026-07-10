const fs = require('fs');
let indexContent = fs.readFileSync('d:/meradigitalapp/apipanel/src/routes/index.tsx', 'utf8');

// Table 0: AEPS
const oldAeps = `<table className="w-full text-sm">
          <thead className="bg-muted text-muted-foreground text-xs uppercase font-semibold">
            <tr>
              <th className="p-4 text-left rounded-tl-lg">Reference</th>
              <th className="p-4 text-left">Aadhaar Last 4</th>
              <th className="p-4 text-left">Bank</th>
              <th className="p-4 text-left">Retailer</th>
              <th className="p-4 text-left">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {[1,2,3,4,5].map((i: any) => (
              <tr key={i} className="hover:bg-muted/30">
                <td className="p-4 font-mono text-xs">AEPS_{34343+i}</td>
                <td className="p-4 font-bold text-muted-foreground">XXXX-{1000+i}</td>
                <td className="p-4">State Bank of India</td>
                <td className="p-4">Retailer_{i}</td>
                <td className="p-4">
                  <span className="text-emerald-600 font-semibold text-xs border border-emerald-200 bg-emerald-50 px-2 py-1 rounded">Approved</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>`;

const newAeps = `
<div className="mt-4">
  <AdvancedTransactionTable 
    title="AEPS Transactions"
    data={[1,2,3,4,5].map((i: any) => ({ ref: \`AEPS_\${34343+i}\`, aadhaar: \`XXXX-\${1000+i}\`, bank: 'State Bank of India', retailer: \`Retailer_\${i}\`, status: 'Approved' }))}
    columns={["Reference", "Aadhaar Last 4", "Bank", "Retailer", "Status"]}
    renderRow={(row: any, idx: number) => (
      <tr key={idx} className={\`border-b border-border hover:bg-muted/30 transition-colors \${idx % 2 === 0 ? "bg-background" : ""}\`}>
        <td className="px-4 py-3.5 font-mono text-xs">{row.ref}</td>
        <td className="px-4 py-3.5 font-bold text-muted-foreground">{row.aadhaar}</td>
        <td className="px-4 py-3.5 font-medium">{row.bank}</td>
        <td className="px-4 py-3.5 text-sm">{row.retailer}</td>
        <td className="px-4 py-3.5"><ModernStatusBadge status={row.status} /></td>
      </tr>
    )}
  />
</div>`;

indexContent = indexContent.split(oldAeps).join(newAeps);

// Table 1: BBPS
const oldBbps = `<table className="w-full text-sm">
            <tbody>
              {[1,2,3,4,5].map((i: any) => (
                <tr key={i} className="border-b border-border/50 last:border-0 hover:bg-muted/20">
                  <td className="p-4">
                    <p className="font-bold">{serviceName} Board</p>
                    <p className="text-xs text-muted-foreground">Consumer: {9876543+i}</p>
                  </td>
                  <td className="p-4 font-mono text-xs">BBPS_REF_{i}99</td>
                  <td className="p-4 font-bold">₹{1200 + i*50}</td>
                  <td className="p-4 text-right">
                    <span className="text-xs font-bold text-emerald-600">PAID</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>`;

const newBbps = `
<div className="mt-4">
  <AdvancedTransactionTable 
    title="BBPS Transactions"
    data={[1,2,3,4,5].map((i: any) => ({ biller: \`\${serviceName} Board\`, consumer: \`\${9876543+i}\`, ref: \`BBPS_REF_\${i}99\`, amount: 1200 + i*50, status: "Success" }))}
    columns={["Biller & Consumer", "Reference", "Amount", "Status"]}
    renderRow={(row: any, idx: number) => (
      <tr key={idx} className={\`border-b border-border hover:bg-muted/30 transition-colors \${idx % 2 === 0 ? "bg-background" : ""}\`}>
        <td className="px-4 py-3.5">
          <p className="font-bold">{row.biller}</p>
          <p className="text-xs text-muted-foreground">Consumer: {row.consumer}</p>
        </td>
        <td className="px-4 py-3.5 font-mono text-xs">{row.ref}</td>
        <td className="px-4 py-3.5 font-bold">₹{row.amount}</td>
        <td className="px-4 py-3.5"><ModernStatusBadge status={row.status} /></td>
      </tr>
    )}
  />
</div>`;

indexContent = indexContent.split(oldBbps).join(newBbps);

// Table 2: Payout
const oldPayout = `<table className="w-full text-sm text-left">
          <thead className="text-xs text-muted-foreground uppercase border-b border-border">
            <tr>
              <th className="p-4">Account Details</th>
              <th className="p-4">Partner</th>
              <th className="p-4">Mode</th>
              <th className="p-4">Amount</th>
              <th className="p-4 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {[1,2,3,4,5].map((i: any) => (
              <tr key={i}>
                <td className="p-4">
                  <p className="font-mono font-medium">11223344556{i}</p>
                  <p className="text-xs text-muted-foreground">IFSC: SBIN0001234</p>
                </td>
                <td className="p-4 font-semibold">B2B Partner {i}</td>
                <td className="p-4"><span className="bg-muted px-2 py-1 rounded text-xs">IMPS</span></td>
                <td className="p-4 font-bold text-foreground">₹{50000 * i}</td>
                <td className="p-4 text-right">
                  <span className="text-emerald-600 bg-emerald-50 px-2 py-1 rounded text-xs font-bold border border-emerald-100">PROCESSED</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>`;

const newPayout = `
<div className="mt-4">
  <AdvancedTransactionTable 
    title="Payouts"
    data={[1,2,3,4,5].map((i: any) => ({ acc: \`11223344556\${i}\`, ifsc: "SBIN0001234", partner: \`B2B Partner \${i}\`, mode: "IMPS", amount: 50000 * i, status: "Success" }))}
    columns={["Account Details", "Partner", "Mode", "Amount", "Status"]}
    renderRow={(row: any, idx: number) => (
      <tr key={idx} className={\`border-b border-border hover:bg-muted/30 transition-colors \${idx % 2 === 0 ? "bg-background" : ""}\`}>
        <td className="px-4 py-3.5">
          <p className="font-mono font-medium">{row.acc}</p>
          <p className="text-xs text-muted-foreground">IFSC: {row.ifsc}</p>
        </td>
        <td className="px-4 py-3.5 font-semibold">{row.partner}</td>
        <td className="px-4 py-3.5"><span className="bg-muted px-2 py-1 rounded text-xs">{row.mode}</span></td>
        <td className="px-4 py-3.5 font-bold">₹{row.amount}</td>
        <td className="px-4 py-3.5"><ModernStatusBadge status={row.status} /></td>
      </tr>
    )}
  />
</div>`;

indexContent = indexContent.split(oldPayout).join(newPayout);

// Table 3: Travel
const oldTravel = `<table className="w-full text-sm text-left">
          <thead className="bg-muted text-muted-foreground text-xs uppercase">
            <tr>
              <th className="p-4">PNR / Ref</th>
              <th className="p-4">Sector</th>
              <th className="p-4">Travel Date</th>
              <th className="p-4">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {[1,2,3,4,5].map((i: any) => (
              <tr key={i} className="hover:bg-muted/50">
                <td className="p-4 font-bold text-sky-600">PNR889{i}XZ</td>
                <td className="p-4">DEL &rarr; BOM</td>
                <td className="p-4 text-muted-foreground">12 Aug 2026</td>
                <td className="p-4 font-semibold">₹4,500</td>
              </tr>
            ))}
          </tbody>
        </table>`;

const newTravel = `
<div className="mt-4">
  <AdvancedTransactionTable 
    title="Travel Bookings"
    data={[1,2,3,4,5].map((i: any) => ({ pnr: \`PNR889\${i}XZ\`, sector: "DEL → BOM", date: "12 Aug 2026", amount: 4500, status: "Success" }))}
    columns={["PNR / Ref", "Sector", "Travel Date", "Amount", "Status"]}
    renderRow={(row: any, idx: number) => (
      <tr key={idx} className={\`border-b border-border hover:bg-muted/30 transition-colors \${idx % 2 === 0 ? "bg-background" : ""}\`}>
        <td className="px-4 py-3.5 font-bold text-sky-600">{row.pnr}</td>
        <td className="px-4 py-3.5">{row.sector}</td>
        <td className="px-4 py-3.5 text-muted-foreground">{row.date}</td>
        <td className="px-4 py-3.5 font-bold">₹{row.amount}</td>
        <td className="px-4 py-3.5"><ModernStatusBadge status={row.status} /></td>
      </tr>
    )}
  />
</div>`;

indexContent = indexContent.split(oldTravel).join(newTravel);

// Table 4: Other Apps
const oldOther = `<table className="w-full text-sm">
          <tbody>
            {[1,2,3,4,5].map((i: any) => (
              <tr key={i} className="border-b border-border last:border-0">
                <td className="p-3">
                  <p className="font-bold">Applicant {i}</p>
                  <p className="text-xs text-muted-foreground">ID: APP_2026_{i}</p>
                </td>
                <td className="p-3">Partner_WL_{i}</td>
                <td className="p-3 text-right">
                  <span className="px-2 py-1 bg-amber-100 text-amber-700 text-xs font-bold rounded">IN REVIEW</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>`;

const newOther = `
<div className="mt-4">
  <AdvancedTransactionTable 
    title="Recent Applications"
    data={[1,2,3,4,5].map((i: any) => ({ name: \`Applicant \${i}\`, appId: \`APP_2026_\${i}\`, partner: \`Partner_WL_\${i}\`, status: "Pending" }))}
    columns={["Applicant", "Partner", "Status"]}
    renderRow={(row: any, idx: number) => (
      <tr key={idx} className={\`border-b border-border hover:bg-muted/30 transition-colors \${idx % 2 === 0 ? "bg-background" : ""}\`}>
        <td className="px-4 py-3.5">
          <p className="font-bold">{row.name}</p>
          <p className="text-xs text-muted-foreground">ID: {row.appId}</p>
        </td>
        <td className="px-4 py-3.5">{row.partner}</td>
        <td className="px-4 py-3.5"><ModernStatusBadge status={row.status} /></td>
      </tr>
    )}
  />
</div>`;

indexContent = indexContent.split(oldOther).join(newOther);

fs.writeFileSync('d:/meradigitalapp/apipanel/src/routes/index.tsx', indexContent);
console.log("Patched all other tables in index.tsx");
