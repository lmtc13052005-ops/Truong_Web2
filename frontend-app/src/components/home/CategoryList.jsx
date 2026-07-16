import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const CategoryList = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get('http://localhost:8900/api/catalog/categories')
            .then(response => {
                // Filter only root categories (parentId is null) and take top 4
                const rootCategories = (response.data || []).filter(c => c.parentId == null).slice(0, 4);
                setCategories(rootCategories);
                setLoading(false);
            })
            .catch(error => {
                console.error("Error fetching categories:", error);
                setLoading(false);
            });
    }, []);

    const styles = [
        { bg: 'bg-red-400 text-white', iconOpacity: 'opacity-20 text-white', arrowBg: 'bg-white text-red-400', border: 'border-red-400' },
        { bg: 'bg-tech-accent text-white', iconOpacity: 'opacity-20 text-white', arrowBg: 'bg-white text-tech-accent', border: 'border-tech-accent' },
        { bg: 'bg-tech-success text-white', iconOpacity: 'opacity-20 text-white', arrowBg: 'bg-white text-tech-success', border: 'border-tech-success' },
        { bg: 'bg-tech-warning text-tech-dark', iconOpacity: 'opacity-10 text-tech-dark', arrowBg: 'bg-tech-dark text-white', border: 'border-tech-dark' },
    ];

    if (loading) {
        return (
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <h2 className="text-3xl font-black mb-8 border-l-8 border-red-400 pl-4 uppercase">Danh mục nổi bật</h2>
                <div className="flex justify-center py-10"><i className="fa-solid fa-spinner fa-spin text-4xl text-red-400"></i></div>
            </section>
        );
    }

    return (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex justify-between items-end mb-8 border-l-8 border-red-400 pl-4">
                <h2 className="text-3xl font-black uppercase">Danh mục nổi bật</h2>
                <Link to="/store" className="text-red-400 font-bold hover:underline mb-1">Xem tất cả <i className="fa-solid fa-arrow-right ml-1"></i></Link>
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {categories.map((category, index) => {
                    const style = styles[index % styles.length];
                    return (
                        <Link 
                            key={category.id}
                            to={`/store?category=${encodeURIComponent(category.name)}`} 
                            className={`${style.bg} rounded-2xl p-6 shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow group relative overflow-hidden flex flex-col justify-between h-48 border-2 ${style.border}`}
                        >
                            <div className="relative z-10">
                                <h3 className="text-xl font-bold mb-1 group-hover:underline">{category.name}</h3>
                                <p className="text-sm font-medium opacity-80">Khám phá ngay</p>
                            </div>
                            <i className={`fa-solid ${category.icon || 'fa-box'} absolute -bottom-4 -right-4 text-7xl ${style.iconOpacity} group-hover:scale-110 transition-transform duration-300`}></i>
                            <div className={`absolute top-4 right-4 ${style.arrowBg} w-8 h-8 rounded-full flex items-center justify-center font-bold shadow-sm group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform border-none`}>
                                <i className="fa-solid fa-arrow-right -rotate-45"></i>
                            </div>
                        </Link>
                    );
                })}
            </div>
        </section>
    );
};

export default CategoryList;

