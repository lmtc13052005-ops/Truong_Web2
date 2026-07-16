import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';
import ForgotPasswordForm from './ForgotPasswordForm';
import MessageModal from './MessageModal';

const AuthPage = () => {
    const [activeView, setActiveView] = useState('view-login'); // 'view-login', 'view-register', 'view-forgot'
    const [modalConfig, setModalConfig] = useState({ isOpen: false, message: '', type: 'success' });
    
    const tabLoginRef = useRef(null);
    const tabRegisterRef = useRef(null);
    const [indicatorStyle, setIndicatorStyle] = useState({ width: 0, transform: 'translateX(0)' });

    // Update Tab Indicator when view changes between login and register
    useEffect(() => {
        if (activeView === 'view-login' && tabLoginRef.current) {
            setIndicatorStyle({
                width: `${tabLoginRef.current.offsetWidth}px`,
                transform: 'translateX(0)'
            });
        } else if (activeView === 'view-register' && tabRegisterRef.current && tabLoginRef.current) {
            const offset = tabRegisterRef.current.offsetLeft - tabLoginRef.current.offsetLeft;
            setIndicatorStyle({
                width: `${tabRegisterRef.current.offsetWidth}px`,
                transform: `translateX(${offset}px)`
            });
        }
    }, [activeView]);

    const handleShowMessage = (message, type) => {
        setModalConfig({ isOpen: true, message, type });
    };

    return (
        <div className="bg-tech-bg text-tech-dark font-sans antialiased min-h-screen flex items-center justify-center p-4 lg:p-8 selection:bg-red-400 selection:text-white relative overflow-hidden">
            {/* Decorative Background Dots & Blobs */}
            <div className="absolute inset-0 z-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#0f172a 2px, transparent 2px)', backgroundSize: '30px 30px' }}></div>
            <div className="absolute top-10 left-10 w-64 h-64 bg-tech-accent rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
            <div className="absolute bottom-10 right-10 w-64 h-64 bg-tech-warning rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>

            {/* Main Auth Container */}
            <div className="max-w-5xl w-full bg-white rounded-3xl shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow overflow-hidden flex flex-col md:flex-row relative z-10 min-h-[650px]">
                
                {/* ==================== LEFT PANEL (BRANDING) ==================== */}
                <div className="md:w-5/12 bg-red-400 p-10 flex flex-col justify-between text-white border-b-2 md:border-b-0 md:border-r-2 border-tech-dark relative overflow-hidden">
                    <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 bg-white opacity-10 rounded-full blur-2xl"></div>
                    
                    <div className="relative z-10">
                        <Link to="/" className="flex items-center gap-2 mb-12 w-fit group">
                            <div className="w-12 h-12 bg-white shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow flex items-center justify-center rounded-xl text-red-400 group-hover:-translate-y-1 transition-transform">
                                <i className="fa-solid fa-fire text-2xl"></i>
                            </div>
                            <span className="font-black text-3xl tracking-tight uppercase">Tech<span className="text-white" style={{ WebkitTextStroke: '1px #0f172a' }}>Store</span></span>
                        </Link>

                        <h1 className="text-4xl lg:text-5xl font-black uppercase leading-tight mb-4">
                            Tham gia <br /> cùng <span className="text-tech-warning" style={{ WebkitTextStroke: '1px #0f172a' }}>chúng tôi</span>
                        </h1>
                        <p className="text-blue-100 font-bold text-lg leading-relaxed mb-8">
                            Trải nghiệm mua sắm đồ điện tử hiện đại, nhận nhiều ưu đãi độc quyền và quản lý đơn hàng dễ dàng.
                        </p>
                    </div>

                    <div className="relative z-10 space-y-4 hidden md:block">
                        <div className="flex items-center gap-4 bg-white/10 p-4 rounded-xl border-2 border-transparent backdrop-blur-sm">
                            <div className="w-10 h-10 bg-tech-success rounded-lg border border-gray-100 flex items-center justify-center shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow">
                                <i className="fa-solid fa-truck-fast text-white"></i>
                            </div>
                            <div>
                                <h4 className="font-bold text-sm">Giao hàng Hỏa tốc</h4>
                                <p className="text-xs text-blue-200">Trong vòng 2h nội thành</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ==================== RIGHT PANEL (FORMS) ==================== */}
                <div className="md:w-7/12 p-8 lg:p-12 bg-white flex flex-col justify-center relative">
                    
                    {/* Tabs (Visible only for Login/Register) */}
                    {activeView !== 'view-forgot' && (
                        <div className="flex gap-4 mb-8 border-b-4 border-gray-100 pb-4 relative">
                            <button 
                                ref={tabLoginRef}
                                onClick={() => setActiveView('view-login')} 
                                className={`text-2xl font-black uppercase transition-colors cursor-pointer ${activeView === 'view-login' ? 'text-tech-dark' : 'text-gray-400 hover:text-tech-dark'}`}
                            >
                                Đăng nhập
                            </button>
                            <span className="text-2xl font-black text-gray-300">/</span>
                            <button 
                                ref={tabRegisterRef}
                                onClick={() => setActiveView('view-register')} 
                                className={`text-2xl font-black uppercase transition-colors cursor-pointer ${activeView === 'view-register' ? 'text-tech-dark' : 'text-gray-400 hover:text-tech-dark'}`}
                            >
                                Đăng ký
                            </button>
                            <span 
                                className="absolute -bottom-[4px] left-0 h-[4px] bg-red-400 transition-all duration-300" 
                                style={{ width: indicatorStyle.width, transform: indicatorStyle.transform }}
                            ></span>
                        </div>
                    )}

                    {/* Header for Forgot Password */}
                    {activeView === 'view-forgot' && (
                        <div className="mb-8">
                            <button onClick={() => setActiveView('view-login')} className="text-gray-400 hover:text-tech-dark font-bold mb-4 inline-flex items-center gap-2 transition-colors cursor-pointer">
                                <i className="fa-solid fa-arrow-left"></i> Quay lại
                            </button>
                            <h2 className="text-3xl font-black uppercase text-tech-dark">Khôi phục mật khẩu</h2>
                            <p className="text-gray-500 font-bold mt-2 text-sm">Đừng lo lắng, hãy nhập email của bạn và chúng tôi sẽ gửi liên kết để đặt lại mật khẩu.</p>
                        </div>
                    )}

                    {/* Forms Rendering */}
                    {activeView === 'view-login' && <LoginForm onSwitchView={setActiveView} onShowMessage={handleShowMessage} />}
                    {activeView === 'view-register' && <RegisterForm onSwitchView={setActiveView} onShowMessage={handleShowMessage} />}
                    {activeView === 'view-forgot' && <ForgotPasswordForm onSwitchView={setActiveView} onShowMessage={handleShowMessage} />}

                </div>
            </div>

            {/* Global Message Modal for Auth */}
            <MessageModal 
                isOpen={modalConfig.isOpen} 
                message={modalConfig.message} 
                type={modalConfig.type} 
                onClose={() => setModalConfig({ ...modalConfig, isOpen: false })} 
            />
        </div>
    );
};

export default AuthPage;
