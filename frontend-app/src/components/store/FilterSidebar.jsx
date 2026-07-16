import React, { useState, useEffect } from 'react';
import axios from 'axios';

const FilterSidebar = ({ isMobileFilterOpen, onCloseMobileFilter, onFilterChange, currentFilters }) => {
    const [categories, setCategories] = useState([]);
    const [openMenus, setOpenMenus] = useState({});
    const [localCategories, setLocalCategories] = useState(currentFilters?.categories || []);
    const [localMinPrice, setLocalMinPrice] = useState(currentFilters?.minPrice || '');
    const [localMaxPrice, setLocalMaxPrice] = useState(currentFilters?.maxPrice || '');

    useEffect(() => {
        axios.get('http://localhost:8900/api/catalog/categories/tree')
            .then(response => {
                setCategories(response.data || []);
                const initialMenus = {};
                (response.data || []).forEach(cat => {
                    initialMenus[cat.id] = false;
                });
                // open the first one by default if any
                if(response.data && response.data.length > 0) {
                    initialMenus[response.data[0].id] = true;
                }
                setOpenMenus(initialMenus);
            })
            .catch(error => console.error("Error fetching categories:", error));
    }, []);

    const toggleMenu = (id) => {
        setOpenMenus(prev => ({
            ...prev,
            [id]: !prev[id]
        }));
    };

    const applyFilters = (newCats, newMin, newMax) => {
        if (onFilterChange) {
            onFilterChange({
                categories: newCats,
                minPrice: newMin ? parseFloat(newMin) : null,
                maxPrice: newMax ? parseFloat(newMax) : null
            });
        }
    };

    const handleCategoryChange = (categoryName, checked) => {
        setLocalCategories(prev => {
            // Remove any parent categories from the selection if a child is being interacted with
            // because checkboxes represent only subcategories.
            const parentNames = categories.map(c => c.name);
            const pureSubcats = prev.filter(c => !parentNames.includes(c));
            
            const newCats = checked ? [...pureSubcats, categoryName] : pureSubcats.filter(c => c !== categoryName);
            applyFilters(newCats, localMinPrice, localMaxPrice);
            return newCats;
        });
    };

    const handlePriceRadioChange = (min, max) => {
        setLocalMinPrice(min);
        setLocalMaxPrice(max);
        applyFilters(localCategories, min, max);
    };

    const handleApply = () => {
        if (onFilterChange) {
            onFilterChange({
                categories: localCategories,
                minPrice: localMinPrice ? parseFloat(localMinPrice) : null,
                maxPrice: localMaxPrice ? parseFloat(localMaxPrice) : null
            });
        }
        if (isMobileFilterOpen) {
            onCloseMobileFilter();
        }
    };

    const CategoryTree = ({ isMobile }) => {
        const prefix = isMobile ? 'mob-' : '';
        return (
            <div className="space-y-3">
                {categories.map((category, index) => {
                    const colors = ['hover:bg-red-400', 'hover:bg-tech-accent', 'hover:bg-tech-warning', 'hover:bg-tech-success'];
                    const hoverColor = colors[index % colors.length];
                    
                    return (
                        <div key={category.id}>
                            <button onClick={() => toggleMenu(category.id)} className={`flex justify-between items-center w-full bg-gray-50 border border-gray-100 p-3 rounded-xl font-bold text-tech-dark ${hoverColor} hover:text-white transition-colors shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow group mt-2`}>
                                <span className="flex items-center gap-2">
                                    {category.icon ? <i className={`fa-solid ${category.icon} w-5`}></i> : <i className="fa-solid fa-folder w-5"></i>} 
                                    {category.name}
                                </span>
                                {category.subCategories && category.subCategories.length > 0 && (
                                    <i className={`fa-solid ${openMenus[category.id] ? 'fa-chevron-up' : 'fa-chevron-down'} text-sm`}></i>
                                )}
                            </button>
                            {openMenus[category.id] && category.subCategories && category.subCategories.length > 0 && (
                                <div className="mt-2 ml-4 pl-4 border-l-2 border-dashed border-gray-300 space-y-2 overflow-hidden transition-all">
                                    {category.subCategories.map(sub => (
                                        <label key={sub.id} className="flex items-center gap-3 cursor-pointer group py-1">
                                            <input 
                                                type="checkbox" 
                                                className="custom-checkbox" 
                                                checked={localCategories.includes(sub.name)}
                                                onChange={(e) => handleCategoryChange(sub.name, e.target.checked)}
                                            />
                                            <span className="font-semibold text-gray-600 group-hover:text-red-400 transition-colors">{sub.name}</span>
                                        </label>
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        );
    };

    const PriceFilter = ({ isMobile }) => {
        const namePrefix = isMobile ? 'mob_' : '';
        return (
            <>
                <div className="grid grid-cols-2 gap-3 mb-5">
                    <label className="cursor-pointer">
                        <input type="radio" name={`${namePrefix}price_range`} className="hidden filter-block-input" onChange={() => handlePriceRadioChange('', '')} />
                        <div className="px-2 py-2.5 bg-white border border-gray-100 text-gray-600 text-xs text-center font-bold rounded-lg hover:border-tech-dark transition-all shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow flex items-center justify-center h-full">
                            Tất cả giá
                        </div>
                    </label>
                    <label className="cursor-pointer">
                        <input type="radio" name={`${namePrefix}price_range`} className="hidden filter-block-input" onChange={() => handlePriceRadioChange('', '5000000')} />
                        <div className="px-2 py-2.5 bg-white border border-gray-100 text-gray-600 text-xs text-center font-bold rounded-lg hover:border-tech-dark transition-all shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow flex items-center justify-center h-full">
                            Dưới 5 triệu
                        </div>
                    </label>
                    <label className="cursor-pointer">
                        <input type="radio" name={`${namePrefix}price_range`} className="hidden filter-block-input" onChange={() => handlePriceRadioChange('5000000', '15000000')} />
                        <div className="px-2 py-2.5 bg-white border border-gray-100 text-gray-600 text-xs text-center font-bold rounded-lg hover:border-tech-dark transition-all shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow flex items-center justify-center h-full">
                            5 - 15 triệu
                        </div>
                    </label>
                    <label className="cursor-pointer">
                        <input type="radio" name={`${namePrefix}price_range`} className="hidden filter-block-input" onChange={() => handlePriceRadioChange('15000000', '')} />
                        <div className="px-2 py-2.5 bg-white border border-gray-100 text-gray-600 text-xs text-center font-bold rounded-lg hover:border-tech-dark transition-all shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow flex items-center justify-center h-full">
                            Trên 15 triệu
                        </div>
                    </label>
                </div>

                <div className="flex items-center gap-2 mb-4">
                    <input type="number" placeholder="Tối thiểu" value={localMinPrice} onChange={(e) => setLocalMinPrice(e.target.value)} className="w-full px-3 py-2 border border-gray-100 rounded-lg outline-none focus:bg-gray-50 font-semibold text-xs shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow" />
                    <span className="font-bold">-</span>
                    <input type="number" placeholder="Tối đa" value={localMaxPrice} onChange={(e) => setLocalMaxPrice(e.target.value)} className="w-full px-3 py-2 border border-gray-100 rounded-lg outline-none focus:bg-gray-50 font-semibold text-xs shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow" />
                </div>
            </>
        );
    };

    return (
        <>
            {/* Desktop Sidebar */}
            <aside className="hidden lg:block w-72 flex-shrink-0">
                <div className="sticky top-28 space-y-6">
                    {/* Category Box */}
                    <div className="bg-white border border-gray-100 rounded-2xl shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow p-5">
                        <div className="flex items-center gap-2 mb-4 pb-3 border-b-2 border-tech-dark">
                            <i className="fa-solid fa-list-ul text-xl text-red-400"></i>
                            <h2 className="text-lg font-black uppercase text-tech-dark">Danh mục</h2>
                        </div>
                        <button onClick={() => { setLocalCategories([]); applyFilters([], localMinPrice, localMaxPrice); }} className="w-full text-left font-bold text-red-400 hover:underline mb-2 flex items-center gap-2">
                            <i className="fa-solid fa-layer-group"></i> Tất cả danh mục
                        </button>
                        <CategoryTree isMobile={false} />
                    </div>

                    {/* Price Filter Box */}
                    <div className="bg-white border border-gray-100 rounded-2xl shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow p-5">
                        <div className="flex items-center gap-2 mb-4 pb-3 border-b-2 border-tech-dark">
                            <i className="fa-solid fa-money-bill-wave text-xl text-tech-success"></i>
                            <h2 className="text-lg font-black uppercase text-tech-dark">Mức giá</h2>
                        </div>
                        <PriceFilter isMobile={false} />
                        <button onClick={handleApply} className="w-full bg-tech-dark text-white py-2 rounded-xl font-bold shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow hover:bg-red-400 active:scale-95 transition-transform duration-200 transition-all border-none flex justify-center items-center gap-2 mt-2">
                            <i className="fa-solid fa-filter"></i> Áp dụng
                        </button>
                    </div>
                </div>
            </aside>

            {/* Mobile Filter Overlay */}
            {isMobileFilterOpen && (
                <div className="fixed inset-0 modal-overlay z-50 lg:hidden" onClick={onCloseMobileFilter}></div>
            )}
            <aside 
                className={`fixed top-0 right-0 h-full w-[85%] max-w-sm bg-white border-l-2 border-tech-dark z-50 transform transition-transform duration-300 ease-in-out overflow-y-auto lg:hidden ${isMobileFilterOpen ? 'translate-x-0' : 'translate-x-full'}`}
            >
                <div className="p-5 flex flex-col h-full">
                    <div className="flex justify-between items-center mb-6 pb-4 border-b-2 border-tech-dark">
                        <div className="flex items-center gap-2">
                            <i className="fa-solid fa-filter text-xl text-red-400"></i>
                            <h2 className="text-xl font-black uppercase text-tech-dark">Bộ lọc</h2>
                        </div>
                        <button onClick={onCloseMobileFilter} className="w-8 h-8 flex items-center justify-center border border-gray-100 rounded-lg bg-gray-100 font-bold hover:bg-gray-200 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow">
                            <i className="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                    
                    <div className="flex-1 overflow-y-auto space-y-6">
                        <div>
                            <h3 className="font-black uppercase text-tech-dark mb-3">Danh mục</h3>
                            <button onClick={() => { setLocalCategories([]); applyFilters([], localMinPrice, localMaxPrice); }} className="w-full text-left font-bold text-red-400 hover:underline mb-2 flex items-center gap-2">
                                <i className="fa-solid fa-layer-group"></i> Tất cả danh mục
                            </button>
                            <CategoryTree isMobile={true} />
                        </div>
                        <div>
                            <h3 className="font-black uppercase text-tech-dark mb-3">Mức giá</h3>
                            <PriceFilter isMobile={true} />
                        </div>
                    </div>
                    
                    <button onClick={handleApply} className="w-full bg-red-400 text-white py-3 rounded-xl font-black uppercase text-lg shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow hover:bg-red-500 active:scale-95 transition-transform duration-200 border-none mt-4">
                        Xem kết quả
                    </button>
                </div>
            </aside>
        </>
    );
};

export default FilterSidebar;
