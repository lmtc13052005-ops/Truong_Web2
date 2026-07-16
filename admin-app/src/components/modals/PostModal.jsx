import React, { useState, useEffect, useRef } from 'react';
import JoditEditor from 'jodit-react';

const joditConfig = {
    readonly: false,
    height: 400,
    toolbarButtonSize: 'middle',
    buttons: [
        'bold', 'italic', 'underline', 'strikethrough', '|',
        'ul', 'ol', '|',
        'font', 'fontsize', 'brush', 'paragraph', '|',
        'image', 'link', '|',
        'align', 'undo', 'redo'
    ],
    showXPathInStatusbar: false
};

const PostModal = ({ isOpen, onClose, post, onSave }) => {
    const [isVisible, setIsVisible] = useState(false);
    const [isRendered, setIsRendered] = useState(false);
    const editor = useRef(null);
    
    const [formData, setFormData] = useState({
        title: '',
        category: 'Tin tức',
        status: 'draft',
        content: '',
        thumbnail: '',
        summary: '',
        author: ''
    });
    const [categories, setCategories] = useState([]);
    const [isUploading, setIsUploading] = useState(false);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                // In a real app we'd fetch categories, here we fetch for completeness
                const response = await fetch('http://localhost:8900/api/catalog/news/categories');
                if (response.ok) {
                    const data = await response.json();
                    setCategories(data);
                }
            } catch (err) {
                console.error('Error fetching categories:', err);
            }
        };
        fetchCategories();
    }, []);

    useEffect(() => {
        if (isOpen) {
            setIsRendered(true);
            requestAnimationFrame(() => {
                requestAnimationFrame(() => setIsVisible(true));
            });
            if (post) {
                setFormData({
                    title: post.title || '',
                    category: post.category || 'Tin tức',
                    status: post.status || 'draft',
                    content: post.content || '',
                    thumbnail: post.thumbnail || '',
                    summary: post.summary || '',
                    author: post.author || ''
                });
            } else {
                setFormData({
                    title: '',
                    category: 'Tin tức',
                    status: 'draft',
                    content: '',
                    thumbnail: '',
                    summary: '',
                    author: ''
                });
            }
        } else {
            setIsVisible(false);
            const timer = setTimeout(() => setIsRendered(false), 300);
            return () => clearTimeout(timer);
        }
    }, [isOpen, post]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleQuillChange = (content) => {
        setFormData(prev => ({ ...prev, content }));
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
                setFormData(prev => ({ ...prev, thumbnail: data.url }));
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
            <div className={`bg-white w-full max-w-4xl rounded-2xl border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow flex flex-col max-h-[95vh] transition-transform duration-300 ${isVisible ? 'scale-100' : 'scale-95'}`}>
                
                <div className="p-6 border-b-2 border-tech-dark flex justify-between items-center bg-gray-50 rounded-t-xl">
                    <h3 className="text-2xl font-black uppercase text-tech-dark tracking-tight">
                        {post ? 'Chỉnh Sửa Bài Viết' : 'Viết Bài Mới'}
                    </h3>
                    <button onClick={onClose} className="w-10 h-10 flex items-center justify-center bg-white hover:bg-gray-100 border border-gray-100 rounded-xl shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow transition-colors active:scale-95 transition-transform duration-200 text-lg">
                        <i className="fa-solid fa-xmark"></i>
                    </button>
                </div>
                
                <div className="p-6 overflow-y-auto custom-scrollbar flex-1 bg-white">
                    <form id="postForm" onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            
                            {/* Left Column: Main Editor */}
                            <div className="lg:col-span-2 space-y-6">
                                <div>
                                    <label className="block font-black text-gray-500 text-sm mb-2 uppercase">Tiêu đề bài viết *</label>
                                    <input 
                                        type="text" 
                                        name="title"
                                        value={formData.title}
                                        onChange={handleChange}
                                        placeholder="Nhập tiêu đề thật hấp dẫn..." 
                                        className="w-full px-4 py-3 text-lg border border-gray-100 focus:border-red-400 rounded-xl outline-none font-black text-tech-dark transition-colors shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow focus:shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow" 
                                        required 
                                    />
                                </div>
                                
                                <div>
                                    <label className="block font-black text-gray-500 text-sm mb-2 uppercase">Mô tả ngắn</label>
                                    <textarea 
                                        name="summary"
                                        value={formData.summary}
                                        onChange={handleChange}
                                        placeholder="Tóm tắt ngắn gọn nội dung bài viết..." 
                                        rows="3"
                                        className="w-full px-4 py-3 text-base border border-gray-100 focus:border-red-400 rounded-xl outline-none text-tech-dark transition-colors shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow focus:shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow custom-scrollbar" 
                                    />
                                </div>
                                
                                <div>
                                    <label className="block font-black text-gray-500 text-sm mb-2 uppercase">Nội dung</label>
                                    <div className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow">
                                        <JoditEditor
                                            ref={editor}
                                            value={formData.content}
                                            config={joditConfig}
                                            onBlur={handleQuillChange}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Right Column: Settings */}
                            <div className="space-y-6">
                                <div className="bg-gray-50 p-5 rounded-xl border border-gray-100">
                                    <h4 className="font-black uppercase tracking-wider text-sm mb-4 border-b-2 border-gray-200 pb-2">Cài Đặt Xuất Bản</h4>
                                    
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block font-bold text-gray-600 text-xs mb-1">Trạng thái</label>
                                            <select 
                                                name="status"
                                                value={formData.status}
                                                onChange={handleChange}
                                                className="w-full px-3 py-2 border border-gray-100 rounded-lg outline-none font-bold bg-white focus:border-red-400"
                                            >
                                                <option value="draft">Bản nháp</option>
                                                <option value="published">Xuất bản</option>
                                            </select>
                                        </div>

                                        <div>
                                            <label className="block font-bold text-gray-600 text-xs mb-1">Tác giả</label>
                                            <input 
                                                type="text"
                                                name="author"
                                                value={formData.author}
                                                onChange={handleChange}
                                                placeholder="VD: Admin"
                                                className="w-full px-3 py-2 border border-gray-100 rounded-lg outline-none font-bold bg-white focus:border-red-400"
                                            />
                                        </div>

                                        <div>
                                            <label className="block font-bold text-gray-600 text-xs mb-1">Danh mục</label>
                                            <select 
                                                name="category"
                                                value={formData.category}
                                                onChange={handleChange}
                                                className="w-full px-3 py-2 border border-gray-100 rounded-lg outline-none font-bold bg-white focus:border-red-400"
                                            >
                                                {categories.length > 0 ? categories.map(cat => (
                                                    <option key={cat.id} value={cat.name}>{cat.name}</option>
                                                )) : (
                                                    <>
                                                        <option value="Tin tức">Tin tức</option>
                                                        <option value="Đánh giá">Đánh giá</option>
                                                        <option value="Thủ thuật">Thủ thuật</option>
                                                    </>
                                                )}
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-gray-50 p-5 rounded-xl border border-gray-100">
                                    <h4 className="font-black uppercase tracking-wider text-sm mb-4 border-b-2 border-gray-200 pb-2">Ảnh Đại Diện (Thumbnail)</h4>
                                    
                                    <label className="border-2 border-dashed border-gray-400 rounded-xl p-4 text-center bg-white hover:bg-blue-50 hover:border-red-400 transition-colors cursor-pointer relative overflow-hidden group block">
                                        {isUploading ? (
                                            <div className="py-6 flex flex-col items-center justify-center">
                                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-400 mb-2"></div>
                                                <p className="text-sm font-bold text-gray-500">Đang tải ảnh lên...</p>
                                            </div>
                                        ) : formData.thumbnail ? (
                                            <>
                                                <img src={formData.thumbnail} alt="Thumbnail" className="w-full h-32 object-cover rounded-lg" />
                                                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <span className="text-white font-bold"><i className="fa-solid fa-camera mr-2"></i> Đổi ảnh</span>
                                                </div>
                                            </>
                                        ) : (
                                            <div className="py-6">
                                                <i className="fa-regular fa-image text-4xl text-gray-300 mb-2"></i>
                                                <p className="text-sm font-bold text-gray-500">Click để tải ảnh từ máy tính</p>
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

                        </div>
                    </form>
                </div>
                
                <div className="p-6 border-t-2 border-tech-dark bg-gray-50 rounded-b-xl flex justify-between items-center">
                    <div>
                        <span className="text-sm font-bold text-gray-500"><i className="fa-regular fa-clock"></i> Đã lưu lúc {new Date().toLocaleTimeString()}</span>
                    </div>
                    <div className="flex gap-4">
                        <button type="button" onClick={onClose} className="px-6 py-2.5 bg-white text-tech-dark border border-gray-100 rounded-xl font-black uppercase hover:bg-gray-100 transition-colors shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow active:scale-95 transition-transform duration-200">
                            Hủy
                        </button>
                        <button type="submit" form="postForm" className="px-8 py-2.5 bg-red-400 text-white border border-gray-100 rounded-xl font-black uppercase hover:bg-red-500 transition-all shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow active:scale-95 transition-transform duration-200 flex items-center gap-2">
                            <i className="fa-solid fa-paper-plane"></i> Ghi Nhận
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PostModal;
