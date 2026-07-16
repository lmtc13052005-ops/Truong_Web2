import React, { useState, useEffect } from 'react';
import axios from 'axios';
import PostModal from '../modals/PostModal';

const PostsView = () => {
    const [posts, setPosts] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingPost, setEditingPost] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);

    const fetchPosts = async () => {
        setLoading(true);
        try {
            const response = await axios.get('http://localhost:8900/api/catalog/news');
            setPosts(response.data);
        } catch (error) {
            console.error("Error fetching posts:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    const handleAddClick = () => {
        setEditingPost(null);
        setIsModalOpen(true);
    };

    const handleEditClick = (post) => {
        setEditingPost(post);
        setIsModalOpen(true);
    };

    const handleDeleteClick = async (id) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa bài viết này không? Hành động này không thể hoàn tác.')) {
            try {
                await axios.delete(`http://localhost:8900/api/catalog/news/${id}`);
                setPosts(posts.filter(p => p.id !== id));
            } catch (error) {
                console.error("Error deleting post:", error);
                alert("Lỗi khi xóa bài viết.");
            }
        }
    };

    const handleSavePost = async (formData) => {
        try {
            if (editingPost) {
                const response = await axios.put(`http://localhost:8900/api/catalog/news/${editingPost.id}`, {
                    ...editingPost,
                    ...formData,
                    publishedDate: formData.date ? new Date(formData.date).toISOString() : new Date().toISOString()
                });
                setPosts(posts.map(p => p.id === editingPost.id ? response.data : p));
            } else {
                const response = await axios.post('http://localhost:8900/api/catalog/news', {
                    ...formData,
                    views: 0,
                    publishedDate: formData.date ? new Date(formData.date).toISOString() : new Date().toISOString(),
                    author: formData.author || 'Admin',
                    status: formData.status || 'published'
                });
                setPosts([response.data, ...posts]);
            }
            setIsModalOpen(false);
        } catch (error) {
            console.error("Error saving post:", error);
            alert("Lỗi khi lưu bài viết.");
        }
    };

    const filteredPosts = posts.filter(post => 
        post.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="animate-[fadeIn_0.3s_ease-in-out] h-full flex flex-col">
            
            {/* Header Actions */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                <div>
                    <h1 className="text-3xl font-black text-tech-dark uppercase tracking-tight">Bài Viết</h1>
                    <p className="text-gray-500 font-bold mt-1">Quản lý nội dung Blog và Tin tức</p>
                </div>
                
                <div className="flex flex-col sm:flex-row w-full md:w-auto gap-4">
                    <div className="relative input-focus rounded-xl flex-1 sm:w-64">
                        <i className="fa-solid fa-search absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                        <input 
                            type="text" 
                            placeholder="Tìm bài viết..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 bg-white border border-gray-100 text-tech-dark rounded-xl outline-none font-bold shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow transition-all" 
                        />
                    </div>
                    <button 
                        onClick={handleAddClick}
                        className="bg-red-400 text-white px-6 py-3 rounded-xl font-black uppercase flex items-center justify-center gap-2 border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow hover:bg-red-500 transition-all active:scale-95 transition-transform duration-200 shrink-0"
                    >
                        <i className="fa-solid fa-pen-nib"></i> Viết Bài
                    </button>
                </div>
            </div>

            {/* Posts Table */}
            <div className="bg-white border border-gray-100 rounded-2xl shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow flex-1 flex flex-col overflow-hidden">
                <div className="overflow-x-auto flex-1 custom-scrollbar">
                    <table className="w-full text-left border-collapse min-w-[800px]">
                        <thead className="sticky top-0 bg-white z-10 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow">
                            <tr className="bg-tech-dark text-white uppercase text-xs tracking-widest">
                                <th className="p-4 font-black w-24 text-center border-r-2 border-gray-700">Ảnh</th>
                                <th className="p-4 font-black border-r-2 border-gray-700">Tiêu đề bài viết</th>
                                <th className="p-4 font-black w-32 border-r-2 border-gray-700">Chuyên mục</th>
                                <th className="p-4 font-black w-32 text-center border-r-2 border-gray-700">Trạng thái</th>
                                <th className="p-4 font-black w-32 text-center border-r-2 border-gray-700">Tương tác</th>
                                <th className="p-4 font-black w-32 text-center">Thao tác</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="6" className="p-16 text-center text-gray-500 font-bold bg-gray-50">
                                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-400 mx-auto mb-4"></div>
                                        Đang tải dữ liệu...
                                    </td>
                                </tr>
                            ) : filteredPosts.length > 0 ? filteredPosts.map(post => (
                                <tr key={post.id} className="border-b-2 border-gray-100 hover:bg-blue-50/50 transition-colors">
                                    <td className="p-4 text-center border-r-2 border-gray-100">
                                        <div className="w-16 h-12 rounded-lg bg-gray-200 border border-gray-100 overflow-hidden mx-auto">
                                            {post.thumbnail ? (
                                                <img src={post.thumbnail} alt="thumb" className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-gray-400">
                                                    <i className="fa-regular fa-image"></i>
                                                </div>
                                            )}
                                        </div>
                                    </td>
                                    <td className="p-4 border-r-2 border-gray-100">
                                        <div className="font-black text-tech-dark text-base hover:text-red-400 cursor-pointer line-clamp-2">
                                            {post.title}
                                        </div>
                                        <div className="text-xs font-bold text-gray-500 mt-2 flex items-center gap-3">
                                            <span><i className="fa-solid fa-user-pen mr-1"></i> {post.author || 'Admin'}</span>
                                            <span><i className="fa-regular fa-calendar mr-1"></i> {post.publishedDate ? new Date(post.publishedDate).toLocaleDateString('vi-VN') : ''}</span>
                                        </div>
                                    </td>
                                    <td className="p-4 border-r-2 border-gray-100">
                                        <span className="inline-block px-3 py-1 bg-gray-100 border border-gray-100 text-gray-600 rounded-lg text-xs font-black">
                                            {post.category}
                                        </span>
                                    </td>
                                    <td className="p-4 text-center border-r-2 border-gray-100">
                                        {post.status === 'published' ? (
                                            <span className="inline-block px-3 py-1 bg-green-100 border-2 border-tech-success text-tech-success rounded-lg text-xs font-black">
                                                Xuất bản
                                            </span>
                                        ) : (
                                            <span className="inline-block px-3 py-1 bg-yellow-100 border-2 border-tech-warning text-tech-warning rounded-lg text-xs font-black">
                                                Bản nháp
                                            </span>
                                        )}
                                    </td>
                                    <td className="p-4 text-center border-r-2 border-gray-100 text-gray-600 font-bold text-sm">
                                        <i className="fa-solid fa-eye text-red-400 mr-1"></i> {(post.views || 0).toLocaleString()}
                                    </td>
                                    <td className="p-4 text-center">
                                        <div className="flex items-center justify-center gap-2">
                                            <button 
                                                onClick={() => handleEditClick(post)}
                                                className="w-9 h-9 bg-tech-warning text-white rounded-lg border border-gray-100 flex items-center justify-center hover:bg-yellow-500 transition-colors shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow active:scale-95 transition-transform duration-200"
                                                title="Sửa bài viết"
                                            >
                                                <i className="fa-solid fa-pen"></i>
                                            </button>
                                            <button 
                                                onClick={() => handleDeleteClick(post.id)}
                                                className="w-9 h-9 bg-tech-danger text-white rounded-lg border border-gray-100 flex items-center justify-center hover:bg-red-600 transition-colors shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow active:scale-95 transition-transform duration-200"
                                                title="Xóa bài viết"
                                            >
                                                <i className="fa-solid fa-trash"></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="6" className="p-16 text-center text-gray-500 font-bold bg-gray-50">
                                        <div className="text-5xl text-gray-300 mb-4"><i className="fa-regular fa-folder-open"></i></div>
                                        Không tìm thấy bài viết nào.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <PostModal 
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                post={editingPost}
                onSave={handleSavePost}
            />
        </div>
    );
};

export default PostsView;
