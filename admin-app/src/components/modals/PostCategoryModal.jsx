import React, { useState, useEffect } from 'react';

const PostCategoryModal = ({ isOpen, onClose, category, onSave }) => {
    const [isVisible, setIsVisible] = useState(false);
    const [isRendered, setIsRendered] = useState(false);
    
    const [formData, setFormData] = useState({
        name: '',
        icon: 'fa-solid fa-star',
        description: ''
    });

    useEffect(() => {
        if (isOpen) {
            setIsRendered(true);
            requestAnimationFrame(() => {
                requestAnimationFrame(() => setIsVisible(true));
            });
            if (category) {
                setFormData({
                    name: category.name || '',
                    icon: category.icon || 'fa-solid fa-star',
                    description: category.description || ''
                });
            } else {
                setFormData({
                    name: '',
                    icon: 'fa-solid fa-star',
                    description: ''
                });
            }
        } else {
            setIsVisible(false);
            const timer = setTimeout(() => setIsRendered(false), 300);
            return () => clearTimeout(timer);
        }
    }, [isOpen, category]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    if (!isRendered) return null;

    return (
        <div className={`fixed inset-0 modal-overlay z-50 flex items-center justify-center p-4 transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <div className={`bg-white w-full max-w-md rounded-2xl border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow flex flex-col transition-transform duration-300 ${isVisible ? 'scale-100' : 'scale-95'}`}>
                
                <div className="p-6 border-b-2 border-tech-dark flex justify-between items-center bg-tech-dark text-white rounded-t-xl">
                    <h3 className="text-xl font-black uppercase tracking-wider">
                        {category ? 'Sửa Danh Mục Blog' : 'Thêm Danh Mục Blog'}
                    </h3>
                    <button onClick={onClose} className="text-white hover:text-red-400 w-8 h-8 flex items-center justify-center font-bold text-xl transition-colors active:scale-95 transition-transform duration-200">
                        <i className="fa-solid fa-xmark"></i>
                    </button>
                </div>
                
                <div className="p-6">
                    <form id="postCategoryForm" onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block font-black text-gray-500 text-sm mb-2 uppercase">Tên danh mục *</label>
                            <input 
                                type="text" 
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="VD: Đánh giá sản phẩm" 
                                className="w-full px-4 py-3 border border-gray-100 focus:border-tech-dark rounded-xl outline-none bg-gray-50 focus:bg-white font-bold transition-colors" 
                                required 
                            />
                        </div>
                        <div>
                            <label className="block font-black text-gray-500 text-sm mb-2 uppercase">Icon (FontAwesome)</label>
                            <div className="relative">
                                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-red-400">
                                    <i className={formData.icon || 'fa-solid fa-star'}></i>
                                </div>
                                <input 
                                    type="text" 
                                    name="icon"
                                    value={formData.icon}
                                    onChange={handleChange}
                                    className="w-full pl-11 pr-4 py-3 border border-gray-100 focus:border-tech-dark rounded-xl outline-none bg-gray-50 focus:bg-white font-bold transition-colors" 
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block font-black text-gray-500 text-sm mb-2 uppercase">Mô tả ngắn</label>
                            <textarea 
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                rows="3" 
                                className="w-full px-4 py-3 border border-gray-100 focus:border-tech-dark rounded-xl outline-none bg-gray-50 focus:bg-white font-bold transition-colors custom-scrollbar" 
                                placeholder="Mô tả về danh mục này..."
                            ></textarea>
                        </div>
                    </form>
                </div>
                
                <div className="p-6 border-t-2 border-gray-100 bg-gray-50 rounded-b-xl flex justify-end gap-4">
                    <button type="button" onClick={onClose} className="px-6 py-2.5 border border-gray-100 text-gray-600 rounded-xl font-black bg-white hover:bg-gray-100 transition-colors active:scale-95 transition-transform duration-200">
                        Hủy
                    </button>
                    <button type="submit" form="postCategoryForm" className="px-6 py-2.5 border border-gray-100 rounded-xl font-black bg-tech-dark text-white shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow hover:bg-gray-800 transition-all active:scale-95 transition-transform duration-200">
                        Lưu lại
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PostCategoryModal;
