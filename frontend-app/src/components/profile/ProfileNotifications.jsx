import React from 'react';

const ProfileNotifications = () => {
    // Mock notifications for now since backend API is not provided for this
    const notifications = [
        {
            id: 1,
            title: "Khuyến mãi ngập tràn - Đón hè rực rỡ!",
            message: "Nhập mã MUAHE2026 giảm ngay 15% cho đơn hàng từ 1 triệu đồng. Mua sắm ngay nào!",
            date: "15/07/2026 08:30",
            read: false,
            type: "promo",
            icon: "fa-solid fa-gift text-red-400"
        },
        {
            id: 2,
            title: "Đơn hàng #ORD-12345 đã được giao",
            message: "Đơn hàng của bạn đã được giao thành công. Vui lòng đánh giá sản phẩm để nhận ngay 100 điểm thưởng.",
            date: "12/07/2026 14:20",
            read: false,
            type: "order",
            icon: "fa-solid fa-box-check text-tech-success"
        },
        {
            id: 3,
            title: "Tài khoản của bạn vừa thăng hạng!",
            message: "Chúc mừng bạn đã trở thành Thành viên Bạc. Bạn sẽ nhận được nhiều ưu đãi hơn trong lần mua sắm tiếp theo.",
            date: "10/07/2026 09:15",
            read: true,
            type: "system",
            icon: "fa-solid fa-medal text-yellow-500"
        }
    ];

    return (
        <div id="view-notifications" className="user-view active w-full">
            <div className="bg-white border border-gray-100 rounded-3xl shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow p-6 sm:p-10">
                <div className="flex justify-between items-center mb-2">
                    <h2 className="text-2xl sm:text-3xl font-black uppercase text-tech-dark">Thông báo</h2>
                    <button className="text-sm font-bold text-red-400 hover:underline">Đánh dấu đã đọc tất cả</button>
                </div>
                <p className="font-bold text-gray-500 mb-8 pb-6 border-b-2 border-gray-100">Cập nhật những thông tin mới nhất từ chúng tôi</p>

                <div className="space-y-4">
                    {notifications.map(notif => (
                        <div key={notif.id} className={`p-5 border-2 rounded-2xl flex gap-4 transition-all hover:translate-x-1 ${notif.read ? 'border-gray-200 bg-gray-50 opacity-80' : 'border-red-400 bg-blue-50/30 shadow-[4px_4px_0px_0px_#3b82f6]'}`}>
                            <div className="w-12 h-12 rounded-xl bg-white border border-gray-100 flex items-center justify-center flex-shrink-0">
                                <i className={`text-xl ${notif.icon}`}></i>
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start gap-2 mb-1">
                                    <h3 className={`font-black text-lg ${notif.read ? 'text-gray-700' : 'text-tech-dark'}`}>{notif.title}</h3>
                                    <span className="text-xs font-bold text-gray-500 whitespace-nowrap">{notif.date}</span>
                                </div>
                                <p className="text-gray-600 text-sm font-medium leading-relaxed">{notif.message}</p>
                            </div>
                            {!notif.read && (
                                <div className="w-3 h-3 bg-tech-danger rounded-full self-center flex-shrink-0"></div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProfileNotifications;
