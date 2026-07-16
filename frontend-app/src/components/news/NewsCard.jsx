import React from 'react';
import { Link } from 'react-router-dom';

const NewsCard = ({ news }) => {
  const defaultImage = "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=1000&auto=format&fit=crop";

  return (
    <div className="group relative bg-white/70 backdrop-blur-md rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-white/50 transform hover:-translate-y-2">
      <div className="aspect-w-16 aspect-h-9 overflow-hidden">
        <img
          src={news.thumbnail || defaultImage}
          alt={news.title}
          className="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      
      <div className="p-6 relative">
        <div className="flex items-center justify-between mb-3 text-sm text-gray-500">
          <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full font-medium text-xs">
            {news.category || 'Tin tức'}
          </span>
          <span>{new Date(news.publishedDate).toLocaleDateString('vi-VN')}</span>
        </div>
        
        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300">
          {news.title}
        </h3>
        
        <p className="text-gray-600 mb-4 line-clamp-3 text-sm leading-relaxed">
          {news.summary}
        </p>
        
        <div className="flex items-center text-blue-600 font-semibold text-sm group-hover:translate-x-2 transition-transform duration-300">
          Đọc tiếp
          <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
      
      {/* Invisible link overlay for entire card clickable area */}
      <Link to={`/news/${news.id}`} className="absolute inset-0 z-10">
        <span className="sr-only">Đọc bài viết {news.title}</span>
      </Link>
    </div>
  );
};

export default NewsCard;
