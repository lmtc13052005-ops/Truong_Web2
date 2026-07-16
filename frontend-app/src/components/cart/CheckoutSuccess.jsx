import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const CheckoutSuccess = ({ orderInfo }) => {
    const canvasRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const pieces = [];
        const colors = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#0f172a'];

        for (let i = 0; i < 100; i++) {
            pieces.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height - canvas.height,
                w: Math.random() * 10 + 5,
                h: Math.random() * 10 + 5,
                color: colors[Math.floor(Math.random() * colors.length)],
                speed: Math.random() * 3 + 2,
                rotation: Math.random() * 360,
                rotationSpeed: Math.random() * 2 - 1
            });
        }

        let animationId;
        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            let active = false;

            pieces.forEach(p => {
                p.y += p.speed;
                p.rotation += p.rotationSpeed;
                
                if (p.y < canvas.height) active = true;

                ctx.save();
                ctx.translate(p.x + p.w / 2, p.y + p.h / 2);
                ctx.rotate(p.rotation * Math.PI / 180);
                
                // Bordered Confetti to match Neo-brutalism
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
                ctx.strokeStyle = '#0f172a';
                ctx.lineWidth = 2;
                ctx.strokeRect(-p.w / 2, -p.h / 2, p.w, p.h);
                
                ctx.restore();
            });

            if (active) {
                animationId = requestAnimationFrame(animate);
            } else {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            }
        }
        
        animate();

        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        window.addEventListener('resize', handleResize);

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <div id="view-success" className="view-section active w-full">
            <div className="flex flex-col items-center justify-center min-h-[60vh] py-10">
                
                <div className="bg-white max-w-2xl w-full border border-gray-100 rounded-3xl shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow p-8 sm:p-12 text-center relative overflow-hidden z-10">
                    
                    {/* Decorative background patterns inside card */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-tech-warning rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
                    <div class="absolute bottom-0 left-0 w-32 h-32 bg-tech-success rounded-full blur-3xl opacity-20 translate-y-1/2 -translate-x-1/2"></div>

                    {/* Icon Success */}
                    <div id="success-icon" className="w-24 h-24 sm:w-28 sm:h-28 bg-tech-success border-4 border-tech-dark rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow pop-animation">
                        <i className="fa-solid fa-check text-5xl sm:text-6xl text-white"></i>
                    </div>

                    <h1 className="text-3xl sm:text-4xl font-black uppercase text-tech-dark mb-4 tracking-tight">Thanh toán thành công!</h1>
                    <p className="text-gray-600 font-bold mb-8 text-lg">Cảm ơn bạn đã mua sắm tại RedStore. Đơn hàng của bạn đang được xử lý.</p>

                    {/* Order Info Box */}
                    <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 text-left mb-8 mx-auto max-w-md">
                        <div className="flex justify-between border-b-2 border-gray-200 pb-3 mb-3">
                            <span className="font-bold text-gray-500">Mã đơn hàng</span>
                            <span className="font-black text-red-400">#ORD-{Math.floor(Math.random() * 1000000)}</span>
                        </div>
                        <div className="flex justify-between border-b-2 border-gray-200 pb-3 mb-3">
                            <span className="font-bold text-gray-500">Ngày đặt</span>
                            <span className="font-black text-tech-dark">{new Date().toLocaleDateString('vi-VN')}</span>
                        </div>
                        <div className="flex justify-between border-b-2 border-gray-200 pb-3 mb-3">
                            <span className="font-bold text-gray-500">Thanh toán</span>
                            <span className="font-black text-tech-dark text-right max-w-[200px]">{orderInfo?.paymentMethod || "Tiền mặt (COD)"}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="font-bold text-gray-500">Tổng tiền</span>
                            <span className="font-black text-tech-danger text-xl">
                                {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(orderInfo?.totalAmount || 0)}
                            </span>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <button onClick={() => navigate('/store')} className="bg-white text-tech-dark border border-gray-100 px-8 py-3.5 rounded-xl font-black uppercase shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow active:scale-95 transition-transform duration-200 hover:bg-gray-50 w-full sm:w-auto cursor-pointer">
                            Tiếp tục mua sắm
                        </button>
                        <button onClick={() => navigate('/profile')} className="bg-tech-dark text-white border border-gray-100 px-8 py-3.5 rounded-xl font-black uppercase shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow active:scale-95 transition-transform duration-200 hover:bg-gray-800 w-full sm:w-auto flex justify-center items-center gap-2 cursor-pointer">
                            Xem đơn hàng <i className="fa-solid fa-arrow-right"></i>
                        </button>
                    </div>

                </div>
            </div>
            
            {/* Canvas for Confetti */}
            <canvas ref={canvasRef} id="confetti-canvas" className="fixed top-0 left-0 w-full h-full pointer-events-none z-[100]"></canvas>
        </div>
    );
};

export default CheckoutSuccess;
