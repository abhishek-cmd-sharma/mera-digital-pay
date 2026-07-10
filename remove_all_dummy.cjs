const fs = require('fs');

let panelContent = fs.readFileSync('d:/meradigitalapp/apipanel/src/routes/panel.tsx', 'utf8');

const regexMap = [
  { rx: /const partnerTableData: any\[\] = Array.*?;/g, rep: 'const partnerTableData: any[] = [];' },
  { rx: /const kycTableData: any\[\] = Array.*?;/g, rep: 'const kycTableData: any[] = [];' },
  { rx: /const serviceTableData: any\[\] = Array.*?;/g, rep: 'const serviceTableData: any[] = [];' },
  { rx: /const fundRequestData: any\[\] = Array.*?;/g, rep: 'const fundRequestData: any[] = [];' },
  { rx: /const walletData: any\[\] = \[\s*\.\.\.Array.*?,\s*\.\.\.Array.*?\s*\];/g, rep: 'const walletData: any[] = [];' },
  { rx: /const payoutData: any\[\] = Array.*?;/g, rep: 'const payoutData: any[] = [];' },
  { rx: /const bbpsData: any\[\] = Array.*?;/g, rep: 'const bbpsData: any[] = [];' },
  { rx: /const bankingData: any\[\] = Array.*?;/g, rep: 'const bankingData: any[] = [];' },
  { rx: /const billingData: any\[\] = Array.*?;/g, rep: 'const billingData: any[] = [];' },
  { rx: /const txnHistoryData: any\[\] = Array.*?;/g, rep: 'const txnHistoryData: any[] = [];' },
  { rx: /const complainData: any\[\] = Array.*?;/g, rep: 'const complainData: any[] = [];' },
  { rx: /const staffData: any\[\] = Array.*?;/g, rep: 'const staffData: any[] = [];' }
];

regexMap.forEach(({rx, rep}) => {
  panelContent = panelContent.replace(rx, rep);
});

fs.writeFileSync('d:/meradigitalapp/apipanel/src/routes/panel.tsx', panelContent);
console.log("Removed all dummy data arrays in panel.tsx");
