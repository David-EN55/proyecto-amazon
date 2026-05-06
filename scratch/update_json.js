const fs = require('fs');
const path = 'json/data.json';
const data = JSON.parse(fs.readFileSync(path, 'utf8'));

data.forEach(p => {
    if (p.id > 10) {
        p.imagen = "img/products/no-image.jpg";
    }
});

fs.writeFileSync(path, JSON.stringify(data, null, 2), 'utf8');
console.log('JSON updated successfully');
