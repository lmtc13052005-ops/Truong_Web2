const axios = require('axios');

const API_BASE = 'http://localhost:8900/api/catalog';

const productNames = {
    'Điện Thoại': [
        'iPhone 13 Pro', 'iPhone 14', 'Samsung Galaxy S22', 'Samsung Galaxy Z Fold', 
        'Xiaomi 12', 'Oppo Find X5', 'Vivo X80', 'Realme GT', 'Google Pixel 6', 'Asus ROG Phone'
    ],
    'Laptop': [
        'MacBook Pro M1', 'MacBook Air M2', 'Dell XPS 13', 'ThinkPad X1 Carbon', 
        'Asus ZenBook', 'HP Spectre x360', 'Lenovo Legion 5', 'Acer Predator', 'Razer Blade 15', 'LG Gram'
    ],
    'Máy Tính Bảng': [
        'iPad Pro 11', 'iPad Air 5', 'Samsung Galaxy Tab S8', 'Lenovo Tab P11', 
        'Xiaomi Pad 5', 'Huawei MatePad', 'Surface Pro 8', 'Kindle Fire HD', 'Nokia T20', 'Realme Pad'
    ],
    'Đồng Hồ Thông Minh': [
        'Apple Watch Series 7', 'Apple Watch SE', 'Galaxy Watch 4', 'Garmin Fenix 7', 
        'Amazfit GTR 3', 'Huawei Watch 3', 'Xiaomi Mi Band 6', 'Fitbit Versa 3', 'Suunto 7', 'TicWatch Pro'
    ],
    'Phụ Kiện': [
        'AirPods Pro', 'Galaxy Buds 2', 'Sony WF-1000XM4', 'Cáp sạc Anker', 
        'Sạc dự phòng Xiaomi', 'Ốp lưng UAG', 'Kính cường lực Nillkin', 'Chuột Logitech MX Master 3', 'Bàn phím cơ Keychron', 'Loa Bluetooth JBL'
    ]
};

const adjectives = ['Mới', 'Chính Hãng', 'Bản Quốc Tế', 'Cũ 99%', 'Pro', 'Max', 'Ultra', 'Plus', 'Mini', 'Lite'];

async function seedProducts() {
    try {
        console.log('Fetching categories...');
        const catRes = await axios.get(`${API_BASE}/categories`);
        const categories = catRes.data;
        
        if (categories.length === 0) {
            console.error('No categories found. Please add categories first.');
            return;
        }

        console.log(`Found ${categories.length} categories. Starting to insert 100 products...`);
        let count = 0;

        for (let i = 0; i < 100; i++) {
            // Pick random category
            const randomCategory = categories[Math.floor(Math.random() * categories.length)];
            const catName = randomCategory.name;

            // Pick random base name based on category if available, else generic
            let baseNames = productNames[catName] || ['Sản phẩm ' + catName];
            const baseName = baseNames[Math.floor(Math.random() * baseNames.length)];
            const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
            const suffix = Math.floor(Math.random() * 1000);
            
            const productName = `${baseName} ${adj} - ${suffix}`;
            const price = Math.floor(Math.random() * 20000000) + 1000000; // 1tr -> 21tr

            const newProduct = {
                productName: productName,
                price: price,
                category: catName,
                discription: `Đây là mô tả tự động cho ${productName}. Sản phẩm chất lượng cao.`,
                availability: 1,
                imageBase64: ""
            };

            await axios.post(`${API_BASE}/admin/products`, newProduct);
            count++;
            console.log(`Inserted ${count}/100: ${productName} - ${catName}`);
        }

        console.log('Done inserting 100 products!');

    } catch (error) {
        console.error('Error seeding products:', error.message);
        if (error.response) {
            console.error('Response data:', error.response.data);
        }
    }
}

seedProducts();
