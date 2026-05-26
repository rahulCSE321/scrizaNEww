const fs = require('fs');
const path = require('path');

function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      processDir(fullPath);
    } else if (fullPath.endsWith('.js') || fullPath.endsWith('.jsx')) {
      // Don't modify layout.js
      if (fullPath.endsWith('layout.js')) continue;
      
      let content = fs.readFileSync(fullPath, 'utf8');
      const original = content;
      
      // Remove import statement
      content = content.replace(/import\s+ChatWidget\s+from\s+["']@\/components\/ChatWidget["'];?\n?/g, '');
      
      // Remove component usage
      content = content.replace(/<ChatWidget\s*\/>\n?/g, '');
      
      if (content !== original) {
        fs.writeFileSync(fullPath, content);
        console.log('Modified:', fullPath);
      }
    }
  }
}

processDir(path.join(process.cwd(), 'app'));
