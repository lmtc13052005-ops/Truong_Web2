import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { addToCartWithAggregation } from '../../utils/cartUtils';

const ProductInfo = ({ product }) => {
    const [color, setColor] = useState('Titan Tự Nhiên');
    const [qty, setQty] = useState(1);
    const [showModal, setShowModal] = useState(false);
    const navigate = useNavigate();

    const updateQty = (change) => {
        const maxQty = product.stockQuantity || 0;
        let newVal = qty + change;
        if (newVal >= 1 && newVal <= maxQty && newVal <= 10) {
            setQty(newVal);
        }
    };

    const handleAddToCart = async () => {
        try {
            await addToCartWithAggregation(product.id, qty, product.stockQuantity);
            setShowModal(true);
        } catch (error) {
            console.error('Error adding to cart:', error);
            alert('Có lỗi xảy ra khi thêm vào giỏ hàng!');
        }
    };

    const formatPrice = (price) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
    };

    return (
        <div className="flex flex-col">
            <div className="mb-2 flex items-center gap-2">
                <span className="text-xs font-black uppercase tracking-wider text-gray-500 bg-gray-100 px-2 py-1 rounded border border-gray-100">
                    {product.category || 'RedStore'}
                </span>
                {product.stockQuantity > 0 ? (
                    <span className="text-xs font-bold text-tech-success">
                        <i className="fa-solid fa-check-circle"></i> Còn hàng ({product.stockQuantity})
                    </span>
                ) : (
                    <span className="text-xs font-bold text-tech-danger">
                        <i className="fa-solid fa-xmark-circle"></i> Hết hàng
                    </span>
                )}
            </div>
            
            <h1 className="text-3xl lg:text-4xl font-black text-tech-dark leading-tight mb-4 uppercase">
                {product.productName}
            </h1>
            
            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
                <div className="text-tech-warning text-sm">
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star-half-stroke"></i>
                </div>
                <span className="text-sm font-bold text-gray-600 underline cursor-pointer hover:text-red-400">128 Đánh giá</span>
                <span className="text-gray-300">|</span>
                <span className="text-sm font-bold text-gray-600">Đã bán: 450+</span>
            </div>

            {/* Price */}
            <div className="mb-6 bg-gray-50 border border-gray-100 p-4 rounded-2xl shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow inline-block self-start">
                <div className="flex items-end gap-3">
                    <span className="text-4xl font-black text-tech-danger leading-none">{formatPrice(product.price)}</span>
                    <span className="text-lg font-bold text-gray-400 line-through mb-1">{formatPrice(product.price * 1.15)}</span>
                </div>
            </div>

            {/* Variations: Storage */}
            <div className="mb-6">
                <h3 className="font-bold text-tech-dark uppercase text-sm mb-3">Phiên bản bộ nhớ</h3>
                <div className="flex flex-wrap gap-3">
                    <label className="cursor-pointer">
                        <input type="radio" name="storage" className="hidden variant-radio" defaultChecked />
                        <div className="px-4 py-2 bg-white border border-gray-100 text-gray-600 font-bold rounded-xl hover:border-tech-dark transition-colors shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow">
                            256GB
                        </div>
                    </label>
                    <label className="cursor-pointer">
                        <input type="radio" name="storage" className="hidden variant-radio" />
                        <div className="px-4 py-2 bg-white border border-gray-100 text-gray-600 font-bold rounded-xl hover:border-tech-dark transition-colors shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow">
                            512GB<br/><span className="text-xs font-semibold">+ 6.000.000₫</span>
                        </div>
                    </label>
                    <label className="cursor-pointer">
                        <input type="radio" name="storage" className="hidden variant-radio" disabled />
                        <div className="px-4 py-2 bg-white border border-gray-100 text-gray-600 font-bold rounded-xl hover:border-tech-dark transition-colors shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow disabled opacity-50 cursor-not-allowed">
                            1TB (Hết hàng)
                        </div>
                    </label>
                </div>
            </div>

            {/* Variations: Color */}
            <div className="mb-8">
                <h3 className="font-bold text-tech-dark uppercase text-sm mb-3">Màu sắc: <span className="text-red-400">{color}</span></h3>
                <div className="flex gap-4">
                    <label className="cursor-pointer">
                        <input type="radio" name="color" className="hidden color-radio" checked={color === 'Titan Tự Nhiên'} onChange={() => setColor('Titan Tự Nhiên')} />
                        <div className="w-10 h-10 rounded-full border border-gray-100 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow" style={{ backgroundColor: '#beb8b1' }}></div>
                    </label>
                    <label className="cursor-pointer">
                        <input type="radio" name="color" className="hidden color-radio" checked={color === 'Titan Đen'} onChange={() => setColor('Titan Đen')} />
                        <div className="w-10 h-10 rounded-full border border-gray-100 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow" style={{ backgroundColor: '#4c4d50' }}></div>
                    </label>
                    <label className="cursor-pointer">
                        <input type="radio" name="color" className="hidden color-radio" checked={color === 'Titan Xanh'} onChange={() => setColor('Titan Xanh')} />
                        <div className="w-10 h-10 rounded-full border border-gray-100 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow" style={{ backgroundColor: '#4b535d' }}></div>
                    </label>
                    <label className="cursor-pointer">
                        <input type="radio" name="color" className="hidden color-radio" checked={color === 'Titan Trắng'} onChange={() => setColor('Titan Trắng')} />
                        <div className="w-10 h-10 rounded-full border border-gray-100 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow" style={{ backgroundColor: '#e3e4e5' }}></div>
                    </label>
                </div>
            </div>

            {/* Action: Quantity & Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <div className="flex items-center bg-white border border-gray-100 rounded-xl h-14 w-32 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow overflow-hidden">
                    <button onClick={() => updateQty(-1)} disabled={(product.stockQuantity || 0) <= 0 || qty <= 1} className="w-10 h-full font-black text-xl hover:bg-gray-100 transition-colors cursor-pointer disabled:opacity-50">-</button>
                    <input type="number" readOnly value={(product.stockQuantity || 0) > 0 ? qty : 0} className="w-12 h-full text-center font-bold text-lg outline-none border-x-2 border-gray-200" />
                    <button onClick={() => updateQty(1)} disabled={(product.stockQuantity || 0) <= 0 || qty >= (product.stockQuantity || 0)} className="w-10 h-full font-black text-xl hover:bg-gray-100 transition-colors cursor-pointer disabled:opacity-50">+</button>
                </div>
                
                <button disabled={(product.stockQuantity || 0) <= 0} onClick={handleAddToCart} className="flex-1 bg-tech-dark text-white rounded-xl font-black uppercase text-lg shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow hover:bg-gray-800 active:scale-95 transition-transform duration-200 flex items-center justify-center gap-2 h-14 border-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
                    <i className="fa-solid fa-cart-plus"></i> Thêm vào giỏ
                </button>
                
                <button disabled={(product.stockQuantity || 0) <= 0} onClick={handleAddToCart} className="flex-1 bg-red-400 text-white rounded-xl font-black uppercase text-lg shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow hover:bg-red-500 active:scale-95 transition-transform duration-200 flex items-center justify-center gap-2 h-14 border-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
                    Mua ngay
                </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-auto">
                <div className="bg-blue-50 border border-gray-100 rounded-xl p-3 flex items-center gap-3 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow">
                    <div className="w-10 h-10 bg-red-400 rounded-lg flex items-center justify-center text-white font-bold border border-gray-100">
                        <i className="fa-solid fa-shield-halved"></i>
                    </div>
                    <div>
                        <p className="font-bold text-sm text-tech-dark">Bảo hành 12 tháng</p>
                        <p className="text-xs font-semibold text-gray-500">Chính hãng</p>
                    </div>
                </div>
                <div className="bg-emerald-50 border border-gray-100 rounded-xl p-3 flex items-center gap-3 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow">
                    <div className="w-10 h-10 bg-tech-success rounded-lg flex items-center justify-center text-white font-bold border border-gray-100">
                        <i className="fa-solid fa-truck-fast"></i>
                    </div>
                    <div>
                        <p className="font-bold text-sm text-tech-dark">Giao hàng hỏa tốc</p>
                        <p className="text-xs font-semibold text-gray-500">Nhận trong 2 giờ</p>
                    </div>
                </div>
            </div>

            {/* Cart Success Modal */}
            {showModal && (
                <div className="fixed inset-0 modal-overlay z-50 flex items-center justify-center p-4">
                    <div className="bg-white max-w-md w-full rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow text-center p-8 relative overflow-hidden animate-fade-in-up">
                        <div className="absolute top-0 left-0 w-full h-4 bg-tech-success"></div>
                        <i className="fa-solid fa-cart-arrow-down text-6xl text-tech-success mb-4 mt-2"></i>
                        <h3 className="text-2xl font-black uppercase text-tech-dark mb-2">Đã thêm vào giỏ!</h3>
                        <p className="text-gray-600 font-semibold mb-8">
                            Bạn vừa thêm <span className="font-bold text-tech-dark">{qty}</span> sản phẩm {product.productName} vào giỏ hàng.
                        </p>
                        
                        <div className="flex gap-4">
                            <button onClick={() => setShowModal(false)} className="flex-1 px-4 py-3 bg-white text-tech-dark border border-gray-100 font-bold rounded-xl shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow hover:bg-gray-50 active:scale-95 transition-transform duration-200 cursor-pointer">
                                Tiếp tục mua
                            </button>
                            <button onClick={() => navigate('/cart')} className="flex-1 px-4 py-3 bg-red-400 text-white border border-gray-100 font-bold rounded-xl shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow hover:bg-red-500 active:scale-95 transition-transform duration-200 cursor-pointer">
                                Thanh toán <i className="fa-solid fa-arrow-right ml-1"></i>
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProductInfo;
