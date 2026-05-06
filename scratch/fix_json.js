const fs = require('fs');
const path = 'json/data.json';
let content = fs.readFileSync(path, 'utf8');
content = content.replace(/^\uFEFF/, '');

// Fix PowerShell corruption
const mapping = {
    'Ã³': 'ó',
    'Ã¡': 'á',
    'Ã©': 'é',
    'Ã­': 'í',
    'Ãº': 'ú',
    'Ã±': 'ñ',
    'Ã ': 'à',
    'Ã¨': 'è',
    'Ã²': 'ò',
    'Ã¯': 'ï',
    'Ã§': 'ç',
    '\\u0027': "'",
    'Ã': 'à' // Fallback for some ca characters
};

for (const [key, value] of Object.entries(mapping)) {
    content = content.split(key).join(value);
}

// Also fix the double spaces and indentation if possible, 
// but it's better to just parse and stringify now that characters are fixed.
try {
    const data = JSON.parse(content);
    data.forEach(p => {
        if (p.id > 10) {
            p.imagen = "img/products/no-image.jpg";
        }
    });
    fs.writeFileSync(path, JSON.stringify(data, null, 2), 'utf8');
    console.log('JSON fixed and updated');
} catch (e) {
    console.error('Failed to parse JSON after fixing chars:', e);
    // If it fails, at least we saved the fixed characters version
    fs.writeFileSync(path, content, 'utf8');
}
