import React, { useState } from 'react';
import axios from 'axios';

const LoginForm = ({ onSwitchView, onShowMessage }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            setLoading(true);
            const response = await axios.post('http://localhost:8900/api/accounts/authenticate', {
                username: email,
                password: password
            });
            
            // Store JWT token (assuming response.data has the token, e.g., jwt or token field)
            const token = response.data.jwt || response.data.token;
            if (token) {
                localStorage.setItem('token', token);
                localStorage.setItem('userEmail', email);

                // Fetch user profile and save to localStorage
                try {
                    const userRes = await axios.get(`http://localhost:8900/api/accounts/users?name=${email}`, {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    });
                    if (userRes.data) {
                        localStorage.setItem('userInfo', JSON.stringify(userRes.data));
                    }
                } catch (err) {
                    console.error('Không lấy được thông tin người dùng', err);
                }

                onShowMessage('Đăng nhập thành công! Đang chuyển hướng...', 'success');
                
                // Simulate redirect / update app state
                setTimeout(() => {
                    window.location.href = '/';
                }, 1500);
            } else {
                onShowMessage('Lỗi xác thực, không nhận được token.', 'error');
            }
        } catch (error) {
            console.error('Login error:', error);
            onShowMessage('Tài khoản hoặc mật khẩu không chính xác!', 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div id="view-login" className="auth-view active">
            <form className="space-y-5" onSubmit={handleSubmit}>
                <div>
                    <label className="block font-black mb-2 text-sm uppercase tracking-wider text-gray-500">Email của bạn</label>
                    <div className="relative shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow rounded-xl bg-gray-50">
                        <i className="fa-regular fa-envelope absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 font-bold"></i>
                        <input 
                            type="email" 
                            placeholder="example@techstore.vn" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full pl-12 pr-4 py-3.5 bg-transparent border-none font-bold outline-none text-tech-dark placeholder-gray-400" 
                            required 
                        />
                    </div>
                </div>
                <div>
                    <div className="flex justify-between items-center mb-2">
                        <label className="block font-black text-sm uppercase tracking-wider text-gray-500">Mật khẩu</label>
                        <button type="button" onClick={() => onSwitchView('view-forgot')} className="text-xs font-black text-red-400 hover:underline hover:text-blue-700 cursor-pointer">Quên mật khẩu?</button>
                    </div>
                    <div className="relative shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow rounded-xl bg-gray-50">
                        <i className="fa-solid fa-lock absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                        <input 
                            type={showPassword ? "text" : "password"} 
                            placeholder="••••••••" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full pl-12 pr-12 py-3.5 bg-transparent border-none font-bold outline-none text-tech-dark placeholder-gray-400" 
                            required 
                        />
                        <button 
                            type="button" 
                            onClick={() => setShowPassword(!showPassword)} 
                            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-tech-dark cursor-pointer"
                        >
                            <i className={`fa-regular ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                        </button>
                    </div>
                </div>
                <div className="flex items-center gap-2 pt-2">
                    <input type="checkbox" id="remember" className="w-5 h-5 border border-gray-100 rounded bg-gray-50 text-red-400 focus:ring-0 cursor-pointer accent-tech-primary" />
                    <label htmlFor="remember" className="font-bold text-sm cursor-pointer select-none text-gray-600">Ghi nhớ đăng nhập</label>
                </div>
                
                <button 
                    type="submit" 
                    disabled={loading}
                    className={`w-full bg-tech-dark text-white py-4 rounded-xl font-black uppercase tracking-widest text-lg shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow border-none hover:bg-gray-800 transition-all mt-4 cursor-pointer active:scale-95 transition-transform duration-200 ${loading ? 'opacity-75 cursor-not-allowed' : ''}`}
                >
                    {loading ? <><i className="fa-solid fa-circle-notch fa-spin mr-2"></i> Đang xử lý...</> : 'Đăng nhập'}
                </button>
            </form>

            <div className="mt-8">
                <div className="relative flex py-4 items-center">
                    <div className="flex-grow border-t-2 border-gray-100"></div>
                    <span className="flex-shrink-0 mx-4 text-gray-400 text-xs font-black uppercase tracking-widest">Hoặc đăng nhập bằng</span>
                    <div className="flex-grow border-t-2 border-gray-100"></div>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-4">
                    <button type="button" className="flex items-center justify-center gap-2 py-3.5 bg-white border border-gray-100 rounded-xl font-black shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow hover:bg-gray-50 transition-all cursor-pointer">
                        <img src="https://cdn-icons-png.flaticon.com/512/300/300221.png" className="w-5 h-5" alt="Google" /> Google
                    </button>
                    <button type="button" className="flex items-center justify-center gap-2 py-3.5 bg-red-500 border border-gray-100 rounded-xl font-black text-white shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow hover:bg-blue-700 transition-all cursor-pointer">
                        <i className="fa-brands fa-facebook-f text-lg"></i> Facebook
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LoginForm;
