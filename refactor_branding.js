const fs = require('fs');
const path = require('path');

function processFile(fullPath) {
    let content = fs.readFileSync(fullPath, 'utf8');
    let modified = content;

    // Replace color classes to force immediate update without Vite reload
    modified = modified.replace(/bg-tech-primary/g, 'bg-red-400');
    modified = modified.replace(/text-tech-primary/g, 'text-red-400');
    modified = modified.replace(/border-tech-primary/g, 'border-red-400');
    modified = modified.replace(/hover:bg-blue-600/g, 'hover:bg-red-500');
    modified = modified.replace(/bg-blue-600/g, 'bg-red-500');

    // Branding changes
    modified = modified.replace(/TechStore/g, 'RedStore');
    modified = modified.replace(/Tech<span className="text-tech-primary">Store<\/span>/g, 'Red<span className="text-red-400">Store</span>');
    // For Header/Sidebar logo component exact text
    modified = modified.replace(/Tech<span className="text-red-400">Store<\/span>/g, 'Red<span className="text-red-400">Store</span>');
    modified = modified.replace(/fa-bolt/g, 'fa-fire'); // Change lightning to fire

    if (modified !== content) {
        fs.writeFileSync(fullPath, modified, 'utf8');
        console.log(`Updated: ${fullPath}`);
    }
}

function processDirectory(directory) {
    const files = fs.readdirSync(directory);
    
    for (const file of files) {
        const fullPath = path.join(directory, file);
        const stat = fs.statSync(fullPath);
        
        if (stat.isDirectory()) {
            processDirectory(fullPath);
        } else if (fullPath.endsWith('.jsx') || fullPath.endsWith('.html') || fullPath.endsWith('.css')) {
            processFile(fullPath);
        }
    }
}

processDirectory('./frontend-app/src');
processDirectory('./admin-app/src');

// Don't forget index.html files at the root of the apps
processFile('./frontend-app/index.html');
processFile('./admin-app/index.html');

console.log('Branding and Color Hardcoding Complete.');
