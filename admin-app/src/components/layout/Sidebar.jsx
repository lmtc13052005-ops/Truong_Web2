import React from 'react';

const Sidebar = ({ activeView, setActiveView, isMobileOpen, setIsMobileOpen, onLogout }) => {
    const role = localStorage.getItem('role') || '';
    const isSuperAdmin = role === 'ROLE_ADMIN' || role === 'ADMIN';
    const isSales = role === 'ROLE_SALES' || role === 'SALES';
    const isEditor = role === 'ROLE_EDITOR' || role === 'EDITOR';

    const canAccessSales = isSuperAdmin || isSales;
    const canAccessContent = isSuperAdmin || isEditor;
    const canAccessSystem = isSuperAdmin;
    
    // Nút điều hướng
    const NavButton = ({ target, icon, color, label, badge }) => {
        const isActive = activeView === target;
        
        return (
            <button 
                onClick={() => {
                    setActiveView(target);
                    if (setIsMobileOpen) setIsMobileOpen(false); // Đóng menu trên mobile
                }}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl font-bold transition-all ${
                    isActive 
                        ? 'bg-tech-dark text-white shadow-[4px_4px_0px_0px_#3b82f6] -translate-y-[2px] -translate-x-[2px]' 
                        : 'border-2 border-transparent hover:bg-gray-100 text-gray-600'
                }`}
            >
                <div className="flex items-center">
                    <i className={`${icon} w-6 ${isActive ? 'text-red-400' : color} transition-colors`}></i> {label}
                </div>
                {badge && (
                    <span className="bg-tech-danger text-white text-xs px-2 py-1 rounded border border-gray-100 font-black">
                        {badge}
                    </span>
                )}
            </button>
        );
    };

    return (
        <>
            {/* Overlay for mobile sidebar */}
            {isMobileOpen && (
                <div 
                    className="fixed inset-0 bg-tech-dark/60 backdrop-blur-sm z-30 md:hidden transition-opacity"
                    onClick={() => setIsMobileOpen(false)}
                ></div>
            )}

            <aside 
                className={`fixed inset-y-0 left-0 w-64 bg-white border-r-2 border-tech-dark flex-shrink-0 flex flex-col z-40 transition-transform duration-300 md:relative md:translate-x-0 no-hover ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}`}
            >
                {/* Logo */}
                <div className="h-16 flex items-center justify-center border-b-2 border-tech-dark bg-tech-warning mx-0 mt-0">
                    <a href="#" className="flex items-center gap-2 group">
                        <div className="w-10 h-10 bg-white shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow flex items-center justify-center rounded-lg text-tech-dark group-hover:scale-110 transition-transform">
                            <i className="fa-solid fa-fire text-xl"></i>
                        </div>
                        <span className="font-black text-2xl tracking-tight uppercase">
                            Tech<span className="text-white" style={{ WebkitTextStroke: '1px #0f172a' }}>Admin</span>
                        </span>
                    </a>
                </div>

                {/* Navigation Links */}
                <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2 custom-scrollbar">
                    
                    <NavButton target="dashboard" icon="fa-solid fa-chart-pie" color="text-gray-500" label="Tổng quan" />
                    
                    {canAccessSales && (
                        <>
                            <p className="px-4 text-xs font-black text-gray-400 uppercase tracking-widest mt-6 mb-3">Bán hàng</p>
                            <NavButton target="products" icon="fa-solid fa-box" color="text-tech-accent" label="Sản phẩm" />
                            <NavButton target="categories" icon="fa-solid fa-tags" color="text-red-400" label="Danh mục" />
                            <NavButton target="orders" icon="fa-solid fa-cart-shopping" color="text-tech-success" label="Đơn hàng" badge="12" badgeColor="bg-tech-danger" />
                            <NavButton target="customers" icon="fa-solid fa-users" color="text-tech-warning" label="Khách hàng" />
                        </>
                    )}

                    {canAccessContent && (
                        <>
                            <p className="px-4 text-xs font-black text-gray-400 uppercase tracking-widest mt-6 mb-3">Nội dung</p>
                            <NavButton target="posts" icon="fa-solid fa-newspaper" color="text-red-400" label="Bài viết" />
                            <NavButton target="post-categories" icon="fa-solid fa-tags" color="text-tech-accent" label="Danh mục Blog" />
                            <NavButton target="banners" icon="fa-solid fa-images" color="text-tech-warning" label="Banner & Slider" />
                        </>
                    )}

                    <p className="px-4 text-xs font-black text-gray-400 uppercase tracking-widest mt-6 mb-3">Hệ thống</p>
                    
                    {canAccessSystem && <NavButton target="staff" icon="fa-solid fa-user-shield" color="text-tech-danger" label="Quản trị viên" />}
                    <NavButton target="settings" icon="fa-solid fa-gear" color="text-gray-500" label="Cài đặt" />
                </nav>

                {/* User Profile */}
                <div className="p-4 border-t-2 border-tech-dark bg-gray-50 mx-0 mb-0">
                    <div className="flex items-center bg-white border border-gray-100 p-2 rounded-xl shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow cursor-pointer hover:bg-gray-100 transition-colors" onClick={onLogout}>
                        <div className="w-10 h-10 rounded-lg border border-gray-100 bg-red-400 text-white flex items-center justify-center font-black">
                            {(() => {
                                const u = localStorage.getItem('username') || 'Admin';
                                return u.substring(0, 2).toUpperCase();
                            })()}
                        </div>
                        <div className="ml-3 flex-1 overflow-hidden">
                            <p className="text-sm font-black text-tech-dark leading-tight truncate">
                                {(() => {
                                    const u = localStorage.getItem('username') || 'Quản trị viên';
                                    return u.includes('@') ? u.split('@')[0] : u;
                                })()}
                            </p>
                            <p className="text-xs font-bold text-tech-danger mt-0.5">Đăng xuất</p>
                        </div>
                        <i className="fa-solid fa-chevron-right text-gray-400 text-sm mr-2"></i>
                    </div>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
