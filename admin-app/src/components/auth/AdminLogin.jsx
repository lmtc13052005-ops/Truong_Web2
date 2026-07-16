import React, { useState } from 'react';
import axios from 'axios';

const AdminLogin = ({ onLogin }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        
        try {
            const response = await axios.post('http://localhost:8900/api/accounts/authenticate', {
                username: username,
                password: password
            });
            
            if (response.data && response.data.jwt) {
                const allowedRoles = ['ROLE_ADMIN', 'ADMIN', 'ROLE_SALES', 'SALES', 'ROLE_EDITOR', 'EDITOR'];
                if (allowedRoles.includes(response.data.role)) {
                    localStorage.setItem('token', response.data.jwt);
                    localStorage.setItem('role', response.data.role);
                    localStorage.setItem('username', username);
                    onLogin();
                } else {
                    setError('Tài khoản không có quyền truy cập trang quản trị.');
                }
            } else {
                setError('Phản hồi từ máy chủ không hợp lệ.');
            }
        } catch (err) {
            console.error('Login error:', err);
            if (err.response) {
                setError(`Đăng nhập thất bại (Lỗi ${err.response.status}). Vui lòng kiểm tra lại thông tin.`);
            } else {
                setError(`Lỗi kết nối mạng: ${err.message}. Đang thử kết nối tới localhost:8900.`);
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="admin-login-bg text-gray-800 font-sans antialiased min-h-screen w-full flex items-center justify-center p-4 selection:bg-red-400 selection:text-white relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-1/4 left-10 w-72 h-72 bg-red-400 rounded-full mix-blend-screen filter blur-[100px] opacity-40 animate-pulse"></div>
            <div className="absolute bottom-1/4 right-10 w-72 h-72 bg-tech-accent rounded-full mix-blend-screen filter blur-[100px] opacity-40 animate-pulse" style={{ animationDelay: '1s' }}></div>

            {/* Login Container */}
            <div className="max-w-4xl w-full bg-white rounded-3xl shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow overflow-hidden flex flex-col md:flex-row relative z-10 min-h-[500px]">
                
                {/* Left Side: Branding */}
                <div className="md:w-5/12 bg-tech-dark p-10 flex flex-col justify-center items-center text-center border-b-2 md:border-b-0 md:border-r-2 border-red-400 relative overflow-hidden text-white">
                    <div className="w-20 h-20 bg-red-400 flex items-center justify-center rounded-2xl mb-6 shadow-[4px_4px_0px_0px_#ffffff] border-2 border-white">
                        <i className="fa-solid fa-user-shield text-4xl"></i>
                    </div>
                    <h1 className="font-black text-3xl tracking-tight uppercase mb-2">Tech<span className="text-red-400">Admin</span></h1>
                    <p className="text-gray-400 font-bold text-sm">Cổng Quản Trị Hệ Thống</p>
                    
                    <div className="mt-10 p-4 bg-gray-800 border-2 border-gray-700 rounded-xl w-full text-left">
                        <p className="text-xs text-tech-warning font-bold uppercase mb-1"><i className="fa-solid fa-triangle-exclamation"></i> Cảnh báo bảo mật</p>
                        <p className="text-xs text-gray-400">Khu vực này chỉ dành cho nhân viên có thẩm quyền. Mọi truy cập trái phép sẽ bị ghi log.</p>
                    </div>
                </div>

                {/* Right Side: Form */}
                <div className="md:w-7/12 p-8 lg:p-12 bg-white flex flex-col justify-center">
                    <h2 className="text-2xl font-black uppercase text-tech-dark mb-2">Đăng nhập hệ thống</h2>
                    <p className="text-gray-500 font-bold text-sm mb-8">Vui lòng nhập thông tin xác thực quản trị viên.</p>

                    {error && (
                        <div className="bg-red-100 border-2 border-tech-danger text-tech-danger p-3 rounded-xl mb-6 font-bold flex items-center gap-2 text-sm">
                            <i className="fa-solid fa-circle-exclamation"></i> {error}
                        </div>
                    )}

                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div>
                            <label className="block font-black mb-2 text-sm uppercase tracking-wider text-gray-500">Mã NV / Email Admin</label>
                            <div className="relative border border-gray-100 rounded-xl bg-gray-50 transition-all input-focus">
                                <i className="fa-solid fa-id-badge absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 font-bold"></i>
                                <input 
                                    type="text" 
                                    placeholder="admin@techstore.vn" 
                                    className="w-full pl-12 pr-4 py-4 bg-transparent border-none font-bold outline-none text-tech-dark" 
                                    required 
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    disabled={isLoading}
                                />
                            </div>
                        </div>
                        
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <label className="block font-black text-sm uppercase tracking-wider text-gray-500">Mật khẩu</label>
                            </div>
                            <div className="relative border border-gray-100 rounded-xl bg-gray-50 transition-all input-focus">
                                <i className="fa-solid fa-lock absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                                <input 
                                    type="password" 
                                    placeholder="••••••••" 
                                    className="w-full pl-12 pr-4 py-4 bg-transparent border-none font-bold outline-none text-tech-dark" 
                                    required 
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    disabled={isLoading}
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" className="w-5 h-5 border border-gray-100 rounded bg-gray-50 text-red-400 accent-tech-primary cursor-pointer" />
                                <span className="font-bold text-sm text-gray-600">Lưu phiên đăng nhập</span>
                            </label>
                            <a href="#" className="text-sm font-black text-red-400 hover:underline">Quên mật khẩu?</a>
                        </div>
                        
                        <button 
                            type="submit" 
                            disabled={isLoading}
                            className="w-full bg-red-400 text-white py-4 rounded-xl font-black uppercase tracking-widest text-lg border border-gray-100 shadow-[4px_4px_0px_0px_#0f172a] hover:bg-red-500 transition-all active:scale-95 transition-transform duration-200 mt-4 flex justify-center items-center gap-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                <><i className="fa-solid fa-circle-notch fa-spin"></i> Đang xác thực...</>
                            ) : (
                                <><i className="fa-solid fa-right-to-bracket"></i> Đăng nhập</>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AdminLogin;
