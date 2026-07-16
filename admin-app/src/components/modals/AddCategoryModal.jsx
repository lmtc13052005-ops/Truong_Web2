import React, { useState } from 'react';
import axios from '../../utils/axiosConfig';

const AddCategoryModal = ({ isOpen, onClose, onAddSuccess, categories = [] }) => {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [icon, setIcon] = useState('fa-box');
    const [status, setStatus] = useState(1);
    const [parentId, setParentId] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    if (!isOpen) return null;

    const rootCategories = categories.filter(c => !c.parentId);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const newCategory = {
            name: name,
            description: description,
            icon: icon,
            status: parseInt(status),
            parentId: parentId ? parseInt(parentId) : null
        };

        axios.post('http://localhost:8900/api/catalog/admin/categories', newCategory)
            .then(response => {
                setIsSubmitting(false);
                setName('');
                setDescription('');
                setIcon('fa-box');
                setStatus(1);
                setParentId('');
                
                if (onAddSuccess) onAddSuccess();
                onClose();
            })
            .catch(error => {
                console.error("Error adding category:", error);
                setIsSubmitting(false);
                alert("Có lỗi xảy ra khi thêm danh mục!");
            });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
            
            <div className="relative bg-white rounded-2xl w-[500px] max-w-[90%] flex flex-col shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow border-4 border-tech-dark animate-fade-in-up">
                <div className="p-6 border-b-2 border-tech-dark bg-tech-accent text-white rounded-t-xl flex justify-between items-center">
                    <h2 className="text-2xl font-black flex items-center">
                        <i className="fa-solid fa-folder-plus mr-3"></i> Thêm Danh Mục Mới
                    </h2>
                    <button onClick={onClose} className="text-white hover:text-gray-200 cursor-pointer">
                        <i className="fa-solid fa-xmark text-2xl font-bold"></i>
                    </button>
                </div>
                <div className="p-6">
                    <form id="addCategoryForm" onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block font-bold mb-2">Tên danh mục *</label>
                            <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-2 border border-gray-100 rounded-lg outline-none bg-gray-50 focus:bg-white" />
                        </div>
                        <div>
                            <label className="block font-bold mb-2">Mô tả</label>
                            <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} className="w-full px-4 py-2 border border-gray-100 rounded-lg outline-none bg-gray-50 focus:bg-white" />
                        </div>
                        
                        <div>
                            <label className="block font-bold mb-2">Danh mục cha</label>
                            <select value={parentId} onChange={(e) => setParentId(e.target.value)} className="w-full px-4 py-2 border border-gray-100 rounded-lg outline-none bg-gray-50 focus:bg-white">
                                <option value="">--- Trống (Danh mục gốc) ---</option>
                                {rootCategories.map(cat => (
                                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                                ))}
                            </select>
                            <p className="text-xs text-gray-500 mt-1">Chọn danh mục cha nếu đây là danh mục con.</p>
                        </div>

                        <div className="grid grid-cols-2 gap-5">
                            <div>
                                <label className="block font-bold mb-2">Icon (FontAwesome)</label>
                                <input type="text" value={icon} onChange={(e) => setIcon(e.target.value)} placeholder="fa-box" className="w-full px-4 py-2 border border-gray-100 rounded-lg outline-none bg-gray-50 focus:bg-white" />
                            </div>
                            <div>
                                <label className="block font-bold mb-2">Trạng thái</label>
                                <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full px-4 py-2 border border-gray-100 rounded-lg outline-none bg-gray-50 focus:bg-white">
                                    <option value="1">Hiển thị</option>
                                    <option value="0">Đang ẩn</option>
                                </select>
                            </div>
                        </div>
                    </form>
                </div>
                <div className="p-6 border-t-2 border-tech-dark bg-gray-50 rounded-b-xl flex justify-end gap-4">
                    <button type="button" onClick={onClose} className="px-6 py-2 border border-gray-100 rounded-lg font-bold bg-white text-tech-dark hover:bg-gray-100 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow cursor-pointer">Hủy</button>
                    <button type="submit" form="addCategoryForm" disabled={isSubmitting} className="px-6 py-2 border border-gray-100 rounded-lg font-bold bg-tech-accent text-white hover:bg-purple-600 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow cursor-pointer flex items-center">
                        {isSubmitting ? <i className="fa-solid fa-spinner fa-spin mr-2"></i> : <i className="fa-solid fa-save mr-2"></i>} 
                        Lưu Danh Mục
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddCategoryModal;
