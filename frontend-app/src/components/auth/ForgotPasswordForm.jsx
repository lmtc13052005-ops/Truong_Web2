import React, { useState } from 'react';

const ForgotPasswordForm = ({ onSwitchView, onShowMessage }) => {
    const [email, setEmail] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onShowMessage('Liên kết khôi phục đã được gửi đến email của bạn!', 'info');
        onSwitchView('view-login');
    };

    return (
        <div id="view-forgot" className="auth-view active">
            <form className="space-y-6" onSubmit={handleSubmit}>
                <div>
                    <label className="block font-black mb-2 text-sm uppercase tracking-wider text-gray-500">Email đã đăng ký</label>
                    <div className="relative shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow rounded-xl bg-gray-50">
                        <i className="fa-regular fa-envelope absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 font-bold"></i>
                        <input 
                            type="email" 
                            placeholder="example@techstore.vn" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full pl-12 pr-4 py-4 bg-transparent border-none font-bold outline-none text-tech-dark placeholder-gray-400" 
                            required 
                        />
                    </div>
                </div>
                
                <button type="submit" className="w-full bg-tech-warning text-tech-dark py-4 rounded-xl font-black uppercase tracking-widest text-lg shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow border-none hover:bg-yellow-400 transition-all mt-4 cursor-pointer active:scale-95 transition-transform duration-200">
                    Gửi liên kết đặt lại
                </button>
            </form>
        </div>
    );
};

export default ForgotPasswordForm;
