import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const NewsSection = () => {
    const [newsList, setNewsList] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchNews = async () => {
            try {
                const response = await axios.get('http://localhost:8900/api/catalog/news');
                // Get the top 3 latest published news
                const publishedNews = response.data.filter(n => n.status === 'published');
                setNewsList(publishedNews.slice(0, 3));
            } catch (error) {
                console.error("Error fetching news:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchNews();
    }, []);

    const getCategoryColor = (category) => {
        switch (category) {
            case 'Tin tức': return 'bg-tech-accent text-white';
            case 'Đánh giá': return 'bg-tech-success text-white';
            case 'Thủ thuật': return 'bg-tech-warning text-tech-dark';
            default: return 'bg-red-400 text-white';
        }
    };

    return (
        <section className="bg-tech-dark text-white py-16 mt-8 border-y-4 border-red-400">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-end mb-10">
                    <div>
                        <h2 className="text-3xl font-black uppercase text-white mb-2">Góc Công Nghệ</h2>
                        <p className="text-gray-400 font-medium">Cập nhật tin tức, thủ thuật và đánh giá mới nhất.</p>
                    </div>
                    <Link to="/news" className="text-red-400 font-bold hover:text-white transition-colors hidden sm:block">Đọc tất cả bài viết <i className="fa-solid fa-arrow-right ml-1"></i></Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {loading ? (
                        <div className="col-span-3 text-center py-8">Đang tải tin tức...</div>
                    ) : newsList.length > 0 ? (
                        newsList.map((item) => (
                            <article key={item.id} className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow overflow-hidden flex flex-col group border-none">
                                <div className="h-48 overflow-hidden relative">
                                    <img src={item.thumbnail || "https://placehold.co/600x400/3b82f6/ffffff?text=News"} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                    <div className={`absolute top-4 left-4 text-xs font-bold px-3 py-1.5 rounded-md border border-gray-100 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow uppercase ${getCategoryColor(item.category)}`}>
                                        {item.category || 'Tin tức'}
                                    </div>
                                </div>
                                <div className="p-6 flex-1 flex flex-col">
                                    <div className="flex items-center text-xs text-gray-500 font-semibold mb-3">
                                        <span><i className="fa-regular fa-calendar mr-1"></i> {new Date(item.publishedDate).toLocaleDateString('vi-VN')}</span>
                                        <span className="mx-2">•</span>
                                        <span>Bởi {item.author || 'Admin'}</span>
                                    </div>
                                    <h3 className="text-xl font-bold text-tech-dark mb-3 leading-snug group-hover:text-red-400 transition-colors">
                                        <Link to={`/news/${item.id}`}>{item.title}</Link>
                                    </h3>
                                    <p className="text-gray-600 text-sm mb-6 flex-1 line-clamp-3">
                                        {item.summary || "Chi tiết bài viết đang được cập nhật..."}
                                    </p>
                                    <Link to={`/news/${item.id}`} className="text-tech-dark font-black uppercase text-sm border-b-2 border-tech-dark inline-block self-start hover:text-red-400 hover:border-red-400 transition-colors">
                                        Đọc tiếp <i className="fa-solid fa-arrow-right ml-1"></i>
                                    </Link>
                                </div>
                            </article>
                        ))
                    ) : (
                        <div className="col-span-3 text-center py-8 text-gray-400">Không có bài viết nào.</div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default NewsSection;
