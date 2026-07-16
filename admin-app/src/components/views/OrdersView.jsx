import React, { useState, useEffect } from 'react';
import axios from '../../utils/axiosConfig';
import OrderDetailModal from '../modals/OrderDetailModal';

const OrdersView = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

    const API_URL = 'http://localhost:8900/api/shop/admin/orders';

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const response = await axios.get(API_URL);
            setOrders(response.data);
            setError(null);
        } catch (err) {
            if (err.response && err.response.status === 404) {
                setOrders([]);
                setError(null);
            } else {
                console.error('Error fetching orders:', err);
                setError('Không thể tải dữ liệu đơn hàng. Vui lòng kiểm tra kết nối.');
                setOrders([]);
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const handleStatusChange = async (orderId, newStatus) => {
        try {
            await axios.put(`${API_URL}/${orderId}`, { status: newStatus });
            // Cập nhật lại UI sau khi đổi trạng thái
            setOrders(orders.map(order => 
                order.id === orderId ? { ...order, status: newStatus } : order
            ));
        } catch (err) {
            console.error('Error updating order status:', err);
            alert('Có lỗi xảy ra khi cập nhật trạng thái đơn hàng.');
            fetchOrders(); // Refresh list to get real status
        }
    };

    const handleDelete = async (orderId) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa đơn hàng này? Hành động này không thể hoàn tác.')) {
            try {
                await axios.delete(`${API_URL}/${orderId}`);
                setOrders(orders.filter(order => order.id !== orderId));
            } catch (err) {
                console.error('Error deleting order:', err);
                alert('Có lỗi xảy ra khi xóa đơn hàng.');
            }
        }
    };

    const handleViewDetail = (order) => {
        setSelectedOrder(order);
        setIsDetailModalOpen(true);
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
    };

    const getStatusStyle = (status) => {
        switch (status) {
            case 'PAYMENT_EXPECTED':
            case 'Chờ xử lý':
                return 'bg-amber-100 text-amber-900';
            case 'Đang giao':
                return 'bg-blue-100 text-blue-900';
            case 'Hoàn thành':
                return 'bg-emerald-100 text-emerald-900';
            case 'Đã hủy':
                return 'bg-red-100 text-red-900';
            default:
                return 'bg-gray-100 text-gray-900';
        }
    };

    return (
        <div className="h-full flex flex-col animate-[fadeIn_0.3s_ease-in-out]">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-black text-tech-dark uppercase tracking-tight">Đơn Hàng</h1>
                <div className="flex gap-4">
                    <button className="bg-tech-dark text-white px-4 py-2 border border-gray-100 rounded-xl font-bold shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow active:scale-95 transition-transform duration-200">Tất cả</button>
                    <button className="bg-white text-tech-dark px-4 py-2 border border-gray-100 rounded-xl font-bold shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow hover:bg-amber-100 active:scale-95 transition-transform duration-200">Chờ xử lý</button>
                    <button className="bg-white text-tech-dark px-4 py-2 border border-gray-100 rounded-xl font-bold shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow hover:bg-emerald-100 active:scale-95 transition-transform duration-200">Hoàn thành</button>
                </div>
            </div>

            {error && (
                <div className="bg-red-100 border-2 border-tech-danger text-tech-danger p-4 rounded-xl mb-6 font-bold flex items-center gap-2 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow">
                    <i className="fa-solid fa-circle-exclamation"></i> {error}
                </div>
            )}

            <div className="bg-white border border-gray-100 rounded-xl shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow overflow-hidden flex-1 flex flex-col">
                <div className="overflow-x-auto flex-1 custom-scrollbar">
                    <table className="w-full text-left border-collapse whitespace-nowrap">
                        <thead>
                            <tr className="bg-tech-dark border-b-2 border-tech-dark text-white uppercase text-sm tracking-widest">
                                <th className="p-4 font-black w-24 text-center border-r-2 border-gray-700">Mã ĐH</th>
                                <th className="p-4 font-black border-r-2 border-gray-700">Thời gian</th>
                                <th className="p-4 font-black border-r-2 border-gray-700">Khách hàng</th>
                                <th className="p-4 font-black border-r-2 border-gray-700">Tổng tiền</th>
                                <th className="p-4 font-black border-r-2 border-gray-700">Trạng thái</th>
                                <th className="p-4 font-black text-center w-32">Thao Tác</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y-2 divide-gray-200">
                            {loading ? (
                                <tr>
                                    <td colSpan="6" className="p-12 text-center font-bold text-gray-500">
                                        <i className="fa-solid fa-circle-notch fa-spin text-4xl text-red-400 mb-4 block"></i>
                                        Đang tải dữ liệu...
                                    </td>
                                </tr>
                            ) : orders.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="p-12 text-center font-bold text-gray-500">
                                        Chưa có đơn hàng nào trong hệ thống.
                                    </td>
                                </tr>
                            ) : (
                                orders.map(order => (
                                    <tr key={order.id} className="hover:bg-blue-50/50 transition-colors">
                                        <td className="p-4 font-black text-center text-red-400 border-r-2 border-gray-200">
                                            #{order.id}
                                        </td>
                                        <td className="p-4 font-bold text-gray-600 border-r-2 border-gray-200">
                                            {order.orderedDate ? new Date(order.orderedDate).toLocaleDateString('vi-VN') : 'N/A'}
                                        </td>
                                        <td className="p-4 border-r-2 border-gray-200">
                                            <p className="font-bold text-tech-dark">{order.user?.userDetails?.firstName} {order.user?.userDetails?.lastName}</p>
                                            <p className="text-xs font-black text-gray-500">{order.user?.userDetails?.phoneNumber}</p>
                                        </td>
                                        <td className="p-4 font-black text-tech-dark border-r-2 border-gray-200">
                                            {formatCurrency(order.total || 0)}
                                        </td>
                                        <td className="p-4 border-r-2 border-gray-200">
                                            <select 
                                                className={`border border-gray-100 rounded-lg font-bold px-3 py-1.5 text-sm outline-none cursor-pointer ${getStatusStyle(order.status)}`}
                                                value={order.status || 'PAYMENT_EXPECTED'}
                                                onChange={(e) => handleStatusChange(order.id, e.target.value)}
                                            >
                                                <option value="PAYMENT_EXPECTED">Chờ xử lý</option>
                                                <option value="Đang giao">Đang giao</option>
                                                <option value="Hoàn thành">Hoàn thành</option>
                                                <option value="Đã hủy">Đã hủy</option>
                                            </select>
                                        </td>
                                        <td className="p-4 text-center">
                                            <div className="flex items-center justify-center gap-2">
                                                <button 
                                                    onClick={() => handleViewDetail(order)}
                                                    className="w-8 h-8 rounded-lg bg-red-400 text-white border border-gray-100 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow hover:bg-red-500 active:scale-95 transition-transform duration-200"
                                                    title="Chi tiết"
                                                >
                                                    <i className="fa-solid fa-eye"></i>
                                                </button>
                                                <button 
                                                    onClick={() => handleDelete(order.id)}
                                                    className="w-8 h-8 rounded-lg bg-tech-danger text-white border border-gray-100 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow hover:bg-red-600 active:scale-95 transition-transform duration-200"
                                                    title="Xóa"
                                                >
                                                    <i className="fa-solid fa-trash"></i>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <OrderDetailModal 
                isOpen={isDetailModalOpen} 
                onClose={() => setIsDetailModalOpen(false)} 
                order={selectedOrder} 
                formatCurrency={formatCurrency}
                getStatusStyle={getStatusStyle}
                onOrderUpdated={fetchOrders}
            />
        </div>
    );
};

export default OrdersView;
