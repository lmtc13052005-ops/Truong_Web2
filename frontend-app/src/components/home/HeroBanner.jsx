import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const HeroBanner = () => {
    const [banners, setBanners] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const fetchBanners = async () => {
            try {
                const response = await axios.get('http://localhost:8900/api/catalog/banners');
                const mainBanners = response.data.filter(b => b.position === 'home_main');
                setBanners(mainBanners);
            } catch (error) {
                console.error("Error fetching banners:", error);
            }
        };
        fetchBanners();
    }, []);

    useEffect(() => {
        if (banners.length <= 1) return;
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % banners.length);
        }, 5000); // 5 seconds
        return () => clearInterval(interval);
    }, [banners.length]);

    if (banners.length === 0) {
        return (
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
                <div className="bg-red-400 rounded-3xl shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow overflow-hidden relative animate-pulse">
                    <div className="h-[400px] flex items-center justify-center">
                        <div className="text-white/50 flex flex-col items-center">
                            <i className="fa-solid fa-spinner fa-spin text-4xl mb-4"></i>
                            <span className="font-bold">Đang tải dữ liệu...</span>
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    const currentBanner = banners[currentIndex];

    const nextBanner = () => {
        setCurrentIndex((prev) => (prev + 1) % banners.length);
    };

    const prevBanner = () => {
        setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length);
    };

    return (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
            <div className="bg-red-400 rounded-3xl shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow overflow-hidden relative group">
                
                {/* Decorative background elements */}
                <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-white opacity-10 rounded-full blur-3xl pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-64 h-64 bg-tech-accent opacity-20 rounded-full blur-2xl pointer-events-none"></div>

                <div className="relative z-10 flex flex-col-reverse lg:flex-row items-center min-h-[400px]">
                    {/* Text Content */}
                    <div className="p-8 lg:p-16 lg:w-1/2 text-white">
                        <div className="inline-block px-3 py-1 bg-tech-warning text-tech-dark font-bold text-sm rounded-full mb-6 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow border-none">
                            🔥 Khuyến mãi nổi bật
                        </div>
                        <h1 className="text-3xl lg:text-5xl font-black leading-tight mb-6 uppercase drop-shadow-md line-clamp-3">
                            {currentBanner.title}
                        </h1>
                        <p className="text-lg text-blue-100 mb-8 font-medium max-w-md">
                            Khám phá thế hệ thiết bị thông minh mới nhất. Hiệu năng đỉnh cao, thiết kế dẫn đầu xu hướng.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            {currentBanner.linkUrl ? (
                                <a href={currentBanner.linkUrl} className="bg-white text-tech-dark px-8 py-3.5 rounded-xl font-bold text-lg shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow hover:bg-gray-100 active:translate-y-1 active:translate-x-1 active:shadow-none transition-all flex items-center">
                                    Khám phá ngay <i className="fa-solid fa-arrow-right ml-2"></i>
                                </a>
                            ) : (
                                <Link to="/products" className="bg-white text-tech-dark px-8 py-3.5 rounded-xl font-bold text-lg shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow hover:bg-gray-100 active:translate-y-1 active:translate-x-1 active:shadow-none transition-all flex items-center">
                                    Mua ngay <i className="fa-solid fa-arrow-right ml-2"></i>
                                </Link>
                            )}
                        </div>
                    </div>

                    {/* Image Banner */}
                    <div className="w-full lg:w-1/2 p-8 lg:p-0 flex justify-center lg:justify-end">
                        <img 
                            src={currentBanner.imageUrl} 
                            alt={currentBanner.title} 
                            className="w-full max-w-md lg:max-w-none lg:-mr-10 lg:-mb-10 object-cover drop-shadow-2xl hover:scale-105 transition-transform duration-500 max-h-[450px]" 
                        />
                    </div>
                </div>

                {/* Navigation Arrows */}
                {banners.length > 1 && (
                    <>
                        <button 
                            onClick={prevBanner}
                            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 text-white flex items-center justify-center backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100 z-20 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow"
                        >
                            <i className="fa-solid fa-chevron-left"></i>
                        </button>
                        <button 
                            onClick={nextBanner}
                            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 text-white flex items-center justify-center backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100 z-20 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow"
                        >
                            <i className="fa-solid fa-chevron-right"></i>
                        </button>
                    </>
                )}

                {/* Slider indicators */}
                {banners.length > 1 && (
                    <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
                        {banners.map((_, idx) => (
                            <button 
                                key={idx} 
                                onClick={() => setCurrentIndex(idx)}
                                className={`w-3 h-3 rounded-full transition-all ${idx === currentIndex ? 'bg-tech-warning w-8' : 'bg-white/50 hover:bg-white'}`}
                            ></button>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default HeroBanner;
