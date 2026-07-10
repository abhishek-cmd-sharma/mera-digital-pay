const fs = require('fs');
const path = require('path');

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) { 
            results = results.concat(walk(file));
        } else { 
            if(file.endsWith('.tsx') || file.endsWith('.ts')) {
                results.push(file);
            }
        }
    });
    return results;
}

const files = walk('src');
let modifiedCount = 0;

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let original = content;

    // Match both types of URLs
    content = content.replace(/(?:["'`])(https:\/\/api\.meradigitalpay\.com|http:\/\/localhost:5000)(.*?)(?:["'`])/g, (match, p1, p2) => {
        return '`${API_BASE}' + p2 + '`';
    });

    if (content !== original) {
        // Ensure API_BASE is imported.
        if (!content.includes('import API_BASE')) {
            const depth = file.split(path.sep).length - 2;
            let relativePath = '';
            if (depth === 0) relativePath = './config';
            else if (depth === 1) relativePath = '../config';
            else if (depth === 2) relativePath = '../../config';
            
            const importStmt = 'import API_BASE from "' + relativePath + '";\n';
            
            const lastImportIndex = content.lastIndexOf('import ');
            if (lastImportIndex !== -1) {
                const endOfLine = content.indexOf('\n', lastImportIndex);
                content = content.slice(0, endOfLine + 1) + importStmt + content.slice(endOfLine + 1);
            } else {
                content = importStmt + content;
            }
        }
        fs.writeFileSync(file, content, 'utf8');
        modifiedCount++;
        console.log('Modified ' + file);
    }
});

console.log('Refactoring complete. Modified ' + modifiedCount + ' files.');
