import React, { useState, useEffect } from 'react';
import CartItem from './CartItem';
import { useNavigate } from 'react-router-dom';
import PaymentQrModal from './PaymentQrModal';

import axios from 'axios';

const CART_API_URL = 'http://localhost:8900/api/shop/cart';
const ORDER_API_URL = 'http://localhost:8900/api/shop/order';
const TEMP_CART_ID = '1';

const Cart = ({ onCheckout }) => {
    const [items, setItems] = useState([]);
    const [paymentMethod, setPaymentMethod] = useState('Tiền mặt (COD)');
    const [isProcessing, setIsProcessing] = useState(false);
    const [loading, setLoading] = useState(true);
    const [isQrModalOpen, setIsQrModalOpen] = useState(false);
    
    const [shippingInfo, setShippingInfo] = useState({
        shippingName: '',
        shippingPhone: '',
        shippingAddress: '',
        shippingNote: ''
    });

    const navigate = useNavigate();

    const fetchCart = () => {
        axios.get(CART_API_URL, { headers: { 'Cart-Id': TEMP_CART_ID } })
            .then(response => {
                setItems(response.data);
                window.dispatchEvent(new Event('cartUpdated'));
            })
            .catch(error => {
                if(error.response && error.response.status !== 404) {
                    console.error('Error fetching cart:', error);
                }
                setItems([]);
                window.dispatchEvent(new Event('cartUpdated'));
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchCart();
    }, []);

    const handleRemoveItem = (productId) => {
        axios.delete(`${CART_API_URL}?productId=${productId}`, { headers: { 'Cart-Id': TEMP_CART_ID } })
            .then(() => fetchCart())
            .catch(error => console.error('Error removing item:', error));
    };

    const handleUpdateQuantity = (productId, quantity) => {
        if (quantity < 1) {
            handleRemoveItem(productId);
            return;
        }
        axios.post(`${CART_API_URL}?productId=${productId}&quantity=${quantity}`, null, { headers: { 'Cart-Id': TEMP_CART_ID } })
            .then(() => fetchCart())
            .catch(error => console.error('Error updating quantity:', error));
    };

    const subTotal = items.reduce((sum, item) => sum + ((item.product?.price || item.price) * item.quantity), 0);
    const discount = items.length > 0 ? 500000 : 0;
    const total = Math.max(0, subTotal - discount);

    const handleCheckout = () => {
        const userInfoStr = localStorage.getItem('userInfo');
        if (!userInfoStr) {
            alert('Vui lòng đăng nhập để tiến hành thanh toán!');
            navigate('/auth');
            return;
        }

        if (!shippingInfo.shippingName || !shippingInfo.shippingPhone || !shippingInfo.shippingAddress) {
            alert('Vui lòng điền đầy đủ Thông tin giao hàng (Họ tên, SĐT, Địa chỉ)!');
            return;
        }

        if (paymentMethod === 'Ví điện tử MoMo' || paymentMethod === 'Chuyển khoản ngân hàng') {
            setIsQrModalOpen(true);
            return;
        }

        processOrder();
    };

    const processOrder = () => {
        const userInfoStr = localStorage.getItem('userInfo');
        const userInfo = JSON.parse(userInfoStr);
        const realUserId = userInfo.id;

        setIsProcessing(true);
        axios.post(`${ORDER_API_URL}/${realUserId}`, shippingInfo, { headers: { 'Cart-Id': TEMP_CART_ID } })
            .then(() => {
                window.dispatchEvent(new Event('cartUpdated'));
                setTimeout(() => {
                    onCheckout({ paymentMethod, totalAmount: total });
                }, 1000);
            })
            .catch(error => {
                console.error('Checkout error:', error);
                setIsProcessing(false);
                alert('Có lỗi xảy ra khi thanh toán!');
            });
    };

    return (
        <div id="view-cart" className="view-section active w-full">
            <h1 className="text-3xl md:text-4xl font-black uppercase text-tech-dark mb-8 border-l-8 border-red-400 pl-4">Giỏ hàng của bạn</h1>
            
            <div className="flex flex-col lg:flex-row gap-8">
                {/* Left Column */}
                <div className="w-full lg:w-2/3 flex flex-col gap-8">
                    {/* Cart Items */}
                    <div className="space-y-4" id="cart-container">
                        {items.length > 0 ? (
                            items.map(item => (
                                <CartItem key={item.id} item={item} onRemove={handleRemoveItem} onUpdateQuantity={handleUpdateQuantity} />
                            ))
                        ) : (
                            <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-2xl bg-white shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow">
                                <div className="text-6xl text-gray-300 mb-4"><i className="fa-solid fa-cart-shopping"></i></div>
                                <h3 className="text-xl font-black text-tech-dark uppercase mb-2">Giỏ hàng trống</h3>
                                <p className="text-gray-500 font-bold mb-6">Bạn chưa chọn sản phẩm nào.</p>
                                <button onClick={() => navigate('/store')} className="bg-red-400 text-white font-black uppercase px-6 py-3 rounded-xl border border-gray-100 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow active:scale-95 transition-transform duration-200 cursor-pointer hover:bg-red-500 transition-colors">
                                    Quay lại Cửa hàng
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Shipping Info Section */}
                    {items.length > 0 && (
                        <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow">
                            <h2 className="text-2xl font-black uppercase text-tech-dark mb-6 border-b-2 border-gray-100 pb-4">Thông tin giao hàng</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1 md:col-span-1">
                                    <label className="text-sm font-bold text-gray-600 ml-1">Họ và tên <span className="text-red-500">*</span></label>
                                    <input 
                                        type="text" 
                                        placeholder="Nguyễn Văn A" 
                                        className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 font-bold outline-none focus:border-red-400 focus:bg-white transition-colors"
                                        value={shippingInfo.shippingName}
                                        onChange={(e) => setShippingInfo({...shippingInfo, shippingName: e.target.value})}
                                    />
                                </div>
                                <div className="space-y-1 md:col-span-1">
                                    <label className="text-sm font-bold text-gray-600 ml-1">Số điện thoại <span className="text-red-500">*</span></label>
                                    <input 
                                        type="text" 
                                        placeholder="0912345678" 
                                        className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 font-bold outline-none focus:border-red-400 focus:bg-white transition-colors"
                                        value={shippingInfo.shippingPhone}
                                        onChange={(e) => setShippingInfo({...shippingInfo, shippingPhone: e.target.value})}
                                    />
                                </div>
                                <div className="space-y-1 md:col-span-2">
                                    <label className="text-sm font-bold text-gray-600 ml-1">Địa chỉ nhận hàng <span className="text-red-500">*</span></label>
                                    <input 
                                        type="text" 
                                        placeholder="Số nhà, Đường, Phường/Xã, Quận/Huyện, Tỉnh/TP" 
                                        className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 font-bold outline-none focus:border-red-400 focus:bg-white transition-colors"
                                        value={shippingInfo.shippingAddress}
                                        onChange={(e) => setShippingInfo({...shippingInfo, shippingAddress: e.target.value})}
                                    />
                                </div>
                                <div className="space-y-1 md:col-span-2">
                                    <label className="text-sm font-bold text-gray-600 ml-1">Ghi chú thêm</label>
                                    <textarea 
                                        placeholder="Giao giờ hành chính, gọi trước khi giao..." 
                                        rows="2"
                                        className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 font-bold outline-none focus:border-red-400 focus:bg-white transition-colors resize-none"
                                        value={shippingInfo.shippingNote}
                                        onChange={(e) => setShippingInfo({...shippingInfo, shippingNote: e.target.value})}
                                    ></textarea>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Payment Methods Section */}
                    {items.length > 0 && (
                        <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow">
                            <h2 className="text-2xl font-black uppercase text-tech-dark mb-6 border-b-2 border-gray-100 pb-4">Phương thức thanh toán</h2>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {/* Option 1: COD */}
                                <label className="cursor-pointer">
                                    <input type="radio" name="payment_method" value="Tiền mặt (COD)" checked={paymentMethod === 'Tiền mặt (COD)'} onChange={(e) => setPaymentMethod(e.target.value)} className="hidden peer" />
                                    <div className="border border-gray-100 rounded-2xl p-4 flex items-center gap-4 transition-all peer-checked:border-tech-dark peer-checked:shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow peer-checked:bg-blue-50 group hover:border-tech-dark h-full">
                                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center border border-gray-100 peer-checked:border-tech-dark peer-checked:text-red-400 group-hover:border-tech-dark transition-colors shrink-0">
                                            <i className="fa-solid fa-truck-fast text-xl"></i>
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-black text-tech-dark leading-tight mb-1">Tiền mặt (COD)</h4>
                                            <p className="text-xs font-bold text-gray-500">Thanh toán khi nhận hàng</p>
                                        </div>
                                        <div className="w-6 h-6 rounded-full border border-gray-100 peer-checked:border-red-400 peer-checked:border-[6px] transition-all shrink-0"></div>
                                    </div>
                                </label>

                                {/* Option 2: MoMo */}
                                <label className="cursor-pointer">
                                    <input type="radio" name="payment_method" value="Ví điện tử MoMo" checked={paymentMethod === 'Ví điện tử MoMo'} onChange={(e) => setPaymentMethod(e.target.value)} className="hidden peer" />
                                    <div className="border border-gray-100 rounded-2xl p-4 flex items-center gap-4 transition-all peer-checked:border-tech-dark peer-checked:shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow peer-checked:bg-pink-50 group hover:border-tech-dark h-full">
                                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center border border-gray-100 peer-checked:border-tech-dark text-[#a50064] group-hover:border-tech-dark transition-colors shrink-0">
                                            <i className="fa-solid fa-wallet text-xl"></i>
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-black text-tech-dark leading-tight mb-1">Ví MoMo</h4>
                                            <p className="text-xs font-bold text-gray-500">Quét mã QR tiện lợi</p>
                                        </div>
                                        <div className="w-6 h-6 rounded-full border border-gray-100 peer-checked:border-[#a50064] peer-checked:border-[6px] transition-all shrink-0"></div>
                                    </div>
                                </label>

                                {/* Option 3: Bank Transfer */}
                                <label className="cursor-pointer">
                                    <input type="radio" name="payment_method" value="Chuyển khoản ngân hàng" checked={paymentMethod === 'Chuyển khoản ngân hàng'} onChange={(e) => setPaymentMethod(e.target.value)} className="hidden peer" />
                                    <div className="border border-gray-100 rounded-2xl p-4 flex items-center gap-4 transition-all peer-checked:border-tech-dark peer-checked:shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow peer-checked:bg-green-50 group hover:border-tech-dark h-full">
                                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center border border-gray-100 peer-checked:border-tech-dark text-tech-success group-hover:border-tech-dark transition-colors shrink-0">
                                            <i className="fa-solid fa-building-columns text-xl"></i>
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-black text-tech-dark leading-tight mb-1">Chuyển khoản</h4>
                                            <p className="text-xs font-bold text-gray-500">Hỗ trợ mọi ngân hàng</p>
                                        </div>
                                        <div className="w-6 h-6 rounded-full border border-gray-100 peer-checked:border-tech-success peer-checked:border-[6px] transition-all shrink-0"></div>
                                    </div>
                                </label>

                                {/* Option 4: Credit Card */}
                                <label className="cursor-pointer">
                                    <input type="radio" name="payment_method" value="Thẻ tín dụng / Ghi nợ" checked={paymentMethod === 'Thẻ tín dụng / Ghi nợ'} onChange={(e) => setPaymentMethod(e.target.value)} className="hidden peer" />
                                    <div className="border border-gray-100 rounded-2xl p-4 flex items-center gap-4 transition-all peer-checked:border-tech-dark peer-checked:shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow peer-checked:bg-purple-50 group hover:border-tech-dark h-full">
                                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center border border-gray-100 peer-checked:border-tech-dark text-tech-accent group-hover:border-tech-dark transition-colors shrink-0">
                                            <i className="fa-solid fa-credit-card text-xl"></i>
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-black text-tech-dark leading-tight mb-1">Thẻ Tín dụng</h4>
                                            <p className="text-xs font-bold text-gray-500">Visa, Mastercard, JCB</p>
                                        </div>
                                        <div className="w-6 h-6 rounded-full border border-gray-100 peer-checked:border-tech-accent peer-checked:border-[6px] transition-all shrink-0"></div>
                                    </div>
                                </label>
                            </div>
                        </div>
                    )}
                </div>

                {/* Order Summary Sidebar */}
                <div className="w-full lg:w-1/3">
                    <div className="bg-white border border-gray-100 rounded-3xl shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow p-6 sm:p-8 sticky top-28">
                        <h2 className="text-2xl font-black uppercase text-tech-dark mb-6 border-b-2 border-gray-100 pb-4">Tóm tắt đơn hàng</h2>
                        
                        {/* Promo Code */}
                        <div className="mb-6">
                            <div className="flex border border-gray-100 rounded-xl overflow-hidden shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow focus-within:ring-2 ring-tech-primary bg-white">
                                <input type="text" placeholder="Mã giảm giá..." className="w-full px-4 py-3 font-bold outline-none uppercase text-sm" disabled={items.length === 0} />
                                <button className="bg-tech-dark text-white px-4 font-black border-l-2 border-tech-dark hover:bg-red-400 transition-colors uppercase text-sm cursor-pointer disabled:bg-gray-400" disabled={items.length === 0}>Áp dụng</button>
                            </div>
                        </div>

                        {/* Calculations */}
                        <div className="space-y-4 font-bold text-sm text-gray-600 mb-6 border-b-2 border-gray-100 pb-6">
                            <div className="flex justify-between">
                                <span>Tạm tính ({items.length} sản phẩm)</span>
                                <span className="text-tech-dark">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(subTotal)}</span>
                            </div>
                            <div className="flex justify-between text-tech-success">
                                <span>Khuyến mãi</span>
                                <span>{items.length > 0 ? '- ' + new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(discount) : '0₫'}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Phí vận chuyển</span>
                                <span>{items.length > 0 ? 'Miễn phí' : '0₫'}</span>
                            </div>
                        </div>

                        <div className="flex justify-between items-end mb-8">
                            <span className="font-black text-lg text-tech-dark uppercase">Tổng cộng</span>
                            <div className="text-right">
                                <span className="block text-3xl font-black text-tech-danger leading-none mb-1">
                                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(total)}
                                </span>
                                <span className="text-xs font-bold text-gray-400">(Đã bao gồm VAT)</span>
                            </div>
                        </div>

                        <button 
                            onClick={handleCheckout} 
                            disabled={items.length === 0 || isProcessing}
                            className={`w-full text-white py-4 rounded-2xl font-black uppercase text-lg shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow flex items-center justify-center gap-2 transition-colors border border-gray-100 ${items.length === 0 ? 'bg-gray-400 cursor-not-allowed' : isProcessing ? 'bg-tech-accent opacity-80 cursor-not-allowed' : 'bg-tech-accent hover:bg-purple-600 active:scale-95 transition-transform duration-200 cursor-pointer'}`}
                        >
                            {isProcessing ? (
                                <><i className="fa-solid fa-spinner fa-spin text-xl"></i> Đang xử lý...</>
                            ) : (
                                <>Thanh toán ngay <i className="fa-solid fa-arrow-right"></i></>
                            )}
                        </button>
                        
                        <p className="text-center text-xs font-bold text-gray-400 mt-4 flex items-center justify-center gap-1">
                            <i className="fa-solid fa-shield-halved"></i> Thanh toán an toàn 100%
                        </p>
                    </div>
                </div>
            </div>
            
            <PaymentQrModal 
                isOpen={isQrModalOpen}
                onClose={() => setIsQrModalOpen(false)}
                totalAmount={total}
                paymentMethod={paymentMethod}
                onPaymentSuccess={() => {
                    setIsQrModalOpen(false);
                    processOrder();
                }}
            />
        </div>
    );
};

export default Cart;
