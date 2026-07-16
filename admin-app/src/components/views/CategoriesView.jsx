import React, { useState, useEffect } from 'react';
import axios from '../../utils/axiosConfig';
import AddCategoryModal from '../modals/AddCategoryModal';
import EditCategoryModal from '../modals/EditCategoryModal';

const CategoriesView = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState(null);

    const fetchCategories = () => {
        setLoading(true);
        axios.get('http://localhost:8900/api/catalog/categories')
            .then(response => {
                setCategories(response.data || []);
                setLoading(false);
            })
            .catch(error => {
                console.error("Error fetching categories:", error);
                setError(error);
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const handleDelete = (id) => {
        // Check if it has children
        const hasChildren = categories.some(c => c.parentId === id);
        if (hasChildren) {
            alert('Không thể xóa danh mục này vì đang chứa danh mục con. Vui lòng xóa hoặc di chuyển danh mục con trước.');
            return;
        }

        if (window.confirm('Bạn có chắc chắn muốn xóa danh mục này không?')) {
            axios.delete(`http://localhost:8900/api/catalog/admin/categories/${id}`)
                .then(response => {
                    fetchCategories();
                })
                .catch(error => {
                    console.error("Error deleting category:", error);
                    alert("Có lỗi xảy ra khi xóa danh mục!");
                });
        }
    };

    const handleEditClick = (category) => {
        setSelectedCategory(category);
        setIsEditModalOpen(true);
    };

    const rootCategories = categories.filter(c => !c.parentId);
    const getChildren = (parentId) => categories.filter(c => c.parentId === parentId);

    const renderCategoryCard = (category, isChild = false) => (
        <div key={category.id} className={`${isChild ? 'bg-white border-dashed' : category.status === 1 ? 'bg-white' : 'bg-gray-50'} border border-gray-100 rounded-2xl p-5 shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow ${!isChild && 'hover:-translate-y-1'} transition-transform group flex flex-col relative ${isChild ? 'mt-4 ml-6 before:content-[""] before:absolute before:-left-6 before:top-1/2 before:w-6 before:h-0.5 before:bg-tech-dark before:-z-10' : ''}`}>
            <div className="flex justify-between items-start mb-4">
                <div className={`flex items-center gap-4`}>
                    <div className={`w-12 h-12 ${category.status === 1 ? 'bg-blue-100 border-red-400 text-red-400' : 'bg-gray-200 border-gray-400 text-gray-500'} rounded-xl border-2 flex items-center justify-center text-xl group-hover:scale-110 transition-transform`}>
                        <i className={`fa-solid ${category.icon || 'fa-folder'}`}></i>
                    </div>
                    <div>
                        <h3 className={`text-lg font-black ${category.status === 1 ? 'text-tech-dark' : 'text-gray-500'}`}>{category.name}</h3>
                        <span className={`font-bold text-xs ${category.status === 1 ? 'text-gray-500' : 'text-gray-400'}`}>ID: #{category.id}</span>
                    </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                    <span className={`${category.status === 1 ? 'bg-tech-success text-white' : 'bg-gray-300 text-gray-600'} px-2 py-0.5 rounded text-[10px] font-black border border-gray-100 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow`}>
                        {category.status === 1 ? 'Hiển thị' : 'Đang ẩn'}
                    </span>
                    <div className="flex gap-2 mt-1">
                        <button onClick={() => handleEditClick(category)} className="text-gray-400 hover:text-tech-warning transition-colors cursor-pointer"><i className="fa-solid fa-pen text-sm"></i></button>
                        <button onClick={() => handleDelete(category.id)} className="text-gray-400 hover:text-tech-danger transition-colors cursor-pointer"><i className="fa-solid fa-trash text-sm"></i></button>
                    </div>
                </div>
            </div>
            {category.description && <p className={`text-sm font-bold ${category.status === 1 ? 'text-gray-600' : 'text-gray-400'} mb-2`}>{category.description}</p>}
        </div>
    );

    return (
        <div className="h-full flex flex-col">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow p-6 h-full flex flex-col no-hover">
                <div className="flex justify-between items-center mb-6 pb-6 border-b-2 border-gray-100">
                    <h2 className="text-2xl font-black uppercase text-tech-dark hidden sm:block">Danh mục sản phẩm</h2>
                    <h2 className="text-xl font-black uppercase text-tech-dark sm:hidden">Danh mục</h2>
                    <button onClick={() => setIsAddModalOpen(true)} className="bg-red-400 text-white px-6 py-2.5 rounded-xl font-black shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow border border-gray-100 hover:bg-red-500 flex justify-center items-center gap-2 cursor-pointer">
                        <i className="fa-solid fa-plus"></i> Tạo mới
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto pb-4 custom-scrollbar pr-2 space-y-6">
                    {loading ? (
                        <div className="text-center py-10 font-bold text-gray-500">
                            <i className="fa-solid fa-spinner fa-spin text-2xl mr-2 text-red-400"></i> Đang tải dữ liệu...
                        </div>
                    ) : error ? (
                        <div className="text-center py-10 font-bold text-red-500">
                            Lỗi tải dữ liệu. Hãy thử lại!
                        </div>
                    ) : categories.length === 0 ? (
                        <div className="text-center py-10 font-bold text-gray-500">
                            Chưa có danh mục nào. Hãy thêm mới!
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {rootCategories.map(rootCat => {
                                const children = getChildren(rootCat.id);
                                return (
                                    <div key={rootCat.id} className="bg-gray-50 border border-gray-100 rounded-2xl p-6 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow flex flex-col relative z-0">
                                        {/* Parent Category */}
                                        {renderCategoryCard(rootCat, false)}
                                        
                                        {/* Child Categories */}
                                        {children.length > 0 && (
                                            <div className="mt-2 relative">
                                                <div className="absolute left-6 top-0 bottom-6 w-0.5 bg-tech-dark -z-10"></div>
                                                {children.map(child => renderCategoryCard(child, true))}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>

            <AddCategoryModal 
                isOpen={isAddModalOpen} 
                onClose={() => setIsAddModalOpen(false)} 
                onAddSuccess={fetchCategories}
                categories={categories}
            />
            
            <EditCategoryModal 
                isOpen={isEditModalOpen} 
                onClose={() => setIsEditModalOpen(false)} 
                category={selectedCategory}
                onUpdateSuccess={fetchCategories}
                categories={categories}
            />
        </div>
    );
};

export default CategoriesView;
