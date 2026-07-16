import axios from 'axios';

const CART_API_URL = 'http://localhost:8900/api/shop/cart';
const TEMP_CART_ID = '1';

export const addToCartWithAggregation = async (productId, quantityToAdd, maxStock = null) => {
    try {
        let cart = [];
        try {
            const response = await axios.get(CART_API_URL, { headers: { 'Cart-Id': TEMP_CART_ID } });
            cart = response.data;
        } catch (err) {
            // If cart is empty, it returns 404, which is expected
            if (err.response && err.response.status !== 404) {
                throw err;
            }
        }
        
        let newQuantity = quantityToAdd;
        
        if (cart && Array.isArray(cart)) {
            const existingItem = cart.find(item => (item.product?.id || item.productId) === productId);
            if (existingItem) {
                newQuantity = existingItem.quantity + quantityToAdd;
            }
        }

        if (maxStock !== null && newQuantity > maxStock) {
            alert(`Sản phẩm này chỉ còn ${maxStock} trong kho! Không thể thêm số lượng bạn yêu cầu.`);
            throw new Error(`Exceeds max stock of ${maxStock}`);
        }
        
        // Post new absolute quantity
        await axios.post(`${CART_API_URL}?productId=${productId}&quantity=${newQuantity}`, null, { headers: { 'Cart-Id': TEMP_CART_ID } });
        window.dispatchEvent(new Event('cartUpdated'));
    } catch (error) {
        console.error('Error adding to cart:', error);
        throw error;
    }
};
