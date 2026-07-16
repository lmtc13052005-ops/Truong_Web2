const fs = require('fs');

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

const categoryImages = {
    "Apple (iPhone)": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800",
    "Samsung Galaxy": "https://images.unsplash.com/photo-1610945265064-3234bf1eb400?q=80&w=800",
    "Xiaomi / Redmi": "https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=800",
    "Oppo / Vivo": "https://images.unsplash.com/photo-1649859398021-afbfe80e83b9?q=80&w=800",
    "MacBook": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800",
    "Laptop Gaming": "https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=800",
    "Laptop Văn phòng": "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800",
    "Tai nghe Bluetooth": "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?q=80&w=800",
    "Loa di động": "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=800",
    "Tai nghe có dây": "https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=800",
    "Cáp âm thanh": "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?q=80&w=800"
};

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

let sql = "SET NAMES utf8mb4;\n";
sql += "USE product_catalog;\n";
// Delete previous 100 products
sql += "DELETE FROM products WHERE id > 10;\n";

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
    
    // Use realistic image URL
    const url = categoryImages[category];

    sql += `INSERT INTO products (availability, category, discription, price, product_name, image_base64) VALUES (1, '${safeCat}', '${safeDesc}', ${price}, '${safeName}', '${url}');\n`;
}

fs.writeFileSync('insert-products-v5.sql', sql, 'utf8');
console.log('Generated insert-products-v5.sql with 100 products and realistic images.');
