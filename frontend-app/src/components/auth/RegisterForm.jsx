import React, { useState } from 'react';
import axios from 'axios';

const RegisterForm = ({ onSwitchView, onShowMessage }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            onShowMessage('Mật khẩu nhập lại không khớp!', 'info');
            return;
        }

        // Split name into firstName and lastName
        const nameParts = name.trim().split(' ');
        const firstName = nameParts[nameParts.length - 1];
        const lastName = nameParts.length > 1 ? nameParts.slice(0, -1).join(' ') : '';

        const payload = {
            userName: email, // Using email as username for login
            userPassword: password,
            userDetails: {
                firstName: firstName,
                lastName: lastName,
                email: email
            }
        };

        try {
            setLoading(true);
            await axios.post('http://localhost:8900/api/accounts/registration', payload);
            onShowMessage('Tạo tài khoản thành công! Vui lòng đăng nhập.', 'success');
            onSwitchView('view-login');
        } catch (error) {
            console.error('Registration error:', error);
            if (error.response && error.response.status === 500) {
                onShowMessage('Email này đã được đăng ký! Vui lòng sử dụng email khác hoặc Đăng nhập.', 'error');
            } else {
                onShowMessage('Có lỗi xảy ra khi tạo tài khoản. Vui lòng thử lại.', 'error');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div id="view-register" className="auth-view active">
            <form className="space-y-4" onSubmit={handleSubmit}>
                <div>
                    <label className="block font-black mb-2 text-sm uppercase tracking-wider text-gray-500">Họ và tên</label>
                    <div className="relative shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow rounded-xl bg-gray-50">
                        <i className="fa-regular fa-user absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 font-bold"></i>
                        <input 
                            type="text" 
                            placeholder="Nguyễn Văn A" 
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 bg-transparent border-none font-bold outline-none text-tech-dark placeholder-gray-400" 
                            required 
                        />
                    </div>
                </div>
                <div>
                    <label className="block font-black mb-2 text-sm uppercase tracking-wider text-gray-500">Email</label>
                    <div className="relative shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow rounded-xl bg-gray-50">
                        <i className="fa-regular fa-envelope absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 font-bold"></i>
                        <input 
                            type="email" 
                            placeholder="example@techstore.vn" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 bg-transparent border-none font-bold outline-none text-tech-dark placeholder-gray-400" 
                            required 
                        />
                    </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block font-black mb-2 text-sm uppercase tracking-wider text-gray-500">Mật khẩu</label>
                        <div className="relative shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow rounded-xl bg-gray-50">
                            <i className="fa-solid fa-lock absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                            <input 
                                type={showPassword ? "text" : "password"} 
                                placeholder="••••••••" 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full pl-12 pr-12 py-3 bg-transparent border-none font-bold outline-none text-tech-dark placeholder-gray-400" 
                                required 
                            />
                            <button 
                                type="button" 
                                onClick={() => setShowPassword(!showPassword)} 
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-tech-dark cursor-pointer"
                            >
                                <i className={`fa-regular ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                            </button>
                        </div>
                    </div>
                    <div>
                        <label className="block font-black mb-2 text-sm uppercase tracking-wider text-gray-500">Nhập lại</label>
                        <div className="relative shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow rounded-xl bg-gray-50">
                            <i className="fa-solid fa-lock absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                            <input 
                                type={showPassword ? "text" : "password"} 
                                placeholder="••••••••" 
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                className="w-full pl-12 pr-12 py-3 bg-transparent border-none font-bold outline-none text-tech-dark placeholder-gray-400" 
                                required 
                            />
                        </div>
                    </div>
                </div>
                <div className="flex items-start gap-2 pt-2">
                    <input type="checkbox" id="terms" className="w-5 h-5 mt-0.5 border border-gray-100 rounded bg-gray-50 text-red-400 focus:ring-0 cursor-pointer accent-tech-primary" required />
                    <label htmlFor="terms" className="font-bold text-xs text-gray-500 cursor-pointer select-none leading-tight">
                        Tôi đồng ý với các <a href="#" className="text-red-400 hover:underline">Điều khoản dịch vụ</a> và <a href="#" className="text-red-400 hover:underline">Chính sách bảo mật</a>.
                    </label>
                </div>
                
                <button 
                    type="submit" 
                    disabled={loading}
                    className={`w-full bg-tech-accent text-white py-4 rounded-xl font-black uppercase tracking-widest text-lg shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow border-none hover:bg-purple-600 transition-all mt-4 cursor-pointer active:scale-95 transition-transform duration-200 ${loading ? 'opacity-75 cursor-not-allowed' : ''}`}
                >
                    {loading ? <><i className="fa-solid fa-circle-notch fa-spin mr-2"></i> Đang xử lý...</> : 'Tạo tài khoản'}
                </button>
            </form>
        </div>
    );
};

export default RegisterForm;
