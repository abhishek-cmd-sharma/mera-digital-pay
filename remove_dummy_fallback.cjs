const fs = require('fs');

let indexContent = fs.readFileSync('d:/meradigitalapp/apipanel/src/routes/index.tsx', 'utf8');

const oldTable = 'data={transactions.length > 0 ? transactions : [1,2,3,4,5].map((i: any) => ({ id: `TXN${8823+i}`, number: `987654321${i}`, amount: 299 + i*100, status: "SUCCESS" }))}';

const newTable = 'data={transactions}';

if (indexContent.includes(oldTable)) {
  indexContent = indexContent.replace(oldTable, newTable);
  fs.writeFileSync('d:/meradigitalapp/apipanel/src/routes/index.tsx', indexContent);
  console.log("Removed dummy fallback data");
} else {
  console.log("Could not find dummy fallback data in index.tsx");
}
