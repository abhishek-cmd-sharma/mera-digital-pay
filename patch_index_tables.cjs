const fs = require('fs');

// Fix panel.tsx
let panelContent = fs.readFileSync('d:/meradigitalapp/apipanel/src/routes/panel.tsx', 'utf8');

// Remove the inline declaration of AdvancedTransactionTable and ModernStatusBadge
const startStr = 'function AdvancedTransactionTable({ title, icon: Icon, data, columns, renderRow, services = [] }: any) {';
const endStr = 'function UnifiedPanel() {';
if (panelContent.includes(startStr)) {
  const parts = panelContent.split(startStr);
  const secondPart = parts[1].substring(parts[1].indexOf(endStr));
  
  panelContent = parts[0] + 'import { AdvancedTransactionTable, ModernStatusBadge } from "../components/AdvancedTransactionTable";\n\n' + secondPart;
  fs.writeFileSync('d:/meradigitalapp/apipanel/src/routes/panel.tsx', panelContent);
}

// Fix index.tsx
let indexContent = fs.readFileSync('d:/meradigitalapp/apipanel/src/routes/index.tsx', 'utf8');

if (!indexContent.includes('import { AdvancedTransactionTable')) {
  indexContent = indexContent.replace('import { Smartphone,', 'import { AdvancedTransactionTable, ModernStatusBadge } from "../components/AdvancedTransactionTable";\nimport { Smartphone,');
}

// Replace Latest Top-Ups table in index.tsx
const oldTopups = 
'      <div className="bg-card rounded-xl border border-border shadow-sm p-5">\n' +
'        <h3 className="font-bold mb-4">Latest Top-Ups</h3>\n' +
'        <table className="w-full text-sm">\n' +
'          <thead>\n' +
'            <tr className="border-b border-border text-muted-foreground text-left">\n' +
'              <th className="pb-2 font-medium">Txn ID</th>\n' +
'              <th className="pb-2 font-medium">Number</th>\n' +
'              <th className="pb-2 font-medium">Amount</th>\n' +
'              <th className="pb-2 font-medium">Status</th>\n' +
'            </tr>\n' +
'          </thead>\n' +
'          <tbody>\n' +
'            {[1,2,3,4,5].map((i: any) => (\n' +
'              <tr key={i} className="border-b border-border/50 last:border-0">\n' +
'                <td className="py-3 font-mono text-xs">TXN{8823+i}</td>\n' +
'                <td className="py-3">987654321{i}</td>\n' +
'                <td className="py-3 font-bold">₹{299 + i*100}</td>\n' +
'                <td className="py-3"><span className="text-green-600 bg-green-100 px-2 py-1 rounded text-xs">SUCCESS</span></td>\n' +
'              </tr>\n' +
'            ))}\n' +
'          </tbody>\n' +
'        </table>\n' +
'      </div>';

const newTopups = 
'      <div className="mt-4">\n' +
'        <AdvancedTransactionTable \n' +
'          title="Latest Top-Ups"\n' +
'          data={[1,2,3,4,5].map((i: any) => ({ id: `TXN${8823+i}`, number: `987654321${i}`, amount: 299 + i*100, status: "SUCCESS" }))}\n' +
'          columns={["Txn ID", "Number", "Amount", "Status"]}\n' +
'          renderRow={(row: any, idx: number) => (\n' +
'            <tr key={idx} className={`border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`}>\n' +
'              <td className="px-4 py-3.5 font-mono text-xs">{row.id}</td>\n' +
'              <td className="px-4 py-3.5 font-medium">{row.number}</td>\n' +
'              <td className="px-4 py-3.5 font-bold">₹{row.amount}</td>\n' +
'              <td className="px-4 py-3.5"><ModernStatusBadge status={row.status} /></td>\n' +
'            </tr>\n' +
'          )}\n' +
'        />\n' +
'      </div>';

if (indexContent.includes(oldTopups)) {
  indexContent = indexContent.split(oldTopups).join(newTopups);
} else {
  // Try regex if exact match fails
  const regexTopups = /<div className="bg-card rounded-xl border border-border shadow-sm p-5">\s*<h3 className="font-bold mb-4">Latest Top-Ups<\/h3>[\s\S]*?<\/div>/;
  if (regexTopups.test(indexContent)) {
     indexContent = indexContent.replace(regexTopups, newTopups);
  }
}

fs.writeFileSync('d:/meradigitalapp/apipanel/src/routes/index.tsx', indexContent);
console.log("Extracted component and patched index.tsx");
