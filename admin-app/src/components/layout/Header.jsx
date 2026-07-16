import React from 'react';

const Header = ({ title, onOpenMobileMenu }) => {
    // Helper to format title to Vietnamese
    const formatTitle = (t) => {
        const titles = {
            'dashboard': 'Tổng quan',
            'products': 'Sản phẩm',
            'categories': 'Danh mục',
            'orders': 'Đơn hàng',
            'customers': 'Khách hàng',
            'settings': 'Cài đặt'
        };
        return titles[t] || 'Tổng quan';
    };

    return (
        <header className="h-16 bg-white border-b-2 border-tech-dark flex items-center justify-between px-4 lg:px-6 z-10 flex-shrink-0 no-hover">
            <div className="flex items-center gap-4">
                <button 
                    onClick={onOpenMobileMenu} 
                    className="md:hidden w-10 h-10 bg-tech-warning border border-gray-100 rounded-xl flex items-center justify-center shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow"
                >
                    <i className="fa-solid fa-bars text-xl"></i>
                </button>
                <div className="hidden sm:block">
                    <h1 className="text-2xl font-black uppercase tracking-wide text-tech-dark">{formatTitle(title)}</h1>
                    <p className="text-xs font-bold text-gray-500">Chào mừng trở lại, chúc một ngày làm việc hiệu quả!</p>
                </div>
            </div>

            <div className="flex items-center space-x-4">
                <div className="hidden md:flex items-center border border-gray-100 rounded-xl px-4 py-2 bg-gray-50 focus-within:bg-white shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow transition-colors w-64 focus-within:w-80">
                    <i className="fa-solid fa-magnifying-glass text-gray-500"></i>
                    <input type="text" placeholder="Tìm kiếm nhanh..." className="bg-transparent border-none outline-none ml-3 w-full text-sm font-bold text-tech-dark placeholder-gray-400" />
                </div>
                
                <button className="w-12 h-12 rounded-xl border border-gray-100 flex items-center justify-center bg-white hover:bg-gray-100 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow transition-all relative group cursor-pointer">
                    <i className="fa-regular fa-bell text-xl font-bold group-hover:animate-shake"></i>
                    <span className="absolute -top-2 -right-2 w-5 h-5 bg-tech-danger text-white text-[10px] font-black border border-gray-100 rounded-full flex items-center justify-center">8</span>
                </button>
                <a href="http://localhost:5173/store" target="_blank" rel="noreferrer" className="hidden sm:flex w-12 h-12 rounded-xl border border-gray-100 items-center justify-center bg-red-400 text-white hover:bg-red-500 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow transition-all cursor-pointer" title="Mở trang cửa hàng">
                    <i className="fa-solid fa-store text-lg"></i>
                </a>
            </div>
        </header>
    );
};

export default Header;
