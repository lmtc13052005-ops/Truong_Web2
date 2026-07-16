const fs = require('fs');
const path = require('path');

function processDirectory(directory) {
    const files = fs.readdirSync(directory);
    
    for (const file of files) {
        const fullPath = path.join(directory, file);
        const stat = fs.statSync(fullPath);
        
        if (stat.isDirectory()) {
            processDirectory(fullPath);
        } else if (fullPath.endsWith('.jsx')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            let modified = content;

            // Remove neo-brutalism borders
            modified = modified.replace(/border-2 border-tech-dark/g, 'border border-gray-100');
            modified = modified.replace(/border-2 border-gray-200/g, 'border border-gray-100');
            modified = modified.replace(/border-2 border-gray-300/g, 'border border-gray-100');
            
            // Replace hard shadows with soft shadows
            modified = modified.replace(/block-shadow-sm/g, 'shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow');
            modified = modified.replace(/block-shadow/g, 'shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow');
            
            // Adjust some specific Neo-Brutalism active states
            modified = modified.replace(/btn-active/g, 'active:scale-95 transition-transform duration-200');
            
            if (modified !== content) {
                fs.writeFileSync(fullPath, modified, 'utf8');
                console.log(`Updated: ${fullPath}`);
            }
        }
    }
}

processDirectory('./frontend-app/src');
processDirectory('./admin-app/src');

console.log('UI Refactoring Complete.');
