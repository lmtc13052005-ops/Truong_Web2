import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

const Header = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [searchQuery, setSearchQuery] = useState('');
    const [cartCount, setCartCount] = useState(0);
    const TEMP_CART_ID = '1';

    const fetchCartCount = () => {
        axios.get('http://localhost:8900/api/shop/cart', { headers: { 'Cart-Id': TEMP_CART_ID } })
            .then(response => {
                const items = response.data || [];
                const count = items.reduce((sum, item) => sum + item.quantity, 0);
                setCartCount(count);
            })
            .catch(error => {
                if(error.response && error.response.status === 404) {
                    setCartCount(0);
                }
            });
    };

    const [userName, setUserName] = useState('');
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        // Sync search bar with URL on load/change
        const searchParams = new URLSearchParams(location.search);
        const query = searchParams.get('search');
        if (query && location.pathname === '/store') {
            setSearchQuery(query);
        } else if (location.pathname !== '/store') {
            setSearchQuery('');
        }

        fetchCartCount();
        
        // Check login status
        const userInfoStr = localStorage.getItem('userInfo');
        if (userInfoStr) {
            try {
                const userInfo = JSON.parse(userInfoStr);
                const firstName = userInfo?.userDetails?.firstName || '';
                const lastName = userInfo?.userDetails?.lastName || '';
                const fullName = `${lastName} ${firstName}`.trim();
                setUserName(fullName || userInfo.userName);
                setIsLoggedIn(true);
            } catch (e) {
                console.error(e);
            }
        }

        const handleCartUpdate = () => {
            fetchCartCount();
        };

        window.addEventListener('cartUpdated', handleCartUpdate);
        return () => window.removeEventListener('cartUpdated', handleCartUpdate);
    }, []);
    return (
        <header className="bg-white border-b-2 border-tech-dark sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-red-400 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow flex items-center justify-center rounded-lg text-white">
                                <i className="fa-solid fa-fire text-xl"></i>
                            </div>
                            <span className="font-black text-2xl tracking-tight uppercase">Red<span className="text-red-400">Store</span></span>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex space-x-8">
                        <NavLink to="/" className={({ isActive }) => `font-bold transition-colors py-2 ${isActive ? 'text-tech-dark border-b-4 border-red-400' : 'text-gray-600 hover:text-tech-dark'}`}>Trang chủ</NavLink>
                        <NavLink to="/store" className={({ isActive }) => `font-bold transition-colors py-2 ${isActive ? 'text-tech-dark border-b-4 border-red-400' : 'text-gray-600 hover:text-tech-dark'}`}>Sản phẩm</NavLink>
                        <NavLink to="/news" className={({ isActive }) => `font-bold transition-colors py-2 ${isActive ? 'text-tech-dark border-b-4 border-red-400' : 'text-gray-600 hover:text-tech-dark'}`}>Tin tức</NavLink>
                        <a href="#" className="text-gray-600 font-semibold hover:text-tech-dark transition-colors py-2">Khuyến mãi</a>
                    </nav>

                    {/* Actions (Search, Cart, User) */}
                    <div className="hidden md:flex items-center space-x-5">
                        <div className="relative group">
                            <input 
                                type="text" 
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Tìm kiếm..." 
                                className="pl-10 pr-4 py-2 border border-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-tech-primary focus:border-transparent transition-all w-48 focus:w-64" 
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        e.preventDefault();
                                        if (searchQuery.trim()) {
                                            navigate(`/store?search=${encodeURIComponent(searchQuery.trim())}`);
                                        } else {
                                            navigate(`/store`);
                                        }
                                    }
                                }}
                            />
                            <i className="fa-solid fa-search absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500"></i>
                        </div>
                        
                        <Link to="/cart" className="relative p-2 text-tech-dark hover:text-red-400 transition-colors">
                            <i className="fa-solid fa-cart-shopping text-xl"></i>
                            {cartCount > 0 && (
                                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white bg-tech-danger rounded-full shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow border-none -translate-y-1/2 translate-x-1/2">
                                    {cartCount > 99 ? '99+' : cartCount}
                                </span>
                            )}
                        </Link>

                        {/* User Profile / Login */}
                        {isLoggedIn ? (
                            <Link to="/profile" className="flex items-center gap-3 bg-gray-50 border border-gray-100 px-3 py-1.5 rounded-xl shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow cursor-pointer hover:bg-white transition-colors">
                                <img src="https://placehold.co/100/3b82f6/ffffff?text=U" className="w-8 h-8 rounded-lg border border-gray-100 object-cover" alt="User" />
                                <span className="font-black text-sm hidden sm:block">{userName}</span>
                                <i className="fa-solid fa-chevron-down text-xs ml-1"></i>
                            </Link>
                        ) : (
                            <Link to="/auth" className="flex items-center gap-2 bg-red-400 text-white border border-gray-100 px-4 py-2 rounded-xl shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow cursor-pointer hover:bg-red-500 transition-colors font-black text-sm">
                                <i className="fa-regular fa-user"></i> Đăng nhập
                            </Link>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center">
                        <button className="text-tech-dark hover:text-red-400 focus:outline-none p-2">
                            <i className="fa-solid fa-bars text-2xl"></i>
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
