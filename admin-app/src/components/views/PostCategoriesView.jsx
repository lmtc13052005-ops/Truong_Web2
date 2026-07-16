import React, { useState, useEffect } from 'react';
import axios from 'axios';
import PostCategoryModal from '../modals/PostCategoryModal';

const PostCategoriesView = () => {
    const [categories, setCategories] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchCategories = async () => {
        setLoading(true);
        try {
            const response = await axios.get('http://localhost:8900/api/catalog/news/categories');
            setCategories(response.data);
        } catch (error) {
            console.error("Error fetching categories:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const handleAddClick = () => {
        setEditingCategory(null);
        setIsModalOpen(true);
    };

    const handleEditClick = (e, category) => {
        e.stopPropagation(); // Ngăn sự kiện click lan ra ngoài thẻ card
        setEditingCategory(category);
        setIsModalOpen(true);
    };

    const handleDeleteClick = async (e, id) => {
        e.stopPropagation();
        if (window.confirm('Bạn có chắc chắn muốn xóa danh mục này? Các bài viết bên trong có thể bị ảnh hưởng.')) {
            try {
                await axios.delete(`http://localhost:8900/api/catalog/news/categories/${id}`);
                setCategories(categories.filter(c => c.id !== id));
            } catch (error) {
                console.error("Error deleting category:", error);
                alert("Lỗi khi xóa danh mục.");
            }
        }
    };

    const handleSaveCategory = async (formData) => {
        try {
            if (editingCategory) {
                const response = await axios.put(`http://localhost:8900/api/catalog/news/categories/${editingCategory.id}`, {
                    ...editingCategory,
                    ...formData
                });
                setCategories(categories.map(c => c.id === editingCategory.id ? response.data : c));
            } else {
                const response = await axios.post('http://localhost:8900/api/catalog/news/categories', {
                    ...formData,
                    postCount: 0,
                    color: formData.color || 'text-red-400'
                });
                setCategories([...categories, response.data]);
            }
            setIsModalOpen(false);
        } catch (error) {
            console.error("Error saving category:", error);
            alert("Lỗi khi lưu danh mục.");
        }
    };

    return (
        <div className="animate-[fadeIn_0.3s_ease-in-out] h-full">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow p-6 h-full flex flex-col no-hover">
                
                <div className="flex justify-between items-center mb-6 pb-6 border-b-2 border-gray-100">
                    <div>
                        <h2 className="text-2xl font-black uppercase text-tech-dark tracking-tight">Danh mục Blog</h2>
                        <p className="text-gray-500 font-bold text-sm mt-1">Quản lý các chủ đề bài viết trên hệ thống</p>
                    </div>
                    <button 
                        onClick={handleAddClick} 
                        className="bg-tech-dark text-white px-6 py-2.5 rounded-xl font-black shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow border border-gray-100 hover:bg-gray-800 flex justify-center items-center gap-2 active:scale-95 transition-transform duration-200 transition-all"
                    >
                        <i className="fa-solid fa-plus"></i> <span className="hidden sm:inline">Thêm mới</span>
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 overflow-y-auto custom-scrollbar pb-4 pr-2">
                    {loading ? (
                        <div className="col-span-full py-12 text-center text-gray-500 font-bold bg-gray-50 rounded-xl">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-400 mx-auto mb-4"></div>
                            Đang tải danh mục...
                        </div>
                    ) : categories.length > 0 ? categories.map(category => (
                        <div 
                            key={category.id} 
                            onClick={(e) => handleEditClick(e, category)}
                            className="border border-gray-100 hover:border-red-400 rounded-xl p-5 flex items-center justify-between group transition-colors cursor-pointer bg-gray-50 hover:bg-white shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow hover:shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow"
                        >
                            <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 bg-white rounded-lg border border-gray-100 flex items-center justify-center text-xl group-hover:border-red-400 transition-colors shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow ${category.color || 'text-tech-dark'}`}>
                                    <i className={category.icon}></i>
                                </div>
                                <div>
                                    <h4 className="font-black text-tech-dark text-lg group-hover:text-red-400 transition-colors">{category.name}</h4>
                                    <p className="text-xs font-bold text-gray-500">{category.postCount} bài viết</p>
                                </div>
                            </div>
                            <button 
                                onClick={(e) => handleDeleteClick(e, category.id)}
                                className="w-10 h-10 flex items-center justify-center rounded-lg text-gray-400 hover:text-white hover:bg-tech-danger transition-colors"
                                title="Xóa danh mục"
                            >
                                <i className="fa-solid fa-trash"></i>
                            </button>
                        </div>
                    )) : (
                        <div className="col-span-full py-12 text-center border-2 border-dashed border-gray-300 rounded-xl bg-gray-50">
                            <i className="fa-solid fa-tags text-4xl text-gray-300 mb-3"></i>
                            <p className="text-gray-500 font-bold">Chưa có danh mục nào.</p>
                        </div>
                    )}
                </div>
            </div>

            <PostCategoryModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                category={editingCategory}
                onSave={handleSaveCategory}
            />
        </div>
    );
};

export default PostCategoriesView;
