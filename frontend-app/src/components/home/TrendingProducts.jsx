import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { addToCartWithAggregation } from '../../utils/cartUtils';
import { getImageSrc } from '../../utils/imageUtils';

const TrendingProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('Gợi ý cho bạn');

    useEffect(() => {
        // Fetch products from API Gateway
        axios.get('http://localhost:8900/api/catalog/products')
            .then(response => {
                setProducts(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Error fetching products:", error);
                setLoading(false);
            });
    }, []);

    const tabs = [
        { id: 'Gợi ý cho bạn', name: 'Gợi ý cho bạn' },
        { id: 'Điện thoại', name: 'Điện thoại nổi bật' },
        { id: 'Laptop', name: 'Laptop & Mac' },
        { id: 'Âm thanh', name: 'Tai nghe & Loa' }
    ];

    const getFilteredProducts = () => {
        if (!products || products.length === 0) return [];
        
        switch (activeTab) {
            case 'Điện thoại':
                return products.filter(p => 
                    p.category.includes('iPhone') || 
                    p.category.includes('Samsung') || 
                    p.category.includes('Xiaomi') || 
                    p.category.includes('Oppo') || 
                    p.category.includes('Điện thoại')
                ).slice(0, 8);
            case 'Laptop':
                return products.filter(p => 
                    p.category.includes('Laptop') || 
                    p.category.includes('MacBook')
                ).slice(0, 8);
            case 'Âm thanh':
                return products.filter(p => 
                    p.category.includes('Tai nghe') || 
                    p.category.includes('Loa') ||
                    p.category.includes('Cáp âm thanh')
                ).slice(0, 8);
            case 'Gợi ý cho bạn':
            default:
                // Return a mix or just the first 8
                return products.slice(0, 8);
        }
    };

    const displayedProducts = getFilteredProducts();

    if (loading) {
        return <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center"><i className="fa-solid fa-spinner fa-spin text-4xl text-red-400"></i></div>;
    }

    return (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <h2 className="text-3xl font-black uppercase text-tech-dark border-l-8 border-red-400 pl-4">Gợi ý sản phẩm</h2>
                <a href="/store" className="text-red-400 font-bold hover:underline hidden md:block">Xem tất cả <i className="fa-solid fa-arrow-right ml-1"></i></a>
            </div>

            {/* Tabs */}
            <div className="flex overflow-x-auto hide-scrollbar gap-4 mb-8 pb-2">
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`whitespace-nowrap px-6 py-3 rounded-xl font-bold border-2 transition-all shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow ${
                            activeTab === tab.id 
                            ? 'bg-tech-dark text-white border-tech-dark' 
                            : 'bg-white text-tech-dark border-gray-200 hover:border-tech-dark'
                        }`}
                    >
                        {tab.name}
                    </button>
                ))}
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {displayedProducts.length === 0 ? (
                    <p className="col-span-full text-center text-gray-500 font-bold py-12">Không tìm thấy sản phẩm nào trong mục này.</p>
                ) : (
                    displayedProducts.map((product) => (
                        <div 
                            key={product.id} 
                            onClick={() => window.location.href = `/product/${product.id}`}
                            className="bg-white rounded-2xl shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow flex flex-col group h-full cursor-pointer hover:-translate-y-1 hover:shadow-lg transition-all duration-300 border-2 border-transparent hover:border-tech-dark"
                        >
                            <div className="relative p-6 border-b-2 border-gray-100 group-hover:border-tech-dark flex justify-center bg-gray-50 rounded-t-2xl overflow-hidden h-64 block transition-colors">
                                {product.price < 5000000 && (
                                    <span className="absolute top-4 left-4 bg-tech-danger text-white text-xs font-black px-3 py-1 rounded-full z-10">HOT</span>
                                )}
                                {(product.stockQuantity || 0) <= 0 && (
                                    <div className="absolute inset-0 bg-white/70 flex items-center justify-center z-20">
                                        <span className="bg-tech-danger text-white font-black px-4 py-2 rounded-xl border border-gray-100 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow rotate-[-10deg]">HẾT HÀNG</span>
                                    </div>
                                )}
                                <img src={getImageSrc(product.imageBase64)} alt={product.productName} className="object-contain h-full group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <div className="p-5 flex-1 flex flex-col">
                                <div className="text-xs text-red-400 font-bold uppercase mb-1 tracking-wider">{product.category}</div>
                                <h3 className="text-lg font-bold text-tech-dark leading-tight mb-2 group-hover:text-red-400 transition-colors line-clamp-2">
                                    {product.productName}
                                </h3>
                                
                                <div className="flex gap-2 mb-4">
                                    <span className="text-xs font-bold text-gray-600 bg-gray-100 px-2 py-1 rounded border border-gray-200">Chính hãng</span>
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
                                        className="bg-white text-tech-dark w-full py-3 rounded-xl flex items-center justify-center gap-2 font-black uppercase text-sm shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow hover:bg-tech-dark hover:text-white transition-colors active:translate-y-1 active:translate-x-1 active:shadow-none border border-gray-100 cursor-pointer group-hover:bg-red-400 group-hover:border-red-400 group-hover:text-tech-dark disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-500 disabled:hover:bg-gray-200 disabled:hover:text-gray-500 disabled:border-gray-400"
                                    >
                                        <i className="fa-solid fa-cart-plus text-lg"></i> Chọn Mua
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
            
            <div className="mt-10 text-center">
                <Link to="/store" className="inline-block bg-white text-tech-dark px-10 py-4 rounded-xl font-black border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow hover:bg-tech-dark hover:text-white transition-all hover:-translate-y-1">
                    Xem tất cả {products.length} sản phẩm <i className="fa-solid fa-arrow-right ml-2"></i>
                </Link>
            </div>
        </section>
    );
};

export default TrendingProducts;
