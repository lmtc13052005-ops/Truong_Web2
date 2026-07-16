import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import FilterSidebar from './FilterSidebar';
import ProductGrid from './ProductGrid';

const Store = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
    const [page, setPage] = useState(0);
    const [sort, setSort] = useState('id,desc');
    const [totalPages, setTotalPages] = useState(0);
    const [totalElements, setTotalElements] = useState(0);

    const location = useLocation();
    const navigate = useNavigate();
    const searchParams = new URLSearchParams(location.search);
    const initialSearch = searchParams.get('search') || '';

    const [filters, setFilters] = useState({
        name: initialSearch,
        categories: searchParams.getAll('category') || [],
        minPrice: null,
        maxPrice: null
    });

    // Listen for URL search changes (e.g. from Header search bar)
    useEffect(() => {
        const currentSearch = new URLSearchParams(location.search).get('search') || '';
        setFilters(prev => {
            if (prev.name !== currentSearch) {
                return { ...prev, name: currentSearch };
            }
            return prev;
        });
    }, [location.search]);

    useEffect(() => {
        setLoading(true);
        
        let queryParams = [];
        if (filters.name) queryParams.push(`name=${encodeURIComponent(filters.name)}`);
        if (filters.categories && filters.categories.length > 0) {
            filters.categories.forEach(c => queryParams.push(`category=${encodeURIComponent(c)}`));
        }
        if (filters.minPrice !== null) queryParams.push(`minPrice=${filters.minPrice}`);
        if (filters.maxPrice !== null) queryParams.push(`maxPrice=${filters.maxPrice}`);
        
        queryParams.push(`page=${page}`);
        queryParams.push(`size=9`);
        queryParams.push(`sort=${encodeURIComponent(sort)}`);

        const queryString = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
        const url = `http://localhost:8900/api/catalog/products/paged${queryString}`;

        axios.get(url)
            .then(response => {
                setProducts(response.data.content || []);
                setTotalPages(response.data.totalPages || 0);
                setTotalElements(response.data.totalElements || 0);
                setLoading(false);
            })
            .catch(error => {
                console.error("Error fetching products:", error);
                setLoading(false);
            });
    }, [filters, page, sort]);

    const handleFilterChange = (newFilters) => {
        setFilters(prev => ({ ...prev, ...newFilters }));
        setPage(0); // Reset page on filter change
    };

    const openMobileFilter = () => setIsMobileFilterOpen(true);
    const closeMobileFilter = () => setIsMobileFilterOpen(false);

    if (loading) {
        return <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center"><i className="fa-solid fa-spinner fa-spin text-5xl text-red-400"></i></div>;
    }

    return (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            
            {/* Breadcrumb & Page Title */}
            <div className="mb-8">
                <nav className="flex text-sm font-semibold text-gray-500 mb-4 items-center space-x-2">
                    <Link to="/" className="hover:text-red-400"><i className="fa-solid fa-house"></i></Link>
                    <span>/</span>
                    <span className="text-tech-dark font-bold">Cửa hàng</span>
                </nav>
                <div className="bg-tech-warning rounded-2xl shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow border border-gray-100 p-6 sm:p-10 relative overflow-hidden flex flex-col justify-center">
                    <div className="absolute right-0 top-0 w-64 h-64 bg-white opacity-20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
                    <h1 className="text-3xl sm:text-5xl font-black text-tech-dark uppercase relative z-10">
                        {filters.name ? `Tìm kiếm: "${filters.name}"` : 'Tất cả sản phẩm'}
                    </h1>
                    {filters.name ? (
                        <div className="mt-4 relative z-10">
                            <button 
                                onClick={() => navigate('/store')} 
                                className="bg-white border border-gray-100 text-tech-dark px-4 py-2 rounded-lg font-bold hover:bg-gray-100 transition-colors inline-flex items-center gap-2"
                            >
                                <i className="fa-solid fa-xmark"></i> Hủy tìm kiếm
                            </button>
                        </div>
                    ) : (
                        <p className="text-tech-dark font-bold mt-2 relative z-10 max-w-lg">Khám phá hàng ngàn thiết bị công nghệ chính hãng với mức giá và ưu đãi tốt nhất thị trường.</p>
                    )}
                </div>
            </div>

            {/* Main Content (Sidebar + Grid) */}
            <div className="flex flex-col lg:flex-row gap-8">
                <FilterSidebar 
                    isMobileFilterOpen={isMobileFilterOpen} 
                    onCloseMobileFilter={closeMobileFilter} 
                    onFilterChange={handleFilterChange}
                    currentFilters={filters}
                />
                
                <ProductGrid 
                    products={products} 
                    onOpenMobileFilter={openMobileFilter} 
                    page={page}
                    totalPages={totalPages}
                    totalElements={totalElements}
                    sort={sort}
                    onPageChange={setPage}
                    onSortChange={setSort}
                />
            </div>
        </main>
    );
};

export default Store;
