import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import NewsCard from './NewsCard';

const NewsPage = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await axios.get('http://localhost:8900/api/catalog/news');
        // Only show published news
        const publishedNews = response.data.filter(n => n.status === 'published');
        setNews(publishedNews);
      } catch (error) {
        console.error("Error fetching news:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pt-12 pb-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        
        {/* Header Section */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-700 shadow-2xl mb-12 p-10 lg:p-16">
          <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
          
          <div className="relative z-10 text-center text-white max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 drop-shadow-md">
              Tin Tức <span className="text-blue-200 text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500">Đột Phá</span>
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-8 leading-relaxed">
              Cập nhật những xu hướng công nghệ mới nhất, đánh giá sản phẩm chuyên sâu và các mẹo hay dành cho tín đồ công nghệ.
            </p>
          </div>
        </div>

        {/* Featured & Latest Section */}
        {news.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <i className="fa-solid fa-fire text-orange-500 mr-2"></i>
                Tin nổi bật
              </h2>
              <div className="group relative rounded-2xl overflow-hidden shadow-xl cursor-pointer">
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500 z-10"></div>
                <img 
                  src={news[0].thumbnail || "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop"} 
                  alt={news[0].title}
                  className="w-full h-[400px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-0 left-0 p-8 z-20 w-full bg-gradient-to-t from-black via-black/80 to-transparent">
                  <span className="bg-red-500 text-white px-3 py-1 text-xs font-bold uppercase rounded-md mb-3 inline-block">
                    {news[0].category || 'Tin tức'}
                  </span>
                  <h3 className="text-3xl font-bold text-white mb-2 leading-tight">
                    <Link to={`/news/${news[0].id}`}>{news[0].title}</Link>
                  </h3>
                  <div className="flex items-center text-gray-300 text-sm">
                    <span><i className="fa-solid fa-user-pen mr-2"></i>{news[0].author || 'Admin'}</span>
                    <span className="mx-3">•</span>
                    <span><i className="fa-regular fa-calendar mr-2"></i>{new Date(news[0].publishedDate).toLocaleDateString('vi-VN')}</span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <i className="fa-solid fa-fire text-yellow-500 mr-2"></i>
                Mới cập nhật
              </h2>
              <div className="space-y-6">
                {news.slice(1, 4).map(item => (
                  <div key={item.id} className="group relative rounded-2xl overflow-hidden shadow-md cursor-pointer flex bg-white">
                    <div className="w-1/3 overflow-hidden">
                       <img 
                        src={item.thumbnail || "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1000&auto=format&fit=crop"} 
                        alt={item.title}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                    <div className="w-2/3 p-4 flex flex-col justify-center">
                        <span className="text-blue-600 text-xs font-bold uppercase mb-1">
                          {item.category || 'Tin tức'}
                        </span>
                        <h4 className="text-gray-900 font-bold leading-tight group-hover:text-blue-600 transition-colors line-clamp-2">
                           <Link to={`/news/${item.id}`}>{item.title}</Link>
                        </h4>
                        <div className="text-gray-500 text-xs mt-2">
                            {new Date(item.publishedDate).toLocaleDateString('vi-VN')}
                        </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Latest News Grid */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
            <span className="bg-red-500 w-2 h-8 rounded-full mr-3"></span>
            Bài Viết Mới
          </h2>
          
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
            </div>
          ) : news.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {news.map((item) => (
                <NewsCard key={item.id} news={item} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-gray-100">
              <i className="fa-regular fa-newspaper text-5xl text-gray-300 mb-4"></i>
              <p className="text-gray-500 text-lg">Chưa có bài viết nào trong danh mục này.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default NewsPage;
