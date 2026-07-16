import React from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { addToCartWithAggregation } from '../../utils/cartUtils';
import { getImageSrc } from '../../utils/imageUtils';

const ProductGrid = ({ products, onOpenMobileFilter, page, totalPages, totalElements, sort, onPageChange, onSortChange }) => {
    
    const formatPrice = (price) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
    };

    return (
        <div className="flex-1">
            {/* Toolbar */}
            <div className="bg-white border border-gray-100 rounded-2xl p-4 flex flex-col sm:flex-row justify-between items-center mb-6 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow gap-4">
                <p className="font-bold text-gray-600">
                    Hiển thị <span className="text-tech-dark font-black">{totalElements === 0 ? 0 : page * 9 + 1}-{Math.min((page + 1) * 9, totalElements)}</span> của {totalElements} sản phẩm
                </p>
                
                <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                    {/* Mobile Filter Trigger */}
                    <button onClick={onOpenMobileFilter} className="lg:hidden flex items-center gap-2 border border-gray-100 px-4 py-2 rounded-lg font-bold bg-gray-50 hover:bg-gray-100 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow">
                        <i className="fa-solid fa-filter"></i> Lọc
                    </button>

                    {/* Sort Dropdown */}
                    <div className="flex items-center gap-2">
                        <label className="font-bold text-tech-dark hidden sm:block">Sắp xếp:</label>
                        <select 
                            value={sort} 
                            onChange={(e) => onSortChange(e.target.value)}
                            className="border border-gray-100 rounded-lg px-4 py-2 font-bold bg-white shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow outline-none cursor-pointer focus:bg-gray-50"
                        >
                            <option value="id,desc">Mới nhất</option>
                            <option value="id,asc">Cũ nhất</option>
                            <option value="price,asc">Giá: Thấp đến cao</option>
                            <option value="price,desc">Giá: Cao đến thấp</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {products.length === 0 ? (
                    <p className="col-span-full text-center text-gray-500 font-bold py-10">Không tìm thấy sản phẩm nào.</p>
                ) : (
                    products.map((product) => (
                        <div 
                            key={product.id} 
                            onClick={() => window.location.href = `/product/${product.id}`}
                            className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow flex flex-col group h-full border border-gray-100 cursor-pointer hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
                        >
                            <div className="relative p-6 border-b-2 border-tech-dark flex justify-center bg-gray-50 rounded-t-xl overflow-hidden h-56 block">
                                {product.id % 3 === 0 && (
                                    <span className="absolute top-4 left-4 bg-tech-danger text-white text-xs font-bold px-3 py-1 rounded-full border border-gray-100 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow z-10">-15%</span>
                                )}
                                {product.id % 5 === 0 && (
                                    <span className="absolute top-4 left-4 bg-tech-warning text-tech-dark text-xs font-bold px-3 py-1 rounded-full border border-gray-100 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow z-10">Mới</span>
                                )}
                                {(product.stockQuantity || 0) <= 0 && (
                                    <div className="absolute inset-0 bg-white/70 flex items-center justify-center z-20">
                                        <span className="bg-tech-danger text-white font-black px-4 py-2 rounded-xl border border-gray-100 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow rotate-[-10deg]">HẾT HÀNG</span>
                                    </div>
                                )}
                                <img src={getImageSrc(product.imageBase64)} alt={product.productName} className="object-contain h-full group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <div className="p-5 flex-1 flex flex-col">
                                <div className="text-xs text-gray-500 font-bold uppercase mb-1">{product.category}</div>
                                <h3 className="text-lg font-bold text-tech-dark leading-tight mb-2 group-hover:text-red-400 transition-colors line-clamp-2">
                                    {product.productName}
                                </h3>
                                
                                <div className="flex gap-2 mb-4">
                                    <span className="text-xs font-bold text-tech-dark bg-gray-100 px-2 py-1 rounded border border-gray-100">Chính hãng</span>
                                </div>

                                <div className="mt-auto">
                                    <div className="mb-4">
                                        <p className="text-tech-danger font-black text-xl">{formatPrice(product.price)}</p>
                                        {product.id % 3 === 0 && (
                                            <p className="text-gray-400 text-sm line-through font-semibold">{formatPrice(product.price * 1.15)}</p>
                                        )}
                                    </div>
                                    <button 
                                        disabled={(product.stockQuantity || 0) <= 0}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            e.stopPropagation();
                                            addToCartWithAggregation(product.id, 1, product.stockQuantity).then(() => {
                                                alert('Đã thêm vào giỏ hàng!');
                                            }).catch(err => console.error(err));
                                        }}
                                        className="bg-tech-dark text-white w-full py-3 rounded-xl flex items-center justify-center gap-2 font-black uppercase text-sm shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow hover:bg-red-400 transition-colors active:translate-y-1 active:translate-x-1 active:shadow-none border border-gray-100 cursor-pointer relative z-10 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        <i className="fa-solid fa-cart-plus text-lg"></i> Chọn Mua
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="mt-12 flex justify-center">
                    <div className="flex items-center gap-2">
                        <button 
                            onClick={() => onPageChange(page - 1)}
                            disabled={page === 0}
                            className={`w-10 h-10 border border-gray-100 rounded-xl bg-white font-bold shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow flex items-center justify-center ${page === 0 ? 'text-gray-400 cursor-not-allowed' : 'text-tech-dark hover:bg-gray-50 active:scale-95 transition-transform duration-200'}`}
                        >
                            <i className="fa-solid fa-angle-left"></i>
                        </button>
                        
                        {[...Array(totalPages)].map((_, i) => (
                            <button 
                                key={i}
                                onClick={() => onPageChange(i)}
                                className={`w-10 h-10 border border-gray-100 rounded-xl font-bold shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow flex items-center justify-center active:scale-95 transition-transform duration-200 ${page === i ? 'bg-red-400 text-white font-black' : 'bg-white text-tech-dark hover:bg-gray-50'}`}
                            >
                                {i + 1}
                            </button>
                        ))}

                        <button 
                            onClick={() => onPageChange(page + 1)}
                            disabled={page === totalPages - 1}
                            className={`w-10 h-10 border border-gray-100 rounded-xl bg-white font-bold shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow flex items-center justify-center ${page === totalPages - 1 ? 'text-gray-400 cursor-not-allowed' : 'text-tech-dark hover:bg-gray-50 active:scale-95 transition-transform duration-200'}`}
                        >
                            <i className="fa-solid fa-angle-right"></i>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProductGrid;
