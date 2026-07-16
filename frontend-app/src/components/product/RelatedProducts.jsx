import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { getImageSrc } from '../../utils/imageUtils';

const RelatedProducts = ({ currentProductId, category }) => {
    const [relatedProducts, setRelatedProducts] = useState([]);

    useEffect(() => {
        if (!category) return;
        
        axios.get(`http://localhost:8900/api/catalog/products?category=${category}`)
            .then(res => {
                const filtered = res.data.filter(p => p.id !== currentProductId).slice(0, 4);
                setRelatedProducts(filtered);
            })
            .catch(err => console.error("Error fetching related products", err));
    }, [category, currentProductId]);

    if (relatedProducts.length === 0) return null;

    return (
        <div className="mt-16">
            <h3 className="text-2xl font-black text-tech-dark mb-6 uppercase border-l-4 border-red-400 pl-4">Sản Phẩm Cùng Danh Mục</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map(product => (
                    <Link to={`/product/${product.id}`} key={product.id} className="bg-white rounded-2xl border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow hover:shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow-lg transition-all group flex flex-col no-hover h-full">
                        <div className="relative p-4 border-b-2 border-tech-dark flex justify-center bg-gray-50 h-48 rounded-t-xl overflow-hidden block">
                            {product.id % 4 === 0 && (
                                <span className="absolute top-2 left-2 bg-tech-danger text-white text-xs font-bold px-2 py-1 rounded-lg border border-gray-100 z-10">-10%</span>
                            )}
                            {(product.stockQuantity || 0) <= 0 && (
                                <div className="absolute inset-0 bg-white/70 flex items-center justify-center z-20">
                                    <span className="bg-tech-danger text-white font-black px-3 py-1 rounded-lg border border-gray-100 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow rotate-[-10deg] text-sm">HẾT HÀNG</span>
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
                                <p className="text-tech-danger font-black text-xl mb-4">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}</p>
                                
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
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default RelatedProducts;
