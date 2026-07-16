import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ProfileSidebar = ({ activeTab, onTabChange }) => {
    const navigate = useNavigate();
    const [userName, setUserName] = useState('Khách hàng');
    const [userInitial, setUserInitial] = useState('U');

    useEffect(() => {
        const userInfoStr = localStorage.getItem('userInfo');
        if (userInfoStr) {
            try {
                const userInfo = JSON.parse(userInfoStr);
                const firstName = userInfo?.userDetails?.firstName || '';
                const lastName = userInfo?.userDetails?.lastName || '';
                const fullName = `${lastName} ${firstName}`.trim();
                const display = fullName || userInfo.userName || 'Khách hàng';
                setUserName(display);
                setUserInitial(firstName ? firstName.charAt(0).toUpperCase() : 'U');
            } catch (e) {}
        }
    }, []);

    const handleLogout = () => {
        // Handle logout logic here
        navigate('/auth');
    };

    return (
        <aside className="w-full md:w-1/4 lg:w-64 flex-shrink-0">
            {/* Mobile User Summary */}
            <div className="md:hidden flex items-center gap-4 mb-6 bg-white border border-gray-100 p-4 rounded-2xl shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow">
                <img src={`https://placehold.co/100/3b82f6/ffffff?text=${userInitial}`} className="w-14 h-14 rounded-xl border border-gray-100 object-cover shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow" alt="User" />
                <div>
                    <h3 className="font-black text-lg text-tech-dark leading-tight">{userName}</h3>
                    <p className="text-xs font-bold text-gray-500">Thành viên Bạc</p>
                </div>
            </div>

            <div className="bg-white border border-gray-100 rounded-3xl shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow p-4 sticky top-28">
                {/* Desktop User Summary */}
                <div className="hidden md:flex flex-col items-center text-center mb-6 pb-6 border-b-2 border-gray-100">
                    <div className="relative group cursor-pointer mb-3">
                        <img src={`https://placehold.co/150/3b82f6/ffffff?text=${userInitial}`} className="w-20 h-20 rounded-2xl border border-gray-100 object-cover shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow group-hover:scale-105 transition-transform" alt="User" />
                        <div className="absolute bottom-0 right-0 w-6 h-6 bg-tech-accent text-white rounded-lg border border-gray-100 flex items-center justify-center text-xs shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow"><i className="fa-solid fa-camera"></i></div>
                    </div>
                    <h3 className="font-black text-xl text-tech-dark leading-tight">{userName}</h3>
                    <span className="mt-2 bg-gray-100 text-gray-600 px-3 py-1 rounded-lg text-xs font-black border border-gray-100">Thành viên Bạc</span>
                </div>

                <nav className="space-y-2">
                    <button 
                        onClick={() => onTabChange('view-profile')} 
                        className={`w-full flex items-center px-4 py-3 rounded-xl font-bold border-2 border-transparent transition-all cursor-pointer ${activeTab === 'view-profile' ? 'bg-tech-dark text-white border-red-400 shadow-[4px_4px_0px_0px_#3b82f6] -translate-x-[2px] -translate-y-[2px]' : 'text-gray-600 hover:bg-gray-50'}`}
                    >
                        <i className={`fa-regular fa-user w-6 ${activeTab === 'view-profile' ? 'text-red-400' : 'text-gray-400'}`}></i> Hồ sơ của tôi
                    </button>
                    <button 
                        onClick={() => onTabChange('view-orders')} 
                        className={`w-full flex items-center px-4 py-3 rounded-xl font-bold border-2 border-transparent transition-all cursor-pointer ${activeTab === 'view-orders' ? 'bg-tech-dark text-white border-red-400 shadow-[4px_4px_0px_0px_#3b82f6] -translate-x-[2px] -translate-y-[2px]' : 'text-gray-600 hover:bg-gray-50'}`}
                    >
                        <i className={`fa-solid fa-bag-shopping w-6 ${activeTab === 'view-orders' ? 'text-red-400' : 'text-gray-400'}`}></i> Đơn mua
                    </button>
                    <button 
                        onClick={() => onTabChange('view-notifications')}
                        className={`w-full flex items-center justify-between px-4 py-3 rounded-xl font-bold border-2 border-transparent transition-all cursor-pointer ${activeTab === 'view-notifications' ? 'bg-tech-dark text-white border-red-400 shadow-[4px_4px_0px_0px_#3b82f6] -translate-x-[2px] -translate-y-[2px]' : 'text-gray-600 hover:bg-gray-50'}`}
                    >
                        <div className="flex items-center"><i className={`fa-regular fa-bell w-6 ${activeTab === 'view-notifications' ? 'text-red-400' : 'text-gray-400'}`}></i> Thông báo</div>
                        <span className="bg-tech-danger text-white text-xs px-2 py-0.5 rounded-md font-black border border-gray-100">2</span>
                    </button>
                    <button 
                        onClick={() => onTabChange('view-address')}
                        className={`w-full flex items-center px-4 py-3 rounded-xl font-bold border-2 border-transparent transition-all cursor-pointer ${activeTab === 'view-address' ? 'bg-tech-dark text-white border-red-400 shadow-[4px_4px_0px_0px_#3b82f6] -translate-x-[2px] -translate-y-[2px]' : 'text-gray-600 hover:bg-gray-50'}`}
                    >
                        <i className={`fa-solid fa-location-dot w-6 ${activeTab === 'view-address' ? 'text-red-400' : 'text-gray-400'}`}></i> Địa chỉ nhận hàng
                    </button>
                    <hr className="border-2 border-gray-100 my-2 rounded-full" />
                    <button onClick={handleLogout} className="w-full flex items-center px-4 py-3 rounded-xl font-black border-2 border-transparent transition-all text-tech-danger hover:bg-red-50 cursor-pointer">
                        <i className="fa-solid fa-arrow-right-from-bracket w-6"></i> Đăng xuất
                    </button>
                </nav>
            </div>
        </aside>
    );
};

export default ProfileSidebar;
