import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const NewsDetail = () => {
  const { id } = useParams();
  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNewsDetail = async () => {
      setLoading(true);
      try {
        const response = await axios.get(`http://localhost:8900/api/catalog/news/${id}`);
        setNews(response.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching news detail:", err);
        setError("Không thể tải chi tiết tin tức. Vui lòng thử lại sau.");
        setLoading(false);
        
        // Mock data fallback
        if (id === '1') {
          setNews({
            id: 1,
            title: "Khám Phá Kỷ Nguyên Công Nghệ Mới Với AI",
            summary: "Trí tuệ nhân tạo đang dần thay đổi cách chúng ta tương tác với thế giới xung quanh. Hãy cùng khám phá những công nghệ tiên tiến nhất năm 2026.",
            content: `Trí tuệ nhân tạo (AI) không còn là khái niệm xa lạ. Trong năm 2026, chúng ta đã chứng kiến sự bùng nổ của hàng loạt mô hình AI tạo sinh mới, giúp tối ưu hóa công việc và cuộc sống.

Các chuyên gia dự đoán rằng AI sẽ tiếp tục thâm nhập sâu vào các thiết bị di động, laptop và thiết bị gia dụng thông minh (smarthome). Một ví dụ điển hình là các vi xử lý tích hợp NPU (Neural Processing Unit) chuyên biệt cho AI đang trở thành tiêu chuẩn trên các thiết bị mới.

### Tác động đến người dùng cuối
Người dùng giờ đây có thể tận hưởng các tính năng như dịch thuật theo thời gian thực (real-time translation), trợ lý ảo siêu thông minh và khả năng tạo nội dung tự động ngay trên thiết bị mà không cần kết nối internet liên tục.

Hơn thế nữa, AI còn giúp cải thiện thời lượng pin và hiệu năng thiết bị thông qua việc học hỏi thói quen sử dụng của người dùng. Tương lai của công nghệ đang thực sự nằm trong tay chúng ta.`,
            category: "Công nghệ",
            thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
            publishedDate: new Date().toISOString()
          });
        } else {
            setNews({
            id: parseInt(id),
            title: "Đánh Giá Chi Tiết Siêu Phẩm Smartphone Mới Ra Mắt",
            summary: "Sản phẩm vừa được ra mắt mang đến hiệu năng vượt trội cùng thiết kế sang trọng, hứa hẹn sẽ dẫn đầu xu hướng thị trường năm nay.",
            content: "Chi tiết bài viết đang được cập nhật...",
            category: "Đánh giá",
            thumbnail: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1000&auto=format&fit=crop",
            publishedDate: new Date(Date.now() - 86400000).toISOString()
          });
        }
      }
    };

    fetchNewsDetail();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-24 flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error && !news) {
    return (
      <div className="min-h-screen bg-gray-50 pt-24 pb-12 flex justify-center items-center">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-red-100 max-w-md w-full text-center">
            <i className="fa-solid fa-circle-exclamation text-4xl text-red-500 mb-4"></i>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Đã xảy ra lỗi</h2>
            <p className="text-gray-500 mb-6">{error}</p>
            <Link to="/news" className="bg-red-500 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-blue-700 transition-colors">
                Quay lại tin tức
            </Link>
        </div>
      </div>
    );
  }

  if (!news) return null;

  return (
    <div className="min-h-screen bg-gray-50 pt-10 pb-20 font-sans">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <div className="mb-6 flex items-center text-sm text-gray-500">
            <Link to="/" className="hover:text-blue-600 transition-colors">Trang chủ</Link>
            <span className="mx-2">/</span>
            <Link to="/news" className="hover:text-blue-600 transition-colors">Tin tức</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium truncate">{news.title}</span>
        </div>

        {/* Article Header */}
        <div className="bg-white rounded-3xl shadow-md overflow-hidden border border-gray-100 mb-10">
            <div className="p-8 md:p-10 text-center border-b border-gray-100">
                <span className="bg-blue-100 text-blue-600 px-4 py-1.5 rounded-full font-semibold text-sm inline-block mb-6">
                    {news.category || 'Tin tức'}
                </span>
                <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
                    {news.title}
                </h1>
                <div className="flex items-center justify-center text-gray-500 text-sm">
                    <div className="flex items-center">
                        <i className="fa-regular fa-calendar mr-2"></i>
                        {new Date(news.publishedDate).toLocaleDateString('vi-VN', { 
                            year: 'numeric', month: 'long', day: 'numeric' 
                        })}
                    </div>
                </div>
            </div>
            
            <div className="w-full h-[400px] md:h-[500px]">
                <img 
                    src={news.thumbnail || "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop"} 
                    alt={news.title} 
                    className="w-full h-full object-cover"
                />
            </div>
        </div>

        {/* Article Content */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 md:p-12 mb-10">
            <div className="prose prose-lg prose-blue max-w-none text-gray-700">
                <p className="text-xl text-gray-600 font-medium italic mb-8 pb-8 border-b border-gray-200">
                    {news.summary}
                </p>
                <div 
                  className="prose prose-lg max-w-none text-gray-700 leading-relaxed custom-html-content"
                  dangerouslySetInnerHTML={{ __html: news.content }}
                ></div>
            </div>
        </div>

        {/* Action Bottom */}
        <div className="flex justify-center">
            <Link to="/news" className="flex items-center bg-white border border-gray-200 text-gray-700 px-6 py-3 rounded-full font-semibold hover:bg-gray-50 hover:text-blue-600 transition-all shadow-sm">
                <i className="fa-solid fa-arrow-left mr-2"></i>
                Quay lại danh sách tin tức
            </Link>
        </div>

      </div>
    </div>
  );
};

export default NewsDetail;
