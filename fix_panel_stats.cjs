const fs = require('fs');
let content = fs.readFileSync('d:/meradigitalapp/apipanel/src/routes/panel.tsx', 'utf8');

const stats = `
import React from 'react';

const partnerStats = [
  { label: 'Total Partners', value: '0', icon: Users, gradient: 'from-blue-500 to-indigo-600' },
  { label: 'API Partners', value: '0', icon: Key, gradient: 'from-emerald-500 to-teal-600' },
  { label: 'B2B Partners', value: '0', icon: Handshake, gradient: 'from-purple-500 to-violet-600' },
  { label: 'Reseller Partners', value: '0', icon: Layers, gradient: 'from-orange-500 to-amber-600' },
];
const fundStats = [
  { label: 'Total Fund Requests', value: '0', icon: Send, gradient: 'from-cyan-500 to-blue-600' },
  { label: 'Pending Requests', value: '0', icon: FileClock, gradient: 'from-amber-500 to-orange-600' },
  { label: 'Approved Requests', value: '0', icon: FileCheck, gradient: 'from-emerald-500 to-green-600' },
  { label: 'Rejected Requests', value: '0', icon: FileX, gradient: 'from-rose-500 to-red-600' },
];
`;

content = content.replace("const staffData: any[] =", stats + "const staffData: any[] =");

// Also add `import React from 'react'` at the top if it's not there, because of the TS2686 error.
if (!content.includes("import React from")) {
    content = "import React from 'react';\n" + content;
}

fs.writeFileSync('d:/meradigitalapp/apipanel/src/routes/panel.tsx', content);
console.log("Stats fixed in panel.tsx");
