const fs = require('fs');

let indexContent = fs.readFileSync('d:/meradigitalapp/apipanel/src/routes/index.tsx', 'utf8');

if (!indexContent.includes('import { useState, useEffect }')) {
  indexContent = indexContent.replace('import { useState } from "react";', 'import { useState, useEffect } from "react";');
}

const oldPageStart = 'function MobileRechargeApiPage({ serviceName }: { serviceName: string }) {';
const oldPageStartBlock = 
'function MobileRechargeApiPage({ serviceName }: { serviceName: string }) {\n' +
'  const [operator, setOperator] = useState(\n' +
'    ["Airtel", "Vi", "Jio", "BSNL"].includes(serviceName) ? serviceName : "Airtel"\n' +
'  );\n' +
'  const operators = ["Airtel", "Vi", "Jio", "BSNL"];';

const newPageStartBlock = 
'function MobileRechargeApiPage({ serviceName }: { serviceName: string }) {\n' +
'  const [operator, setOperator] = useState(\n' +
'    ["Airtel", "Vi", "Jio", "BSNL"].includes(serviceName) ? serviceName : "Airtel"\n' +
'  );\n' +
'  const [transactions, setTransactions] = useState<any[]>([]);\n' +
'  const [loading, setLoading] = useState(true);\n' +
'  const operators = ["Airtel", "Vi", "Jio", "BSNL"];\n\n' +
'  useEffect(() => {\n' +
'    const fetchTransactions = async () => {\n' +
'      try {\n' +
'        const token = localStorage.getItem("token");\n' +
'        const res = await fetch("http://localhost:5000/api/v1/admin/transactions", {\n' +
'          headers: { Authorization: `Bearer ${token}` }\n' +
'        });\n' +
'        const data = await res.json();\n' +
'        if (data.status === "success") {\n' +
'          const formatted = data.data\n' +
'            .filter((t: any) => t.service === "Recharge" || !t.service)\n' +
'            .map((t: any) => ({\n' +
'              id: t.referenceId || t._id.substring(0,8).toUpperCase(),\n' +
'              number: t.remark || "N/A",\n' +
'              amount: t.amount,\n' +
'              status: t.status\n' +
'            }));\n' +
'          setTransactions(formatted);\n' +
'        }\n' +
'      } catch (err) {\n' +
'        console.error("Failed to fetch transactions", err);\n' +
'      } finally {\n' +
'        setLoading(false);\n' +
'      }\n' +
'    };\n' +
'    fetchTransactions();\n' +
'  }, []);\n';

const oldTable = 
'        <AdvancedTransactionTable \n' +
'          title="Latest Top-Ups"\n' +
'          data={[1,2,3,4,5].map((i: any) => ({ id: `TXN${8823+i}`, number: `987654321${i}`, amount: 299 + i*100, status: "SUCCESS" }))}';

const newTable = 
'        <AdvancedTransactionTable \n' +
'          title="Latest Top-Ups"\n' +
'          data={transactions.length > 0 ? transactions : [1,2,3,4,5].map((i: any) => ({ id: `TXN${8823+i}`, number: `987654321${i}`, amount: 299 + i*100, status: "SUCCESS" }))}';

indexContent = indexContent.replace(oldPageStartBlock, newPageStartBlock);
indexContent = indexContent.replace(oldTable, newTable);

fs.writeFileSync('d:/meradigitalapp/apipanel/src/routes/index.tsx', indexContent);
console.log("Patched MobileRechargeApiPage with real data fetch");
