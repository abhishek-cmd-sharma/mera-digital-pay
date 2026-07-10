const fs = require('fs');

let content = fs.readFileSync('d:/meradigitalapp/apipanel/src/routes/panel.tsx', 'utf8');

// We will replace empty data arrays with dummy data arrays.
const dummyDataReplacement = `
/* ---- Sample table data ---- */
const partnerTableData: any[] = Array(5).fill(0).map((_, i) => ({ id: \`P\${1000 + i}\`, name: \`Partner \${i + 1}\`, phone: '9988776655', status: 'Active', balance: 5000 }));
const kycTableData: any[] = Array(5).fill(0).map((_, i) => ({ id: \`K\${2000 + i}\`, name: \`Adhikari \${i + 1}\`, pan: 'ABCDE1234F', status: 'Pending' }));
const serviceTableData: any[] = Array(5).fill(0).map((_, i) => ({ id: \`S\${3000 + i}\`, name: \`Service \${i + 1}\`, type: 'API', status: 'Active' }));
const fundRequestData: any[] = Array(5).fill(0).map((_, i) => ({ id: \`FR\${4000 + i}\`, partner: \`Partner \${i + 1}\`, amount: 10000, status: 'Pending', date: '2026-08-01' }));
const walletData: any[] = [
  ...Array(3).fill(0).map((_, i) => ({ id: \`W\${5000 + i}\`, partner: \`Partner \${i + 1}\`, type: 'Credit', amount: 5000, balance: 15000, remark: 'Load', date: '2026-08-01' })),
  ...Array(3).fill(0).map((_, i) => ({ id: \`W\${6000 + i}\`, partner: \`Partner \${i + 1}\`, type: 'Debit', amount: 2000, balance: 13000, remark: 'Charge', date: '2026-08-01' }))
];
const payoutData: any[] = Array(5).fill(0).map((_, i) => ({ id: \`PO\${7000 + i}\`, partner: \`Partner \${i + 1}\`, amount: 500, bank: 'SBI', status: 'Success' }));
const bbpsData: any[] = Array(5).fill(0).map((_, i) => ({ id: \`B\${8000 + i}\`, partner: \`Partner \${i + 1}\`, biller: 'Electricity', amount: 1200, status: 'Success' }));
const bankingData: any[] = Array(5).fill(0).map((_, i) => ({ id: \`BNK\${9000 + i}\`, type: 'Account Opening', partner: \`Partner \${i + 1}\`, status: 'In Process' }));
const billingData: any[] = Array(5).fill(0).map((_, i) => ({ id: \`BL\${10000 + i}\`, partner: \`Partner \${i + 1}\`, amount: 350, type: 'GST', status: 'Generated' }));
const txnHistoryData: any[] = Array(10).fill(0).map((_, i) => ({ id: \`TXN\${11000 + i}\`, partner: \`Partner \${i + 1}\`, service: 'AEPS', amount: 5000, status: 'Success', date: '2026-08-01' }));
const complainData: any[] = Array(5).fill(0).map((_, i) => ({ id: \`C\${12000 + i}\`, partner: \`Partner \${i + 1}\`, issue: 'Transaction Failed', status: 'Open' }));
const staffData: any[] = Array(5).fill(0).map((_, i) => ({ id: \`ST\${13000 + i}\`, name: \`Staff \${i + 1}\`, role: 'Support', status: 'Active' }));
`;

content = content.replace(/\/\* ---- Sample table data ---- \*\/(.|\n)*?const staffData: any\[\] = \[\];/g, dummyDataReplacement.trim());

// We also need to fix `fundRequestData` mapping issue if any, or just inserting a generic transaction list below the form sections.
// Let's add a generic Recent Transactions table below the forms in Partner Amount Lock, Partner Amount Wallet Maintain, etc.
const recentTxnsHTML = \`
          <div className="mt-8">
            <h3 className="font-semibold text-sm mb-3">Recent Transactions</h3>
            <div className="bg-card rounded-xl border border-border overflow-hidden">
              <table className="w-full text-sm">
                <thead><tr className="bg-muted/50 border-b border-border"><th className="p-3 text-left">Txn ID</th><th className="p-3 text-left">Amount</th><th className="p-3 text-left">Status</th></tr></thead>
                <tbody>
                  {[1, 2, 3].map(i => (
                    <tr key={i} className="border-b border-border"><td className="p-3">TXN_000\${i}</td><td className="p-3">₹500</td><td className="p-3 text-emerald-500">Success</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
\`;

// Insert after the buttons of the forms
content = content.replace(/Release Amount"\}\n\s*<\/button>\n\s*<\/div>/g, \`Release Amount"}\n            </button>\n          </div>\n\${recentTxnsHTML}\`);
content = content.replace(/Submit\n\s*<\/button>\n\s*<\/div>/g, \`Submit\n            </button>\n          </div>\n\${recentTxnsHTML}\`);
content = content.replace(/Add Package\n\s*<\/button>\n\s*<\/div>/g, \`Add Package\n            </button>\n          </div>\n\${recentTxnsHTML}\`);
content = content.replace(/Add Service\n\s*<\/button>\n\s*<\/div>/g, \`Add Service\n            </button>\n          </div>\n\${recentTxnsHTML}\`);
content = content.replace(/Add Partner\n\s*<\/button>\n\s*<\/div>/g, \`Add Partner\n            </button>\n          </div>\n\${recentTxnsHTML}\`);

fs.writeFileSync('d:/meradigitalapp/apipanel/src/routes/panel.tsx', content);
console.log("Panel.tsx patched with dummy data and tables.");
