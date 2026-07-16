import React, { useState, useEffect } from 'react';
import axios from '../../utils/axiosConfig';

const EditProductModal = ({ isOpen, onClose, product, onUpdateSuccess }) => {
    const [productName, setProductName] = useState('');
    const [price, setPrice] = useState('');
    const [stockQuantity, setStockQuantity] = useState('');
    const [category, setCategory] = useState('');
    const [description, setDescription] = useState('');
    const [imageBase64, setImageBase64] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        if (isOpen) {
            axios.get('http://localhost:8900/api/catalog/categories')
                .then(response => {
                    setCategories(response.data || []);
                })
                .catch(error => console.error("Error fetching categories:", error));
        }
    }, [isOpen]);

    useEffect(() => {
        if (product) {
            setProductName(product.productName || '');
            setPrice(product.price || '');
            setStockQuantity(product.stockQuantity !== null && product.stockQuantity !== undefined ? product.stockQuantity : '0');
            setCategory(product.category || '');
            setDescription(product.discription || '');
            setImageBase64(product.imageBase64 || '');
        }
    }, [product]);

    if (!isOpen || !product) return null;

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImageBase64(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const updatedProduct = {
            productName: productName,
            price: parseFloat(price),
            category: category,
            discription: description,
            availability: 1,
            stockQuantity: parseInt(stockQuantity),
            imageBase64: imageBase64
        };

        axios.put(`http://localhost:8900/api/catalog/admin/products/${product.id}`, updatedProduct)
            .then(response => {
                alert('Cập nhật sản phẩm thành công!');
                setIsSubmitting(false);
                if (onUpdateSuccess) {
                    onUpdateSuccess();
                }
                onClose();
            })
            .catch(error => {
                console.error("Error updating product:", error);
                alert('Có lỗi xảy ra khi cập nhật.');
                setIsSubmitting(false);
            });
    };

    return (
        <div className="fixed inset-0 modal-overlay z-50 flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-2xl rounded-2xl border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow flex flex-col max-h-[90vh]">
                <div className="p-6 border-b-2 border-tech-dark flex justify-between items-center bg-tech-warning rounded-t-xl">
                    <h3 className="text-xl font-black uppercase text-tech-dark">Chỉnh Sửa Sản Phẩm</h3>
                    <button onClick={onClose} className="text-tech-dark hover:text-black w-8 h-8 border border-gray-100 rounded flex items-center justify-center font-bold cursor-pointer">X</button>
                </div>
                <div className="p-6 overflow-y-auto">
                    <form id="editProductForm" className="space-y-4" onSubmit={handleSubmit}>
                        <div>
                            <label className="block font-bold mb-2">Tên sản phẩm *</label>
                            <input type="text" value={productName} onChange={(e) => setProductName(e.target.value)} className="w-full px-4 py-2 border border-gray-100 rounded-lg outline-none bg-gray-50 focus:bg-white" required />
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                            <div>
                                <label className="block font-bold mb-2">Giá bán (VNĐ) *</label>
                                <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} className="w-full px-4 py-2 border border-gray-100 rounded-lg outline-none bg-gray-50 focus:bg-white" required min="0" />
                            </div>
                            <div>
                                <label className="block font-bold mb-2">Tồn kho *</label>
                                <input type="number" value={stockQuantity} onChange={(e) => setStockQuantity(e.target.value)} className="w-full px-4 py-2 border border-gray-100 rounded-lg outline-none bg-gray-50 focus:bg-white" required min="0" />
                            </div>
                            <div>
                                <label className="block font-bold mb-2">Danh mục</label>
                                <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full px-4 py-2 border border-gray-100 rounded-lg outline-none bg-gray-50 focus:bg-white font-bold cursor-pointer">
                                    {categories.length > 0 ? (
                                        categories.map(cat => (
                                            <option key={cat.id} value={cat.name}>{cat.name}</option>
                                        ))
                                    ) : (
                                        <option value={category}>{category}</option>
                                    )}
                                </select>
                            </div>
                        </div>
                        <div>
                            <label className="block font-bold mb-2">Mô tả ngắn</label>
                            <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} className="w-full px-4 py-2 border border-gray-100 rounded-lg outline-none bg-gray-50 focus:bg-white" />
                        </div>
                        <div>
                            <label className="block font-bold mb-2">Hình ảnh sản phẩm</label>
                            <input type="file" accept="image/*" onChange={handleImageChange} className="w-full px-4 py-2 border border-gray-100 rounded-lg outline-none bg-gray-50 focus:bg-white cursor-pointer" />
                            {imageBase64 && (
                                <img src={imageBase64} alt="Preview" className="mt-4 w-32 h-32 object-cover border border-gray-100 rounded-lg shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow" />
                            )}
                        </div>
                    </form>
                </div>
                <div className="p-6 border-t-2 border-tech-dark bg-gray-50 rounded-b-xl flex justify-end gap-4">
                    <button type="button" onClick={onClose} className="px-6 py-2 border border-gray-100 rounded-lg font-bold bg-white text-tech-dark hover:bg-gray-100 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow cursor-pointer">Hủy</button>
                    <button type="submit" form="editProductForm" disabled={isSubmitting} className="px-6 py-2 border border-gray-100 rounded-lg font-bold bg-red-400 text-white hover:bg-red-500 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow cursor-pointer flex items-center">
                        {isSubmitting ? <i className="fa-solid fa-spinner fa-spin mr-2"></i> : <i className="fa-solid fa-save mr-2"></i>} 
                        Lưu Thay Đổi
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EditProductModal;
