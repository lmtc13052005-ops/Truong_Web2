import React, { useEffect, useState } from 'react';

const OrderTrackingModal = ({ isOpen, onClose, orderId, status }) => {
    const [isVisible, setIsVisible] = useState(false);
    const [isRendered, setIsRendered] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setIsRendered(true);
            requestAnimationFrame(() => {
                requestAnimationFrame(() => setIsVisible(true));
            });
        } else {
            setIsVisible(false);
            const timer = setTimeout(() => setIsRendered(false), 300);
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    if (!isRendered) return null;

    return (
        <div className={`fixed inset-0 modal-overlay z-50 flex items-center justify-center p-4 transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <div className={`bg-white max-w-lg w-full rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow p-6 sm:p-8 transition-transform duration-300 flex flex-col max-h-[90vh] ${isVisible ? 'scale-100' : 'scale-95'}`}>
                <div className="flex justify-between items-center mb-6 pb-4 border-b-2 border-gray-100">
                    <h3 className="text-xl font-black uppercase text-tech-dark">Hành trình đơn hàng</h3>
                    <button 
                        onClick={onClose} 
                        className="w-8 h-8 flex items-center justify-center bg-gray-100 hover:bg-gray-200 border border-gray-100 rounded-lg shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow transition-colors active:scale-95 transition-transform duration-200 cursor-pointer"
                    >
                        <i className="fa-solid fa-xmark"></i>
                    </button>
                </div>
                
                <div className="mb-6 flex justify-between items-center bg-gray-50 p-4 rounded-xl border border-gray-100 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow">
                    <div>
                        <p className="text-xs font-bold text-gray-500 uppercase">Mã đơn hàng</p>
                        <p className="font-black text-tech-dark text-lg">{orderId || '#ORD-9842'}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-xs font-bold text-gray-500 uppercase">Vận chuyển</p>
                        <p className="font-black text-red-400 text-lg">Giao Hàng Nhanh</p>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar relative">
                    {/* Timeline vertical line */}
                    <div className="absolute left-[19px] top-4 bottom-4 w-1 bg-gray-200 rounded-full z-0"></div>
                    
                    <div className="space-y-6 relative z-10">
                        {/* Step 1: Confirmed */}
                        <div className={`flex gap-4 ${status === 'pending' ? 'opacity-100' : 'opacity-50'}`}>
                            <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center flex-shrink-0 z-10 mt-1 ${status === 'pending' ? 'bg-red-400 border-tech-dark text-white shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow' : 'bg-gray-100 border-gray-300 text-gray-400'}`}>
                                <i className="fa-solid fa-file-invoice"></i>
                            </div>
                            <div>
                                <p className={`font-black ${status === 'pending' ? 'text-tech-dark' : 'text-gray-500'}`}>Đơn hàng đã được xác nhận</p>
                                <p className="text-xs font-bold text-gray-400 mt-1">{new Date().toLocaleDateString('vi-VN')}</p>
                            </div>
                        </div>

                        {/* Step 2: Shipping */}
                        {status !== 'pending' && (
                            <div className={`flex gap-4 ${status === 'shipping' ? 'opacity-100' : 'opacity-50'}`}>
                                <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center flex-shrink-0 z-10 mt-1 ${status === 'shipping' ? 'bg-red-400 border-tech-dark text-white shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow' : 'bg-gray-100 border-gray-300 text-gray-400'}`}>
                                    <i className="fa-solid fa-truck-fast"></i>
                                </div>
                                <div>
                                    <p className={`font-black ${status === 'shipping' ? 'text-tech-dark' : 'text-gray-500'}`}>Đơn hàng đang được giao đến bạn</p>
                                    <p className="text-sm font-bold text-gray-500 mt-1">Đơn vị vận chuyển đang xử lý</p>
                                </div>
                            </div>
                        )}

                        {/* Step 3: Completed */}
                        {status === 'completed' && (
                            <div className="flex gap-4 opacity-100">
                                <div className="w-10 h-10 rounded-full bg-tech-success border border-gray-100 flex items-center justify-center text-white flex-shrink-0 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow z-10 mt-1">
                                    <i className="fa-solid fa-box-check"></i>
                                </div>
                                <div>
                                    <p className="font-black text-tech-dark">Giao hàng thành công</p>
                                    <p className="text-xs font-bold text-gray-400 mt-1">{new Date().toLocaleDateString('vi-VN')}</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderTrackingModal;
