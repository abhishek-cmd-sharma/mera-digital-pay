const fs = require('fs');

let content = fs.readFileSync('d:/meradigitalapp/apipanel/src/routes/index.tsx', 'utf8');

const componentsToRemove = ['Fingerprint', 'Send', 'Smartphone', 'Banknote', 'CreditCard', 'Plane', 'ShieldCheck', 'Tv', 'UserPlus', 'Landmark', 'Wallet', 'FileText', 'Zap'];

componentsToRemove.forEach(cmp => {
  const regex = new RegExp(`import ${cmp} from "@/assets/icons/.*\\.png";\\r?\\n`, 'g');
  content = content.replace(regex, '');
});

fs.writeFileSync('d:/meradigitalapp/apipanel/src/routes/index.tsx', content);
console.log("Fixed imports in index.tsx");
