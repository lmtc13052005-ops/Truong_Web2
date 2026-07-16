import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { getImageSrc } from '../../utils/imageUtils';

const ORDER_API_URL = 'http://localhost:8900/api/shop/order';

const ProfileOrders = ({ onShowTracking, onShowMessage }) => {
    const [orders, setOrders] = useState([]);
    const [statusFilter, setStatusFilter] = useState('all'); // all, pending, shipping, completed, cancelled
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);

    const formatDate = (dateValue) => {
        if (!dateValue) return 'N/A';
        if (Array.isArray(dateValue)) {
            return `${String(dateValue[2]).padStart(2, '0')}/${String(dateValue[1]).padStart(2, '0')}/${dateValue[0]}`;
        }
        const parts = dateValue.toString().split('-');
        if (parts.length === 3) {
            return `${parts[2]}/${parts[1]}/${parts[0]}`;
        }
        return dateValue;
    };

    const fetchOrders = () => {
        const userInfoStr = localStorage.getItem('userInfo');
        if (!userInfoStr) {
            setLoading(false);
            return;
        }
        const userInfo = JSON.parse(userInfoStr);
        const realUserId = userInfo.id;

        setLoading(true);
        axios.get(`${ORDER_API_URL}/user/${realUserId}`)
            .then(response => {
                const mappedOrders = response.data.map(order => ({
                    id: `#ORD-${order.id}`,
                    rawId: order.id,
                    date: formatDate(order.orderedDate),
                    status: (order.status === 'PAYMENT_EXPECTED' || order.status === 'Chờ xử lý') ? 'pending' : 
                            (order.status === 'SHIPPED' || order.status === 'Đang giao') ? 'shipping' : 
                            (order.status === 'CANCELLED' || order.status === 'Đã hủy') ? 'cancelled' : 'completed',
                    rawStatus: order.status,
                    total: order.total,
                    shippingName: order.shippingName,
                    shippingPhone: order.shippingPhone,
                    shippingAddress: order.shippingAddress,
                    shippingNote: order.shippingNote,
                    items: order.items.map(item => ({
                        name: item.product?.productName || 'Unknown Product',
                        price: item.product?.price || 0,
                        variant: 'Mặc định',
                        qty: item.quantity,
                        image: getImageSrc(item.product?.imageBase64, 'https://placehold.co/200x200/ffffff/333333?text=Product')
                    }))
                }));
                setOrders(mappedOrders);
            })
            .catch(error => {
                if(error.response && error.response.status !== 404) {
                    console.error('Error fetching orders:', error);
                }
                setOrders([]);
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const updateOrderStatus = async (orderId, newStatus) => {
        try {
            await axios.put(`${ORDER_API_URL}/${orderId}`, { status: newStatus });
            onShowMessage(`Cập nhật đơn hàng thành công!`, 'success');
            fetchOrders();
        } catch (error) {
            console.error('Error updating order:', error);
            onShowMessage('Có lỗi xảy ra khi cập nhật đơn hàng!', 'error');
        }
    };

    const filteredOrders = orders.filter(order => {
        const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
        const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              order.items.some(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesStatus && matchesSearch;
    });

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
    };

    return (
        <div id="view-orders" className="user-view active w-full">
            
            {/* Order Status Tabs */}
            <div className="bg-white border border-gray-100 rounded-2xl shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow mb-6 overflow-hidden sticky top-24 z-30">
                <div className="flex overflow-x-auto no-scrollbar">
                    {[
                        { id: 'all', label: 'Tất cả' },
                        { id: 'pending', label: 'Chờ xác nhận' },
                        { id: 'shipping', label: 'Đang giao' },
                        { id: 'completed', label: 'Hoàn thành' },
                        { id: 'cancelled', label: 'Đã hủy' }
                    ].map(tab => (
                        <button 
                            key={tab.id}
                            onClick={() => setStatusFilter(tab.id)}
                            className={`flex-1 py-4 px-4 font-black uppercase whitespace-nowrap min-w-[120px] transition-colors cursor-pointer border-b-4 ${statusFilter === tab.id ? 'text-red-400 border-red-400 bg-blue-50/50' : 'text-gray-500 border-transparent hover:text-tech-dark hover:bg-gray-50'}`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Search Orders */}
            <div className="flex border border-gray-100 rounded-xl overflow-hidden shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow mb-6 bg-white focus-within:ring-2 ring-tech-primary transition-all">
                <i className="fa-solid fa-magnifying-glass pl-4 py-3.5 text-gray-400"></i>
                <input 
                    type="text" 
                    placeholder="Tìm kiếm theo Mã đơn, Tên sản phẩm..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-3 py-3.5 font-bold outline-none text-sm text-tech-dark bg-transparent"
                />
            </div>

            {/* Order List */}
            <div className="space-y-6">
                {filteredOrders.length > 0 ? filteredOrders.map(order => (
                    <div 
                        key={order.id} 
                        className={`order-item bg-white border-2 rounded-3xl shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow overflow-hidden flex flex-col transition-all duration-300 ${order.status === 'cancelled' ? 'border-gray-300 opacity-75 grayscale hover:grayscale-0' : 'border-tech-dark'}`}
                    >
                        {/* Order Header */}
                        <div className={`p-4 sm:p-5 border-b-2 flex flex-wrap justify-between items-center gap-2 ${order.status === 'cancelled' ? 'border-gray-200 bg-gray-100' : 'border-gray-100 bg-gray-50'}`}>
                            <div className="flex items-center gap-3">
                                <span className={`font-black ${order.status === 'cancelled' ? 'text-gray-600' : 'text-tech-dark'}`}>{order.id}</span>
                                <span className="text-gray-300">|</span>
                                <span className="text-xs font-bold text-gray-500">{order.date}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                {order.status === 'pending' && (
                                    <span className="text-yellow-600 font-black text-sm uppercase flex items-center gap-1">
                                        <i className="fa-regular fa-clock"></i> Chờ xác nhận
                                    </span>
                                )}
                                {order.status === 'completed' && (
                                    <span className="text-tech-success font-black text-sm uppercase flex items-center gap-1">
                                        <i className="fa-solid fa-check-circle"></i> Giao hàng thành công
                                    </span>
                                )}
                                {order.status === 'shipping' && (
                                    <span className="text-red-400 font-black text-sm uppercase flex items-center gap-1">
                                        <i className="fa-solid fa-truck-fast animate-pulse"></i> Đang vận chuyển
                                    </span>
                                )}
                                {order.status === 'cancelled' && (
                                    <span className="text-tech-danger font-black text-sm uppercase flex items-center gap-1">
                                        <i className="fa-solid fa-ban"></i> Đã hủy
                                    </span>
                                )}
                            </div>
                        </div>
                        
                        {/* Order Body (Products) */}
                        <div className="p-4 sm:p-5 flex flex-col gap-4">
                            {order.items.map((item, idx) => (
                                <div key={idx} className="flex gap-4 items-start">
                                    <div className="w-20 h-20 bg-white border border-gray-100 rounded-xl p-1 flex-shrink-0 flex items-center justify-center">
                                        <img src={item.image} alt={item.name} className="max-w-full max-h-full object-contain" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start gap-2">
                                            <h3 className={`font-black leading-tight line-clamp-2 hover:text-red-400 cursor-pointer ${order.status === 'cancelled' ? 'text-gray-600' : 'text-tech-dark'}`}>
                                                {item.name}
                                            </h3>
                                            <p className={`font-black whitespace-nowrap ${order.status === 'cancelled' ? 'text-gray-500 line-through' : 'text-tech-dark'}`}>
                                                {formatCurrency(item.price)}
                                            </p>
                                        </div>
                                        <div className="flex justify-between items-center mt-2">
                                            <p className={`text-xs font-bold ${order.status === 'cancelled' ? 'text-gray-400' : 'text-gray-500'}`}>Phân loại: {item.variant}</p>
                                            <p className={`font-black text-sm ${order.status === 'cancelled' ? 'text-gray-400' : ''}`}>x{item.qty}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Order Footer */}
                        <div className={`p-4 sm:p-5 flex flex-col sm:flex-row justify-between items-center gap-4 border-t-2 ${order.status === 'cancelled' ? 'bg-gray-50 border-gray-200' : 'bg-blue-50/30 border-gray-100'}`}>
                            
                            <div className="flex-1 space-y-1 w-full text-sm">
                                {order.shippingName && (
                                    <>
                                        <p><span className="font-bold text-gray-500">Người nhận:</span> <span className="font-black text-tech-dark">{order.shippingName}</span></p>
                                        <p><span className="font-bold text-gray-500">SĐT:</span> <span className="font-black text-tech-dark">{order.shippingPhone}</span></p>
                                        <p><span className="font-bold text-gray-500">Địa chỉ:</span> <span className="font-black text-tech-dark truncate" title={order.shippingAddress}>{order.shippingAddress}</span></p>
                                    </>
                                )}
                            </div>

                            <div className="text-right w-full sm:w-auto flex flex-col items-end gap-1">
                                <div className="flex items-center gap-4">
                                    <span className="font-bold text-gray-600">{order.status === 'cancelled' ? 'Lý do hủy:' : 'Thành tiền:'}</span>
                                    <span className={`font-black ${order.status === 'cancelled' ? 'text-sm text-tech-danger' : 'text-2xl text-tech-danger'}`}>
                                        {order.status === 'cancelled' ? order.reason : formatCurrency(order.total)}
                                    </span>
                                </div>
                            </div>
                            <div className="flex gap-3 w-full sm:w-auto mt-2 sm:mt-0">
                                {order.status === 'completed' && (
                                    <>
                                        <button onClick={() => onShowMessage('Tính năng đánh giá đang phát triển!', 'info')} className="flex-1 sm:flex-none px-4 py-2 bg-white text-tech-dark border border-gray-100 rounded-xl font-bold hover:bg-gray-50 transition-colors shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow active:scale-95 transition-transform duration-200 cursor-pointer"><i className="fa-regular fa-star"></i> Đánh giá</button>
                                        <button className="flex-1 sm:flex-none px-4 py-2 bg-red-400 text-white border border-gray-100 rounded-xl font-black hover:bg-red-500 transition-colors shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow active:scale-95 transition-transform duration-200 cursor-pointer">Mua lại</button>
                                    </>
                                )}
                                {order.status === 'pending' && (
                                    <>
                                        <button onClick={() => updateOrderStatus(order.rawId, 'Đã hủy')} className="flex-1 sm:flex-none px-4 py-2 bg-white text-tech-danger border-2 border-tech-danger rounded-xl font-bold hover:bg-red-50 transition-colors shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow active:scale-95 transition-transform duration-200 cursor-pointer">Hủy đơn</button>
                                    </>
                                )}
                                {order.status === 'shipping' && (
                                    <>
                                        <button onClick={() => onShowTracking(order.id, order.status)} className="flex-1 sm:flex-none px-4 py-2 bg-tech-accent text-white border border-gray-100 rounded-xl font-black hover:bg-purple-600 transition-colors shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow active:scale-95 transition-transform duration-200 flex items-center justify-center gap-2 cursor-pointer"><i className="fa-solid fa-map-location-dot"></i> Hành trình</button>
                                        <button onClick={() => updateOrderStatus(order.rawId, 'Hoàn thành')} className="flex-1 sm:flex-none px-4 py-2 bg-tech-dark text-white border border-gray-100 rounded-xl font-black hover:bg-gray-800 transition-colors shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow active:scale-95 transition-transform duration-200 cursor-pointer">Đã nhận hàng</button>
                                    </>
                                )}
                                {order.status === 'cancelled' && (
                                    <button className="flex-1 sm:flex-none px-4 py-2 bg-red-400 text-white border border-gray-100 rounded-xl font-black hover:bg-red-500 transition-colors shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow active:scale-95 transition-transform duration-200 cursor-pointer">Mua lại</button>
                                )}
                            </div>
                        </div>
                    </div>
                )) : (
                    <div className="text-center py-12">
                        <p className="text-gray-500 font-bold">Không tìm thấy đơn hàng nào.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProfileOrders;
