const fs = require('fs');
let content = fs.readFileSync('d:/meradigitalapp/apipanel/src/routes/index.tsx', 'utf8');
content = 'import { AdvancedTransactionTable, ModernStatusBadge } from "../components/AdvancedTransactionTable";\n' + content;
fs.writeFileSync('d:/meradigitalapp/apipanel/src/routes/index.tsx', content);
