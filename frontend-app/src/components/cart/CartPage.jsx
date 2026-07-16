import React, { useState, useEffect } from 'react';
import Cart from './Cart';
import CheckoutSuccess from './CheckoutSuccess';

const CartPage = () => {
    const [isSuccess, setIsSuccess] = useState(false);
    const [orderInfo, setOrderInfo] = useState(null);

    // Bật hiệu ứng header
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [isSuccess]);

    const handleCheckout = (info) => {
        setOrderInfo(info);
        setIsSuccess(true);
    };

    return (
        <>
            {/* Custom Header with Breadcrumbs for Checkout Flow */}
            <header className="bg-white border-b-2 border-tech-dark sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        <a href="/" className="flex items-center gap-2 group">
                            <div className="w-10 h-10 bg-red-400 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow flex items-center justify-center rounded-lg text-white">
                                <i className="fa-solid fa-fire text-xl"></i>
                            </div>
                            <span className="font-black text-2xl tracking-tight uppercase">Red<span className="text-red-400">Store</span></span>
                        </a>
                        <div className="hidden md:flex items-center font-black uppercase text-sm gap-4">
                            <span className={`${!isSuccess ? 'text-red-400 border-b-2 border-red-400 pb-1' : 'text-tech-success'}`}>1. Giỏ hàng</span>
                            <i className="fa-solid fa-chevron-right text-gray-300"></i>
                            <span className={`${isSuccess ? 'text-tech-success' : 'text-gray-400'}`}>2. Thanh toán</span>
                            <i className="fa-solid fa-chevron-right text-gray-300"></i>
                            <span className={`${isSuccess ? 'text-red-400 border-b-2 border-red-400 pb-1' : 'text-gray-400'}`}>3. Hoàn thành</span>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 min-h-[80vh] relative">
                {!isSuccess ? (
                    <Cart onCheckout={handleCheckout} />
                ) : (
                    <CheckoutSuccess orderInfo={orderInfo} />
                )}
            </main>
        </>
    );
};

export default CartPage;
