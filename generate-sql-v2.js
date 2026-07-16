const fs = require('fs');
const https = require('https');

const categories = [
    "Apple (iPhone)",
    "Samsung Galaxy",
    "Xiaomi / Redmi",
    "Oppo / Vivo",
    "MacBook",
    "Laptop Gaming",
    "Laptop Văn phòng",
    "Tai nghe Bluetooth",
    "Loa di động",
    "Tai nghe có dây",
    "Cáp âm thanh"
];

const productBases = {
    "Apple (iPhone)": ["iPhone 11", "iPhone 12", "iPhone 13", "iPhone 14", "iPhone 15"],
    "Samsung Galaxy": ["Galaxy S21", "Galaxy S22", "Galaxy S23", "Galaxy Z Fold", "Galaxy Z Flip", "Galaxy A54"],
    "Xiaomi / Redmi": ["Xiaomi 12", "Xiaomi 13", "Redmi Note 11", "Redmi Note 12", "Poco X5"],
    "Oppo / Vivo": ["Oppo Reno 7", "Oppo Reno 8", "Oppo Find X5", "Vivo V25", "Vivo X80"],
    "MacBook": ["MacBook Air M1", "MacBook Air M2", "MacBook Pro M1", "MacBook Pro M2"],
    "Laptop Gaming": ["Asus ROG", "Acer Nitro", "MSI Katana", "Lenovo Legion", "Dell Alienware"],
    "Laptop Văn phòng": ["Dell XPS", "ThinkPad X1", "HP Envy", "Asus ZenBook", "LG Gram"],
    "Tai nghe Bluetooth": ["AirPods Pro", "Galaxy Buds", "Sony WF-1000XM4", "Jabra Elite", "Sennheiser Momentum"],
    "Loa di động": ["JBL Charge 5", "JBL Flip 6", "Sony SRS-XB43", "Marshall Emberton", "Harman Kardon Onyx"],
    "Tai nghe có dây": ["Sony MDR", "Sennheiser CX", "KZ ZSN Pro", "Moondrop Aria", "JBL Quantum"],
    "Cáp âm thanh": ["Cáp 3.5mm", "Cáp quang Optical", "Cáp RCA", "Cáp chuyển Lightning sang 3.5", "Cáp Type-C sang 3.5"]
};

const adjectives = ["Pro", "Max", "Ultra", "Lite", "Plus", "Edition", "Mới", "Chính hãng", "Bản quốc tế", "Cũ 99%", "Cũ 97%"];

// Predefined tiny valid base64 images for categories to avoid broken images if fetching fails
// But we will try to fetch real images
const imageMap = {};

function fetchImageBase64(url) {
    return new Promise((resolve, reject) => {
        https.get(url, (res) => {
            if (res.statusCode === 302 || res.statusCode === 301) {
                return fetchImageBase64(res.headers.location).then(resolve).catch(reject);
            }
            const data = [];
            res.on('data', (chunk) => data.push(chunk));
            res.on('end', () => {
                const buffer = Buffer.concat(data);
                resolve(buffer.toString('base64'));
            });
        }).on('error', reject);
    });
}

async function run() {
    console.log("Fetching some placeholder images...");
    // Fetch one image per category
    for (const cat of categories) {
        try {
            // Using picsum with a seed to get consistent but different images
            const seed = encodeURIComponent(cat.replace(/ /g, ''));
            const b64 = await fetchImageBase64(`https://picsum.photos/seed/${seed}/300/300`);
            imageMap[cat] = b64;
            console.log(`Fetched image for ${cat}`);
        } catch (e) {
            console.log(`Failed to fetch for ${cat}`, e.message);
            imageMap[cat] = "";
        }
    }

    let sql = "SET NAMES utf8mb4;\n";
    sql += "USE product_catalog;\n";

    for (let i = 1; i <= 100; i++) {
        const category = categories[Math.floor(Math.random() * categories.length)];
        const bases = productBases[category];
        const baseName = bases[Math.floor(Math.random() * bases.length)];
        const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
        
        const productName = `${baseName} ${adj}`;
        const price = Math.floor(Math.random() * 25000000) + 500000;
        const description = `Đây là mô tả tự động cho sản phẩm ${productName} thuộc danh mục ${category}. Sản phẩm có thiết kế đẹp và hiệu năng tuyệt vời.`;
        
        const safeName = productName.replace(/'/g, "''");
        const safeDesc = description.replace(/'/g, "''");
        const safeCat = category.replace(/'/g, "''");
        const base64 = imageMap[category] || "";

        sql += `INSERT INTO products (availability, category, discription, price, product_name, image_base64) VALUES (1, '${safeCat}', '${safeDesc}', ${price}, '${safeName}', '${base64}');\n`;
    }

    fs.writeFileSync('insert-products-v2.sql', sql, 'utf8');
    console.log('Generated insert-products-v2.sql with 100 products and images.');
}

run();
