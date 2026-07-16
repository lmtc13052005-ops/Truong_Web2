import React, { useState, useEffect } from 'react';
import axios from '../../utils/axiosConfig';
import AddProductModal from '../modals/AddProductModal';
import EditProductModal from '../modals/EditProductModal';

const ProductsView = ({ onAddProduct }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [categories, setCategories] = useState([]);
    const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    
    // Pagination state
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const fetchProducts = () => {
        setLoading(true);
        let url = 'http://localhost:8900/api/catalog/products';
        const params = new URLSearchParams();
        if (selectedCategoryFilter) params.append('category', selectedCategoryFilter);
        if (searchQuery) params.append('name', searchQuery);
        
        if (params.toString()) {
            url += `?${params.toString()}`;
        }

        axios.get(url)
            .then(response => {
                if (Array.isArray(response.data)) {
                    setProducts(response.data);
                    setCurrentPage(1); // Reset to page 1 on new fetch
                } else {
                    setProducts([]);
                }
                setLoading(false);
            })
            .catch(error => {
                console.error("Error fetching products:", error);
                setLoading(false);
            });
    };

    const fetchCategories = () => {
        axios.get('http://localhost:8900/api/catalog/categories')
            .then(response => {
                setCategories(response.data || []);
            })
            .catch(error => console.error("Error fetching categories:", error));
    };

    useEffect(() => {
        fetchProducts();
        fetchCategories();
        
        // Expose fetchProducts to window so AddProductModal can call it to refresh
        window.refreshProducts = fetchProducts;
    }, [selectedCategoryFilter, searchQuery]);

    const handleDeleteProduct = (id) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa sản phẩm này không?')) {
            axios.delete(`http://localhost:8900/api/catalog/admin/products/${id}`)
                .then(response => {
                    alert('Đã xóa thành công!');
                    fetchProducts();
                })
                .catch(error => {
                    console.error("Error deleting product:", error);
                    alert("Có lỗi xảy ra khi xóa sản phẩm!");
                });
        }
    };

    const handleEditClick = (product) => {
        setSelectedProduct(product);
        setIsEditModalOpen(true);
    };

    // Pagination logic
    const totalPages = Math.ceil(products.length / itemsPerPage) || 1;
    const currentProducts = products.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    const getImageSrc = (base64) => {
        if (!base64) return "https://placehold.co/100/ffffff/333333?text=IMG";
        if (base64.startsWith('data:image')) return base64;
        return `data:image/jpeg;base64,${base64}`;
    };

    return (
        <div className="h-full flex flex-col">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow p-6 h-full flex flex-col no-hover">
                
                {/* Toolbar */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 pb-6 border-b-2 border-gray-100">
                    <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                        <div className="flex border border-gray-100 rounded-xl overflow-hidden shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow bg-white">
                            <input type="text" placeholder="Tìm tên sản phẩm..." className="px-4 py-2 font-bold outline-none w-full sm:w-64 text-sm" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                            <button className="bg-tech-dark text-white px-4 border-l-2 border-tech-dark hover:bg-gray-800 transition-colors cursor-pointer"><i className="fa-solid fa-search"></i></button>
                        </div>
                        <select 
                            className="border border-gray-100 rounded-xl px-4 py-2 bg-white font-bold shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow outline-none cursor-pointer text-sm"
                            value={selectedCategoryFilter}
                            onChange={(e) => setSelectedCategoryFilter(e.target.value)}
                        >
                            <option value="">Tất cả danh mục</option>
                            {categories.map(cat => (
                                <option key={cat.id} value={cat.name}>{cat.name}</option>
                            ))}
                        </select>
                    </div>
                    <button onClick={() => setIsAddModalOpen(true)} className="bg-red-400 text-white px-6 py-2.5 rounded-xl font-black shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow border border-gray-100 hover:bg-red-500 w-full md:w-auto flex justify-center items-center gap-2 cursor-pointer">
                        <i className="fa-solid fa-plus"></i> Thêm sản phẩm
                    </button>
                </div>

                {/* Table */}
                <div className="overflow-x-auto flex-1 custom-scrollbar">
                    <table className="w-full text-left border-collapse min-w-[800px]">
                        <thead>
                            <tr className="text-gray-400 text-xs uppercase tracking-widest border-b-2 border-gray-100">
                                <th className="pb-4 font-black w-24">Hình ảnh</th>
                                <th className="pb-4 font-black">Thông tin sản phẩm</th>
                                <th className="pb-4 font-black">Danh mục</th>
                                <th className="pb-4 font-black">Giá bán</th>
                                <th className="pb-4 font-black text-center">Tồn kho</th>
                                <th className="pb-4 font-black text-right pr-4">Thao tác</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y-2 divide-gray-50">
                            {loading ? (
                                <tr>
                                    <td colSpan="5" className="py-8 text-center font-bold text-gray-500">
                                        <i className="fa-solid fa-spinner fa-spin text-2xl mr-2 text-red-400"></i> Đang tải dữ liệu...
                                    </td>
                                </tr>
                            ) : currentProducts.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="py-8 text-center font-bold text-gray-500">Chưa có sản phẩm nào.</td>
                                </tr>
                            ) : (
                                currentProducts.map(product => (
                                    <tr key={product.id} className="group hover:bg-gray-50 transition-colors">
                                        <td className="py-4">
                                            <div className="w-16 h-16 bg-white border border-gray-100 rounded-xl p-1 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow">
                                                <img src={getImageSrc(product.imageBase64)} className="w-full h-full object-contain" alt="img" />
                                            </div>
                                        </td>
                                        <td className="py-4">
                                            <p className="font-black text-tech-dark text-base mb-1 group-hover:text-red-400 transition-colors cursor-pointer">{product.productName}</p>
                                            <p className="text-xs font-bold text-gray-400">{product.discription}</p>
                                        </td>
                                        <td className="py-4">
                                            <span className="bg-gray-100 text-tech-dark border border-gray-100 px-3 py-1 rounded-lg text-xs font-black">{product.category}</span>
                                        </td>
                                        <td className="py-4">
                                            <span className="font-black text-tech-dark">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}</span>
                                        </td>
                                        <td className="py-4 text-center">
                                            {product.stockQuantity !== undefined && product.stockQuantity !== null ? (
                                                <span className={`px-2 py-1 text-xs font-bold rounded-lg border-2 ${product.stockQuantity > 0 ? 'bg-tech-success text-white border-tech-dark' : 'bg-tech-danger text-white border-tech-dark'}`}>
                                                    {product.stockQuantity}
                                                </span>
                                            ) : (
                                                <span className="px-2 py-1 text-xs font-bold rounded-lg bg-gray-200 text-gray-600 border border-gray-100">N/A</span>
                                            )}
                                        </td>
                                        <td className="py-4 text-right pr-4">
                                            <div className="flex justify-end gap-2">
                                                <button onClick={() => handleEditClick(product)} className="w-10 h-10 rounded-xl bg-white border border-gray-100 text-gray-600 hover:border-tech-warning hover:text-tech-warning transition-colors shadow-sm cursor-pointer">
                                                    <i className="fa-solid fa-pen"></i>
                                                </button>
                                                <button onClick={() => handleDeleteProduct(product.id)} className="w-10 h-10 rounded-xl bg-white border border-gray-100 text-gray-600 hover:border-tech-danger hover:text-tech-danger transition-colors shadow-sm cursor-pointer">
                                                    <i className="fa-solid fa-trash"></i>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
                
                {/* Pagination */}
                {products.length > 0 && (
                    <div className="pt-6 border-t-2 border-gray-100 flex justify-between items-center mt-auto">
                        <span className="font-bold text-sm text-gray-500">Trang {currentPage} / {totalPages}</span>
                        <div className="flex gap-2">
                            <button 
                                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                disabled={currentPage === 1}
                                className={`w-10 h-10 border-2 rounded-xl font-bold flex items-center justify-center transition-colors ${currentPage === 1 ? 'border-gray-200 bg-gray-50 text-gray-400 cursor-not-allowed' : 'border-tech-dark bg-white text-tech-dark hover:bg-gray-100 cursor-pointer shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow'}`}
                            >
                                <i className="fa-solid fa-angle-left"></i>
                            </button>
                            
                            {Array.from({ length: totalPages }, (_, i) => i + 1)
                                .filter(page => page === 1 || page === totalPages || Math.abs(currentPage - page) <= 1)
                                .map((page, index, array) => (
                                    <React.Fragment key={page}>
                                        {index > 0 && array[index - 1] !== page - 1 && (
                                            <span className="w-10 h-10 flex items-center justify-center text-gray-400 font-bold">...</span>
                                        )}
                                        <button 
                                            onClick={() => setCurrentPage(page)}
                                            className={`w-10 h-10 border-2 rounded-xl font-black flex items-center justify-center transition-colors shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow ${currentPage === page ? 'border-tech-dark bg-tech-dark text-white' : 'border-tech-dark bg-white text-tech-dark hover:bg-gray-100 cursor-pointer'}`}
                                        >
                                            {page}
                                        </button>
                                    </React.Fragment>
                                ))}

                            <button 
                                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                disabled={currentPage === totalPages}
                                className={`w-10 h-10 border-2 rounded-xl font-bold flex items-center justify-center transition-colors ${currentPage === totalPages ? 'border-gray-200 bg-gray-50 text-gray-400 cursor-not-allowed' : 'border-tech-dark bg-white text-tech-dark hover:bg-gray-100 cursor-pointer shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow'}`}
                            >
                                <i className="fa-solid fa-angle-right"></i>
                            </button>
                        </div>
                    </div>
                )}
            </div>

            <AddProductModal 
                isOpen={isAddModalOpen} 
                onClose={() => setIsAddModalOpen(false)} 
            />
            
            <EditProductModal 
                isOpen={isEditModalOpen} 
                onClose={() => setIsEditModalOpen(false)} 
                product={selectedProduct}
                onUpdateSuccess={fetchProducts}
            />
        </div>
    );
};

export default ProductsView;
