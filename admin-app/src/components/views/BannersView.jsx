import React, { useState, useEffect } from 'react';
import axios from '../../utils/axiosConfig';
import BannerModal from '../modals/BannerModal';

const BannersView = () => {
    const [banners, setBanners] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingBanner, setEditingBanner] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchBanners = async () => {
        setLoading(true);
        try {
            const response = await axios.get('http://localhost:8900/api/catalog/admin/banners');
            setBanners(response.data);
        } catch (error) {
            console.error("Error fetching banners:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBanners();
    }, []);

    const handleAddClick = () => {
        setEditingBanner(null);
        setIsModalOpen(true);
    };

    const handleEditClick = (banner) => {
        setEditingBanner(banner);
        setIsModalOpen(true);
    };

    const handleDeleteClick = async (id) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa Banner này? Hành động không thể hoàn tác.')) {
            try {
                await axios.delete(`http://localhost:8900/api/catalog/admin/banners/${id}`);
                setBanners(banners.filter(b => b.id !== id));
            } catch (error) {
                console.error("Error deleting banner:", error);
                alert("Lỗi khi xóa Banner.");
            }
        }
    };

    const handleSaveBanner = async (formData) => {
        try {
            if (editingBanner) {
                const response = await axios.put(`http://localhost:8900/api/catalog/admin/banners/${editingBanner.id}`, {
                    ...editingBanner,
                    ...formData
                });
                setBanners(banners.map(b => 
                    b.id === editingBanner.id ? response.data : b
                ));
            } else {
                const response = await axios.post('http://localhost:8900/api/catalog/admin/banners', formData);
                setBanners([...banners, response.data]);
            }
            setIsModalOpen(false);
        } catch (error) {
            console.error("Error saving banner:", error);
            alert("Lỗi khi lưu Banner.");
        }
    };

    const getPositionLabel = (pos) => {
        switch(pos) {
            case 'home_main': return 'Slider Chính (Home)';
            case 'home_sub': return 'Banner Phụ (Home)';
            case 'category_top': return 'Top Danh Mục';
            default: return pos;
        }
    };

    return (
        <div className="animate-[fadeIn_0.3s_ease-in-out] h-full flex flex-col">
            
            {/* Header Area */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                <div>
                    <h1 className="text-3xl font-black text-tech-dark uppercase tracking-tight">Banner & Slider</h1>
                    <p className="text-gray-500 font-bold mt-1">Quản lý hình ảnh quảng cáo và slider hiển thị</p>
                </div>
                
                <button 
                    onClick={handleAddClick}
                    className="bg-tech-warning text-white px-6 py-3 rounded-xl font-black uppercase flex items-center justify-center gap-2 border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow hover:bg-yellow-500 transition-all active:scale-95 transition-transform duration-200 shrink-0"
                >
                    <i className="fa-solid fa-plus"></i> Thêm Banner Mới
                </button>
            </div>

            {/* Grid Layout for Banners */}
            <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 pb-4">
                {loading ? (
                    <div className="flex items-center justify-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-400"></div>
                    </div>
                ) : (
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                    {banners.length > 0 ? banners.map(banner => (
                        <div key={banner.id} className="bg-white rounded-2xl border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow flex flex-col overflow-hidden group">
                            
                            {/* Banner Image Preview */}
                            <div className="h-48 bg-gray-100 relative border-b-2 border-tech-dark overflow-hidden flex items-center justify-center">
                                {banner.imageUrl ? (
                                    <img src={banner.imageUrl} alt={banner.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                ) : (
                                    <div className="text-gray-400 text-center">
                                        <i className="fa-regular fa-image text-4xl mb-2"></i>
                                        <p className="font-bold text-sm">Chưa có ảnh</p>
                                    </div>
                                )}
                                
                                {/* Status Badge */}
                                <div className="absolute top-4 left-4">
                                    {banner.status === 'active' ? (
                                        <span className="bg-tech-success text-white px-3 py-1 rounded-lg text-xs font-black uppercase border border-gray-100 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow flex items-center gap-1">
                                            <i className="fa-solid fa-eye"></i> Hiển thị
                                        </span>
                                    ) : (
                                        <span className="bg-gray-200 text-gray-500 px-3 py-1 rounded-lg text-xs font-black uppercase border border-gray-100 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow flex items-center gap-1">
                                            <i className="fa-solid fa-eye-slash"></i> Đã Ẩn
                                        </span>
                                    )}
                                </div>

                                {/* Order Badge */}
                                <div className="absolute top-4 right-4 w-8 h-8 bg-white border border-gray-100 rounded-lg flex items-center justify-center font-black text-tech-dark shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow" title="Thứ tự hiển thị">
                                    #{banner.displayOrder}
                                </div>
                            </div>

                            {/* Banner Details */}
                            <div className="p-5 flex flex-col flex-1">
                                <h3 className="text-xl font-black text-tech-dark mb-2 line-clamp-1">{banner.title || '(Chưa có tiêu đề)'}</h3>
                                
                                <div className="space-y-2 mb-6 flex-1">
                                    <div className="flex items-start gap-2 text-sm">
                                        <i className="fa-solid fa-location-dot mt-1 text-gray-400 w-4 text-center"></i>
                                        <span className="font-bold text-gray-600">Vị trí: <span className="text-red-400">{getPositionLabel(banner.position)}</span></span>
                                    </div>
                                    <div className="flex items-start gap-2 text-sm">
                                        <i className="fa-solid fa-link mt-1 text-gray-400 w-4 text-center"></i>
                                        <span className="font-bold text-gray-600 line-clamp-1">
                                            Link: {banner.linkUrl ? <a href={banner.linkUrl} target="_blank" rel="noreferrer" className="text-blue-500 hover:underline">{banner.linkUrl}</a> : <span className="text-gray-400 italic">Không có</span>}
                                        </span>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex gap-3 pt-4 border-t-2 border-gray-100">
                                    <button 
                                        onClick={() => handleEditClick(banner)}
                                        className="flex-1 py-2 bg-white text-tech-dark border border-gray-100 rounded-xl font-black uppercase hover:bg-gray-50 hover:text-red-400 transition-colors shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow active:scale-95 transition-transform duration-200 flex items-center justify-center gap-2"
                                    >
                                        <i className="fa-solid fa-pen"></i> Chỉnh sửa
                                    </button>
                                    <button 
                                        onClick={() => handleDeleteClick(banner.id)}
                                        className="w-12 h-12 bg-white text-gray-400 border border-gray-100 rounded-xl font-black hover:bg-red-50 hover:text-tech-danger transition-colors shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow active:scale-95 transition-transform duration-200 flex items-center justify-center"
                                        title="Xóa Banner"
                                    >
                                        <i className="fa-solid fa-trash"></i>
                                    </button>
                                </div>
                            </div>

                        </div>
                    )) : (
                        <div className="col-span-full bg-white rounded-2xl border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow p-12 text-center flex flex-col items-center justify-center h-64">
                            <i className="fa-solid fa-images text-6xl text-gray-300 mb-4"></i>
                            <h3 className="text-xl font-black text-gray-400 uppercase">Chưa Có Banner Nào</h3>
                            <p className="text-gray-500 font-bold mt-2">Bấm nút "Thêm Banner Mới" ở góc trên để tạo mới nhé.</p>
                        </div>
                    )}
                </div>
                )}
            </div>

            <BannerModal 
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                banner={editingBanner}
                onSave={handleSaveBanner}
            />
        </div>
    );
};

export default BannersView;
