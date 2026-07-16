import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ProfileAddress = ({ onShowMessage }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const userInfoStr = localStorage.getItem('userInfo');
        const token = localStorage.getItem('token');
        if (userInfoStr && token) {
            const userInfo = JSON.parse(userInfoStr);
            axios.get(`http://localhost:8900/api/accounts/users/${userInfo.id}`, {
                headers: { Authorization: `Bearer ${token}` }
            })
                .then(response => {
                    setUser(response.data);
                    setLoading(false);
                })
                .catch(err => {
                    console.error("Error fetching profile:", err);
                    setLoading(false);
                });
        } else {
            setLoading(false);
        }
    }, []);

    if (loading) {
        return <div className="p-10 text-center"><i className="fa-solid fa-spinner fa-spin text-3xl text-red-400"></i></div>;
    }

    const ud = user?.userDetails || {};
    const fullName = `${ud.lastName || ''} ${ud.firstName || ''}`.trim() || user?.userName || 'Chưa cập nhật';
    const phone = ud.phoneNumber || 'Chưa cập nhật';
    
    // Combine address parts
    const addressParts = [ud.streetNumber, ud.street, ud.locality, ud.country].filter(Boolean);
    const fullAddress = addressParts.length > 0 ? addressParts.join(', ') : 'Chưa cập nhật địa chỉ';

    return (
        <div id="view-address" className="user-view active w-full">
            <div className="bg-white border border-gray-100 rounded-3xl shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow p-6 sm:p-10">
                <div className="flex justify-between items-center mb-2 flex-wrap gap-4">
                    <h2 className="text-2xl sm:text-3xl font-black uppercase text-tech-dark">Địa chỉ nhận hàng</h2>
                    <button onClick={() => onShowMessage('Tính năng thêm địa chỉ mới đang được phát triển!', 'info')} className="px-5 py-2.5 bg-red-400 text-white rounded-xl font-black text-sm uppercase tracking-wider border border-gray-100 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow hover:bg-red-500 transition-all active:translate-x-1 active:translate-y-1 active:shadow-none">
                        <i className="fa-solid fa-plus mr-2"></i> Thêm địa chỉ mới
                    </button>
                </div>
                <p className="font-bold text-gray-500 mb-8 pb-6 border-b-2 border-gray-100">Quản lý danh sách địa chỉ nhận hàng của bạn</p>

                <div className="space-y-4">
                    {/* Default Address Card */}
                    <div className="p-6 border-2 border-red-400 rounded-2xl bg-blue-50/20 shadow-[4px_4px_0px_0px_#3b82f6] relative">
                        <div className="absolute top-4 right-4 flex gap-3">
                            <button onClick={() => onShowMessage('Vui lòng qua tab "Hồ sơ của tôi" để sửa thông tin này.', 'info')} className="text-red-400 font-bold hover:underline text-sm">Cập nhật</button>
                        </div>
                        
                        <div className="flex items-center gap-3 mb-3">
                            <h3 className="font-black text-lg text-tech-dark">{fullName}</h3>
                            <span className="text-gray-300">|</span>
                            <span className="font-bold text-gray-600">{phone}</span>
                        </div>
                        
                        <div className="text-gray-600 font-medium mb-3">
                            <p>{ud.streetNumber} {ud.street}</p>
                            <p>{ud.locality}, {ud.country}</p>
                        </div>
                        
                        <div className="inline-block px-3 py-1 bg-red-400/10 text-red-400 border border-red-400/30 rounded-md text-xs font-black uppercase tracking-wider">
                            Mặc định
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfileAddress;
