import React, { useState, useEffect } from 'react';
import axios from 'axios';

const PaymentQrModal = ({ isOpen, onClose, totalAmount, paymentMethod, onPaymentSuccess }) => {
    const [timeLeft, setTimeLeft] = useState(600); // 10 phút
    const [isVerifying, setIsVerifying] = useState(false);
    const [randomOrderId] = useState(() => Math.floor(Math.random() * 90000) + 10000);

    useEffect(() => {
        let timer;
        if (isOpen && timeLeft > 0 && !isVerifying) {
            timer = setInterval(() => {
                setTimeLeft(prev => prev - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            alert('Đã hết thời gian thanh toán hiện tại!');
            onClose();
        }
        return () => clearInterval(timer);
    }, [isOpen, timeLeft, isVerifying, onClose]);

    useEffect(() => {
        if (isOpen) {
            setTimeLeft(600);
            setIsVerifying(false);
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    const handleCopy = (text) => {
        navigator.clipboard.writeText(text);
        alert('Đã sao chép vào khay nhớ tạm!');
    };

    const getQrUrl = () => {
        // Sử dụng VietQR tạo ảnh QR thật
        if (paymentMethod === 'Ví điện tử MoMo') {
            return `https://img.vietqr.io/image/970418-09xxxxx274-compact2.jpg?amount=${totalAmount}&addInfo=RedStore DH${randomOrderId}&accountName=NGUYEN VAN A`;
        }
        return `https://img.vietqr.io/image/TCB-1602200599-compact2.jpg?amount=${totalAmount}&addInfo=RedStore DH${randomOrderId}&accountName=NGUYEN VAN A`;
    };

    const handlePaymentComplete = () => {
        setIsVerifying(true);
        // Giả lập thời gian chờ ngân hàng xác nhận từ 2-4 giây
        setTimeout(() => {
            setIsVerifying(false);
            onPaymentSuccess();
        }, 3000);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="bg-white w-full max-w-4xl border border-gray-100 rounded-3xl shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow overflow-hidden flex flex-col md:flex-row relative animate-[fadeIn_0.3s_ease-out]">
                
                {/* Lớp phủ Loading khi đang xác nhận */}
                {isVerifying && (
                    <div className="absolute inset-0 z-10 bg-white/90 backdrop-blur-sm flex flex-col items-center justify-center">
                        <i className="fa-solid fa-circle-notch fa-spin text-5xl text-red-400 mb-4"></i>
                        <h3 className="text-2xl font-black uppercase text-tech-dark tracking-tight">Đang xác nhận...</h3>
                        <p className="font-bold text-gray-500 mt-2">Vui lòng không đóng cửa sổ này, ngân hàng đang xử lý giao dịch.</p>
                    </div>
                )}

                {/* Cột trái: Hiển thị QR */}
                <div className="w-full md:w-5/12 bg-tech-dark p-8 md:p-10 flex flex-col items-center justify-center border-b-2 md:border-b-0 md:border-r-2 border-tech-dark text-white relative">
                    <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
                        <span className="font-black uppercase text-sm tracking-widest text-red-400">
                            <i className="fa-solid fa-qrcode mr-2"></i> Quét mã
                        </span>
                        <div className="bg-tech-danger text-white px-3 py-1 rounded-lg border border-gray-100 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow font-black text-sm flex items-center gap-2 animate-pulse">
                            <i className="fa-solid fa-stopwatch"></i> {formatTime(timeLeft)}
                        </div>
                    </div>
                    
                    <div className="mt-8 bg-white p-4 rounded-2xl border-4 border-red-400 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow">
                        <img src={getQrUrl()} alt="QR Code" className="w-48 h-48 sm:w-56 sm:h-56 object-contain rounded-xl" />
                    </div>
                    <p className="font-bold text-gray-400 mt-6 text-center text-sm">
                        Sử dụng ứng dụng <span className="text-white font-black">{paymentMethod === 'Ví điện tử MoMo' ? 'MoMo' : 'Ngân hàng (Mobile Banking)'}</span> để quét mã
                    </p>
                </div>

                {/* Cột phải: Thông tin giao dịch */}
                <div className="w-full md:w-7/12 p-8 md:p-10 bg-white flex flex-col justify-between">
                    <div>
                        <div className="flex justify-between items-start mb-6">
                            <h2 className="text-2xl font-black uppercase text-tech-dark border-l-8 border-red-400 pl-3">
                                Chi tiết giao dịch
                            </h2>
                            <button onClick={onClose} className="text-gray-400 hover:text-tech-danger transition-colors cursor-pointer" disabled={isVerifying}>
                                <i className="fa-solid fa-xmark text-2xl"></i>
                            </button>
                        </div>
                        
                        <div className="space-y-4">
                            <div className="flex justify-between items-center border-b-2 border-gray-100 pb-3">
                                <span className="font-bold text-gray-500">Ngân hàng / Ví</span>
                                <span className="font-black text-tech-dark">{paymentMethod === 'Ví điện tử MoMo' ? 'MoMo' : 'Techcombank (TCB)'}</span>
                            </div>
                            
                            <div className="flex justify-between items-center border-b-2 border-gray-100 pb-3">
                                <span className="font-bold text-gray-500">Số tài khoản</span>
                                <div className="flex items-center gap-3">
                                    <span className="font-black text-lg text-tech-dark">{paymentMethod === 'Ví điện tử MoMo' ? '09xxxxx274' : '1602200599'}</span>
                                    <button onClick={() => handleCopy(paymentMethod === 'Ví điện tử MoMo' ? '09xxxxx274' : '1602200599')} className="text-red-400 hover:text-blue-700 cursor-pointer" title="Copy">
                                        <i className="fa-solid fa-copy"></i>
                                    </button>
                                </div>
                            </div>

                            <div className="flex justify-between items-center border-b-2 border-gray-100 pb-3">
                                <span className="font-bold text-gray-500">Tên người nhận</span>
                                <span className="font-black uppercase text-tech-dark">NGUYEN VAN A</span>
                            </div>

                            <div className="flex justify-between items-center border-b-2 border-gray-100 pb-3">
                                <span className="font-bold text-gray-500">Nội dung (Bắt buộc)</span>
                                <div className="flex items-center gap-3">
                                    <span className="font-black bg-tech-accent/10 text-tech-accent px-2 py-1 rounded-lg">RedStore DH{randomOrderId}</span>
                                    <button onClick={() => handleCopy(`RedStore DH${randomOrderId}`)} className="text-red-400 hover:text-blue-700 cursor-pointer" title="Copy">
                                        <i className="fa-solid fa-copy"></i>
                                    </button>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mt-6 p-4 bg-gray-50 border border-gray-100 rounded-xl border-dashed">
                                <span className="font-black uppercase text-gray-600 mb-1 sm:mb-0">Số tiền cần chuyển</span>
                                <span className="font-black text-3xl text-tech-danger">
                                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(totalAmount)}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 flex flex-col sm:flex-row gap-4">
                        <button 
                            onClick={onClose} 
                            disabled={isVerifying}
                            className="flex-1 bg-white text-tech-dark border border-gray-100 py-4 rounded-xl font-black uppercase hover:bg-gray-50 transition-colors shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow active:scale-95 transition-transform duration-200 cursor-pointer disabled:opacity-50"
                        >
                            Hủy bỏ
                        </button>
                        <button 
                            onClick={handlePaymentComplete}
                            disabled={isVerifying}
                            className="flex-[2] bg-red-400 text-white border border-gray-100 py-4 rounded-xl font-black uppercase hover:bg-red-500 transition-colors shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow flex items-center justify-center gap-2 active:scale-95 transition-transform duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <i className="fa-solid fa-circle-check text-xl"></i> TÔI ĐÃ THANH TOÁN
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default PaymentQrModal;
