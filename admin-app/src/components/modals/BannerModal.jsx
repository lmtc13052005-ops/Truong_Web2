import React, { useState, useEffect } from 'react';

const BannerModal = ({ isOpen, onClose, banner, onSave }) => {
    const [isVisible, setIsVisible] = useState(false);
    const [isRendered, setIsRendered] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    
    const [formData, setFormData] = useState({
        title: '',
        imageUrl: '',
        linkUrl: '',
        position: 'home_main', // home_main, home_sub, category_top
        status: 'active',
        displayOrder: 1
    });

    useEffect(() => {
        if (isOpen) {
            setIsRendered(true);
            requestAnimationFrame(() => {
                requestAnimationFrame(() => setIsVisible(true));
            });
            if (banner) {
                setFormData({
                    title: banner.title || '',
                    imageUrl: banner.imageUrl || '',
                    linkUrl: banner.linkUrl || '',
                    position: banner.position || 'home_main',
                    status: banner.status || 'active',
                    displayOrder: banner.displayOrder || 1
                });
            } else {
                setFormData({
                    title: '',
                    imageUrl: '',
                    linkUrl: '',
                    position: 'home_main',
                    status: 'active',
                    displayOrder: 1
                });
            }
        } else {
            setIsVisible(false);
            const timer = setTimeout(() => setIsRendered(false), 300);
            return () => clearTimeout(timer);
        }
    }, [isOpen, banner]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setIsUploading(true);
        const uploadData = new FormData();
        uploadData.append('file', file);

        try {
            const response = await fetch('http://localhost:8900/api/catalog/news/upload', {
                method: 'POST',
                body: uploadData
            });
            if (response.ok) {
                const data = await response.json();
                setFormData(prev => ({ ...prev, imageUrl: data.url }));
            } else {
                alert("Lỗi khi tải ảnh lên.");
            }
        } catch (error) {
            console.error('Lỗi upload ảnh:', error);
            alert("Lỗi khi tải ảnh lên.");
        } finally {
            setIsUploading(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    if (!isRendered) return null;

    return (
        <div className={`fixed inset-0 modal-overlay z-50 flex items-center justify-center p-4 transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <div className={`bg-white w-full max-w-3xl rounded-2xl border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow flex flex-col max-h-[95vh] transition-transform duration-300 ${isVisible ? 'scale-100' : 'scale-95'}`}>
                
                <div className="p-6 border-b-2 border-tech-dark flex justify-between items-center bg-tech-dark text-white rounded-t-xl">
                    <h3 className="text-xl font-black uppercase tracking-wider">
                        {banner ? 'Sửa Banner' : 'Thêm Banner Mới'}
                    </h3>
                    <button onClick={onClose} className="text-white hover:text-tech-warning w-8 h-8 flex items-center justify-center font-bold text-xl transition-colors active:scale-95 transition-transform duration-200">
                        <i className="fa-solid fa-xmark"></i>
                    </button>
                </div>
                
                <div className="p-6 overflow-y-auto custom-scrollbar flex-1">
                    <form id="bannerForm" onSubmit={handleSubmit} className="space-y-6">
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Left Column: Image Preview */}
                            <div className="space-y-4">
                                <div>
                                    <label className="block font-black text-gray-500 text-sm mb-2 uppercase">Hình ảnh Banner *</label>
                                    <label className="border-2 border-dashed border-gray-400 rounded-xl p-2 text-center bg-gray-50 hover:bg-gray-100 transition-colors h-48 flex flex-col justify-center items-center relative overflow-hidden group block cursor-pointer">
                                        {isUploading ? (
                                            <div className="py-6 flex flex-col items-center justify-center">
                                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-400 mb-2"></div>
                                                <p className="text-sm font-bold text-gray-500">Đang tải ảnh lên...</p>
                                            </div>
                                        ) : formData.imageUrl ? (
                                            <>
                                                <img src={formData.imageUrl} alt="Banner Preview" className="w-full h-full object-cover rounded-lg" />
                                                <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <span className="text-white font-bold text-sm"><i className="fa-solid fa-camera mr-1"></i> Đổi ảnh khác</span>
                                                </div>
                                            </>
                                        ) : (
                                            <div className="text-gray-400 p-4">
                                                <i className="fa-regular fa-image text-5xl mb-2"></i>
                                                <p className="text-sm font-bold">Chưa có hình ảnh</p>
                                                <p className="text-xs mt-1">Click để tải ảnh từ máy tính</p>
                                            </div>
                                        )}
                                        <input 
                                            type="file" 
                                            accept="image/*"
                                            onChange={handleImageUpload}
                                            className="hidden" 
                                        />
                                    </label>
                                </div>
                            </div>

                            {/* Right Column: Settings */}
                            <div className="space-y-4">
                                <div>
                                    <label className="block font-black text-gray-500 text-sm mb-2 uppercase">Tên Banner / Tiêu đề</label>
                                    <input 
                                        type="text" 
                                        name="title"
                                        value={formData.title}
                                        onChange={handleChange}
                                        placeholder="VD: Khuyến mãi Hè 2026..." 
                                        className="w-full px-4 py-3 border border-gray-100 focus:border-red-400 rounded-xl outline-none font-bold transition-colors" 
                                        required 
                                    />
                                </div>
                                
                                <div>
                                    <label className="block font-black text-gray-500 text-sm mb-2 uppercase">Đường dẫn liên kết (Link)</label>
                                    <div className="relative">
                                        <i className="fa-solid fa-link absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                                        <input 
                                            type="text" 
                                            name="linkUrl"
                                            value={formData.linkUrl}
                                            onChange={handleChange}
                                            placeholder="https://..." 
                                            className="w-full pl-11 pr-4 py-3 border border-gray-100 focus:border-red-400 rounded-xl outline-none font-bold transition-colors" 
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block font-black text-gray-500 text-sm mb-2 uppercase">Vị trí hiển thị</label>
                                        <select 
                                            name="position"
                                            value={formData.position}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 border border-gray-100 focus:border-red-400 rounded-xl outline-none font-bold bg-white transition-colors cursor-pointer"
                                        >
                                            <option value="home_main">Trang chủ (Slider chính)</option>
                                            <option value="home_sub">Trang chủ (Bên cạnh slider)</option>
                                            <option value="category_top">Đầu trang Danh mục</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block font-black text-gray-500 text-sm mb-2 uppercase">Thứ tự</label>
                                        <input 
                                            type="number" 
                                            name="displayOrder"
                                            value={formData.displayOrder}
                                            onChange={handleChange}
                                            min="1"
                                            className="w-full px-4 py-3 border border-gray-100 focus:border-red-400 rounded-xl outline-none font-bold transition-colors" 
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block font-black text-gray-500 text-sm mb-2 uppercase">Trạng thái</label>
                                    <div className="flex gap-4">
                                        <label className="flex-1 cursor-pointer">
                                            <input type="radio" name="status" value="active" checked={formData.status === 'active'} onChange={handleChange} className="peer hidden" />
                                            <div className="text-center py-2.5 border border-gray-100 rounded-xl font-black peer-checked:border-tech-success peer-checked:bg-green-50 peer-checked:text-tech-success text-gray-400 transition-colors">
                                                <i className="fa-solid fa-eye mr-2"></i> Hiển thị
                                            </div>
                                        </label>
                                        <label className="flex-1 cursor-pointer">
                                            <input type="radio" name="status" value="inactive" checked={formData.status === 'inactive'} onChange={handleChange} className="peer hidden" />
                                            <div className="text-center py-2.5 border border-gray-100 rounded-xl font-black peer-checked:border-tech-danger peer-checked:bg-red-50 peer-checked:text-tech-danger text-gray-400 transition-colors">
                                                <i className="fa-solid fa-eye-slash mr-2"></i> Ẩn
                                            </div>
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </form>
                </div>
                
                <div className="p-6 border-t-2 border-gray-100 bg-gray-50 rounded-b-xl flex justify-end gap-4">
                    <button type="button" onClick={onClose} className="px-6 py-2.5 border border-gray-100 text-tech-dark rounded-xl font-black bg-white hover:bg-gray-100 transition-colors shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow active:scale-95 transition-transform duration-200 uppercase">
                        Hủy
                    </button>
                    <button type="submit" form="bannerForm" className="px-8 py-2.5 border border-gray-100 rounded-xl font-black bg-tech-warning text-white shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow hover:bg-yellow-500 transition-all active:scale-95 transition-transform duration-200 uppercase flex items-center gap-2">
                        <i className="fa-solid fa-save"></i> Lưu Banner
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BannerModal;
