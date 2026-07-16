import React, { useState, useEffect } from 'react';
import axios from '../../utils/axiosConfig';

const OrderDetailModal = ({ isOpen, onClose, order: initialOrder, formatCurrency, getStatusStyle, onOrderUpdated }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [order, setOrder] = useState(null);
    const [products, setProducts] = useState([]);
    const [selectedProductId, setSelectedProductId] = useState('');
    const [addQuantity, setAddQuantity] = useState(1);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (isOpen && initialOrder) {
            setOrder(JSON.parse(JSON.stringify(initialOrder))); // deep copy
            setIsEditing(false);
            if (products.length === 0) {
                axios.get('http://localhost:8900/api/catalog/products')
                    .then(res => setProducts(res.data))
                    .catch(err => console.error("Error fetching products:", err));
            }
        }
    }, [isOpen, initialOrder]);

    if (!isOpen || !order) return null;

    const totalItems = order.items?.reduce((acc, item) => acc + item.quantity, 0) || 0;

    const recalculateTotal = (currentItems) => {
        const total = currentItems.reduce((acc, item) => {
            const price = item.product?.price || 0;
            return acc + (price * item.quantity);
        }, 0);
        return total;
    };

    const handleQuantityChange = (idx, newQuantity) => {
        if (newQuantity < 1) return;
        const newItems = [...order.items];
        newItems[idx].quantity = newQuantity;
        newItems[idx].subTotal = newQuantity * (newItems[idx].product?.price || 0);
        setOrder({ ...order, items: newItems, total: recalculateTotal(newItems) });
    };

    const handleRemoveItem = (idx) => {
        const newItems = order.items.filter((_, i) => i !== idx);
        setOrder({ ...order, items: newItems, total: recalculateTotal(newItems) });
    };

    const handleAddProduct = () => {
        if (!selectedProductId) {
            alert('Vui lòng chọn một sản phẩm.');
            return;
        }
        const product = products.find(p => p.id === parseInt(selectedProductId));
        if (!product) return;

        const newItems = [...(order.items || [])];
        const existingIdx = newItems.findIndex(i => i.product?.id === product.id || i.product?.productName === product.productName);

        if (existingIdx >= 0) {
            newItems[existingIdx].quantity += parseInt(addQuantity);
            newItems[existingIdx].subTotal = newItems[existingIdx].quantity * product.price;
        } else {
            newItems.push({
                quantity: parseInt(addQuantity),
                product: {
                    id: product.id,
                    productName: product.productName,
                    price: product.price,
                    imageBase64: product.imageBase64
                },
                subTotal: parseInt(addQuantity) * product.price
            });
        }
        setOrder({ ...order, items: newItems, total: recalculateTotal(newItems) });
        setSelectedProductId('');
        setAddQuantity(1);
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            const API_URL = 'http://localhost:8900/api/shop/admin/orders';
            const payload = {
                status: order.status,
                shippingName: order.shippingName,
                shippingPhone: order.shippingPhone,
                shippingAddress: order.shippingAddress,
                shippingNote: order.shippingNote,
                total: order.total,
                items: order.items
            };
            await axios.put(`${API_URL}/${order.id}`, payload);
            alert('Cập nhật đơn hàng thành công!');
            setIsEditing(false);
            if (onOrderUpdated) onOrderUpdated();
        } catch (err) {
            console.error('Error updating order:', err);
            alert('Có lỗi xảy ra khi cập nhật đơn hàng.');
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-tech-dark/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-[fadeIn_0.2s_ease-out]">
            <div className="bg-white border-4 border-tech-dark rounded-2xl shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow overflow-hidden w-full max-w-5xl max-h-[90vh] flex flex-col animate-[slideUp_0.3s_ease-out]">
                {/* Header */}
                <div className="bg-tech-dark text-white p-4 sm:p-6 flex justify-between items-center shrink-0">
                    <div>
                        <h2 className="text-2xl font-black uppercase flex items-center gap-3">
                            Chi tiết đơn hàng #{order.id}
                        </h2>
                        <p className="font-bold text-gray-300 mt-1">
                            {order.orderedDate ? new Date(order.orderedDate).toLocaleDateString('vi-VN') : 'N/A'}
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        {!isEditing ? (
                            <button 
                                onClick={() => setIsEditing(true)}
                                className="px-4 py-2 bg-red-400 text-white border-2 border-white rounded-xl font-black hover:bg-red-500 transition-colors shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow active:scale-95 transition-transform duration-200 flex items-center gap-2"
                            >
                                <i className="fa-solid fa-pen"></i> Chỉnh sửa
                            </button>
                        ) : (
                            <button 
                                onClick={() => setIsEditing(false)}
                                className="px-4 py-2 bg-gray-500 text-white border-2 border-white rounded-xl font-black hover:bg-gray-600 transition-colors shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow active:scale-95 transition-transform duration-200 flex items-center gap-2"
                            >
                                Hủy sửa
                            </button>
                        )}
                        <button 
                            onClick={onClose}
                            className="w-10 h-10 bg-tech-danger text-white border-2 border-white rounded-xl font-black hover:bg-red-600 transition-colors shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow flex justify-center items-center cursor-pointer active:scale-95 transition-transform duration-200"
                        >
                            <i className="fa-solid fa-xmark text-xl"></i>
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="p-4 sm:p-6 overflow-y-auto custom-scrollbar flex-1 bg-tech-bg">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Customer Info & Shipping */}
                        <div className="lg:col-span-1 space-y-6">
                            <div className="bg-white p-5 border border-gray-100 rounded-xl shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow">
                                <h3 className="font-black text-lg text-tech-dark uppercase border-b-2 border-tech-dark pb-2 mb-4 flex items-center gap-2">
                                    <i className="fa-solid fa-user text-red-400"></i> Khách hàng
                                </h3>
                                <div className="space-y-3 font-bold text-gray-600 text-sm">
                                    <p className="flex justify-between">
                                        <span>Họ tên:</span>
                                        <span className="text-tech-dark">
                                            {(order.user?.userDetails?.firstName || order.user?.userDetails?.lastName) 
                                                ? `${order.user?.userDetails?.lastName || ''} ${order.user?.userDetails?.firstName || ''}`.trim() 
                                                : 'N/A'}
                                        </span>
                                    </p>
                                    <p className="flex justify-between">
                                        <span>SĐT:</span>
                                        <span className="text-tech-dark">{order.user?.userDetails?.phoneNumber || 'N/A'}</span>
                                    </p>
                                    <p className="flex flex-col gap-1">
                                        <span>Email:</span>
                                        <span className="text-tech-dark break-all">{order.user?.email || order.user?.userDetails?.email || 'N/A'}</span>
                                    </p>
                                    <p className="flex flex-col gap-1">
                                        <span>Username:</span>
                                        <span className="text-tech-dark break-all">{order.user?.userName || 'N/A'}</span>
                                    </p>
                                </div>
                            </div>

                            <div className="bg-white p-5 border border-gray-100 rounded-xl shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow">
                                <h3 className="font-black text-lg text-tech-dark uppercase border-b-2 border-tech-dark pb-2 mb-4 flex items-center gap-2">
                                    <i className="fa-solid fa-truck-fast text-tech-accent"></i> Giao hàng
                                </h3>
                                {isEditing ? (
                                    <div className="space-y-3 text-sm font-bold">
                                        <div>
                                            <label className="block text-gray-500 mb-1">Trạng thái:</label>
                                            <select 
                                                className="w-full border border-gray-100 rounded-lg px-3 py-2 outline-none focus:border-red-400"
                                                value={order.status}
                                                onChange={(e) => setOrder({...order, status: e.target.value})}
                                            >
                                                <option value="PAYMENT_EXPECTED">Chờ xử lý</option>
                                                <option value="Đang giao">Đang giao</option>
                                                <option value="Hoàn thành">Hoàn thành</option>
                                                <option value="Đã hủy">Đã hủy</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-gray-500 mb-1">Người nhận:</label>
                                            <input type="text" className="w-full border border-gray-100 rounded-lg px-3 py-2 outline-none focus:border-red-400" value={order.shippingName || ''} onChange={(e) => setOrder({...order, shippingName: e.target.value})} />
                                        </div>
                                        <div>
                                            <label className="block text-gray-500 mb-1">SĐT giao hàng:</label>
                                            <input type="text" className="w-full border border-gray-100 rounded-lg px-3 py-2 outline-none focus:border-red-400" value={order.shippingPhone || ''} onChange={(e) => setOrder({...order, shippingPhone: e.target.value})} />
                                        </div>
                                        <div>
                                            <label className="block text-gray-500 mb-1">Địa chỉ:</label>
                                            <textarea className="w-full border border-gray-100 rounded-lg px-3 py-2 outline-none focus:border-red-400" rows="2" value={order.shippingAddress || ''} onChange={(e) => setOrder({...order, shippingAddress: e.target.value})}></textarea>
                                        </div>
                                        <div>
                                            <label className="block text-gray-500 mb-1">Ghi chú:</label>
                                            <textarea className="w-full border border-gray-100 rounded-lg px-3 py-2 outline-none focus:border-red-400" rows="2" value={order.shippingNote || ''} onChange={(e) => setOrder({...order, shippingNote: e.target.value})}></textarea>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="space-y-3 font-bold text-gray-600 text-sm">
                                        <p className="flex flex-col gap-1">
                                            <span>Trạng thái:</span>
                                            <span className={`inline-block px-3 py-1 rounded-lg border border-gray-100 w-max ${getStatusStyle(order.status)}`}>
                                                {order.status}
                                            </span>
                                        </p>
                                        <div className="border-t-2 border-gray-100 pt-3 mt-3">
                                            <p className="mb-2"><span className="text-gray-400 block mb-1">Người nhận:</span> <span className="text-tech-dark">{order.shippingName || ((order.user?.userDetails?.lastName || '') + ' ' + (order.user?.userDetails?.firstName || '')).trim() || 'N/A'}</span></p>
                                            <p className="mb-2"><span className="text-gray-400 block mb-1">SĐT giao hàng:</span> <span className="text-tech-dark">{order.shippingPhone || order.user?.userDetails?.phoneNumber || 'N/A'}</span></p>
                                            <p className="mb-2"><span className="text-gray-400 block mb-1">Địa chỉ:</span> <span className="text-tech-dark">{order.shippingAddress || 'N/A'}</span></p>
                                            {order.shippingNote && (
                                                <p className="mb-2"><span className="text-gray-400 block mb-1">Ghi chú:</span> <span className="text-tech-dark italic">{order.shippingNote}</span></p>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Order Items */}
                        <div className="lg:col-span-2 bg-white p-5 border border-gray-100 rounded-xl shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow flex flex-col">
                            <h3 className="font-black text-lg text-tech-dark uppercase border-b-2 border-tech-dark pb-2 mb-4 flex justify-between items-center">
                                <span><i className="fa-solid fa-box-open text-red-400 mr-2"></i> Sản phẩm ({totalItems})</span>
                            </h3>
                            
                            {isEditing && (
                                <div className="mb-6 p-4 border-2 border-red-400 bg-blue-50/30 rounded-xl flex flex-wrap sm:flex-nowrap gap-3 items-end">
                                    <div className="flex-1 min-w-[200px]">
                                        <label className="block font-black text-sm text-tech-dark mb-1">Sản phẩm</label>
                                        <select 
                                            className="w-full border border-gray-100 rounded-lg px-3 py-2 outline-none focus:border-red-400 font-bold"
                                            value={selectedProductId}
                                            onChange={(e) => setSelectedProductId(e.target.value)}
                                        >
                                            <option value="">-- Chọn sản phẩm --</option>
                                            {products.map(p => (
                                                <option key={p.id} value={p.id}>{p.productName} ({formatCurrency(p.price)})</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="w-24">
                                        <label className="block font-black text-sm text-tech-dark mb-1">Số lượng</label>
                                        <input 
                                            type="number" 
                                            min="1" 
                                            className="w-full border border-gray-100 rounded-lg px-3 py-2 outline-none focus:border-red-400 font-bold text-center"
                                            value={addQuantity}
                                            onChange={(e) => setAddQuantity(e.target.value)}
                                        />
                                    </div>
                                    <button 
                                        onClick={handleAddProduct}
                                        className="px-4 py-2 h-[44px] bg-tech-accent text-tech-dark border border-gray-100 rounded-xl font-black shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow hover:bg-yellow-400 active:scale-95 transition-transform duration-200 flex items-center justify-center whitespace-nowrap"
                                    >
                                        <i className="fa-solid fa-plus mr-2"></i> Thêm
                                    </button>
                                </div>
                            )}

                            <div className="space-y-4 flex-1">
                                {order.items && order.items.length > 0 ? order.items.map((item, idx) => (
                                    <div key={idx} className="flex gap-4 items-center border-b-2 border-gray-100 pb-4 last:border-0 last:pb-0">
                                        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-50 border border-gray-100 rounded-xl flex-shrink-0 flex items-center justify-center overflow-hidden p-1">
                                            {item.product?.imageBase64 ? (
                                                <img src={`data:image/jpeg;base64,${item.product.imageBase64}`} className="max-w-full max-h-full object-contain" alt={item.product?.productName} />
                                            ) : (
                                                <i className="fa-solid fa-image text-2xl sm:text-3xl text-gray-300"></i>
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h4 className="font-black text-tech-dark truncate" title={item.product?.productName}>
                                                {item.product?.productName || 'Sản phẩm không rõ'}
                                            </h4>
                                            <p className="font-bold text-gray-500 text-sm mt-1">
                                                Đơn giá: {formatCurrency(item.product?.price || 0)}
                                            </p>
                                            
                                            {isEditing ? (
                                                <div className="flex items-center gap-2 mt-2">
                                                    <span className="font-bold text-sm">SL:</span>
                                                    <input 
                                                        type="number" 
                                                        min="1" 
                                                        className="w-16 border border-gray-100 rounded-md px-2 py-1 text-sm font-bold text-center outline-none focus:border-red-400"
                                                        value={item.quantity}
                                                        onChange={(e) => handleQuantityChange(idx, parseInt(e.target.value) || 1)}
                                                    />
                                                </div>
                                            ) : (
                                                <div className="mt-2">
                                                    <span className="bg-red-400/10 text-red-400 font-black px-2 py-1 rounded-lg border-2 border-red-400/20 text-xs">
                                                        x{item.quantity}
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                        
                                        <div className="flex flex-col items-end gap-2 shrink-0">
                                            <span className="font-black text-tech-danger text-right">
                                                {formatCurrency(item.subTotal || ((item.product?.price || 0) * item.quantity))}
                                            </span>
                                            {isEditing && (
                                                <button 
                                                    onClick={() => handleRemoveItem(idx)}
                                                    className="w-8 h-8 flex items-center justify-center bg-red-100 text-red-600 rounded-lg border-2 border-red-200 hover:bg-red-200 hover:border-red-300 transition-colors"
                                                    title="Xóa sản phẩm"
                                                >
                                                    <i className="fa-solid fa-trash-can"></i>
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                )) : (
                                    <div className="text-center py-8 text-gray-500 font-bold">
                                        Không có sản phẩm nào trong đơn hàng.
                                    </div>
                                )}
                            </div>
                            
                            {/* Summary */}
                            <div className="mt-6 pt-4 border-t-2 border-tech-dark">
                                <div className="flex justify-between items-center text-xl">
                                    <span className="font-black text-tech-dark uppercase">Tổng cộng:</span>
                                    <span className="font-black text-tech-danger text-xl sm:text-2xl bg-amber-100 px-4 py-1 rounded-xl border border-gray-100 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow">
                                        {formatCurrency(order.total || 0)}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="bg-white border-t-2 border-tech-dark p-4 sm:p-6 flex justify-end shrink-0 gap-3">
                    {isEditing && (
                        <button 
                            onClick={handleSave}
                            disabled={isSaving}
                            className={`px-6 py-2 bg-red-400 text-white border border-gray-100 rounded-xl font-black hover:bg-red-500 transition-colors shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow active:scale-95 transition-transform duration-200 flex items-center gap-2 ${isSaving ? 'opacity-70 cursor-not-allowed' : ''}`}
                        >
                            {isSaving ? <i className="fa-solid fa-spinner fa-spin"></i> : <i className="fa-solid fa-floppy-disk"></i>} 
                            Lưu thay đổi
                        </button>
                    )}
                    <button 
                        onClick={onClose}
                        className="px-6 py-2 bg-tech-dark text-white border border-gray-100 rounded-xl font-black hover:bg-gray-800 transition-colors shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow active:scale-95 transition-transform duration-200 cursor-pointer"
                    >
                        Đóng
                    </button>
                </div>
            </div>
        </div>
    );
};

export default OrderDetailModal;
