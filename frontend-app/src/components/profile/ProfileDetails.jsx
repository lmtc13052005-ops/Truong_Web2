import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ProfileDetails = ({ onShowMessage }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [street, setStreet] = useState('');
    const [streetNumber, setStreetNumber] = useState('');
    const [locality, setLocality] = useState('');
    const [country, setCountry] = useState('');

    useEffect(() => {
        const userInfoStr = localStorage.getItem('userInfo');
        const token = localStorage.getItem('token');
        if (userInfoStr && token) {
            const userInfo = JSON.parse(userInfoStr);
            axios.get(`http://localhost:8900/api/accounts/users/${userInfo.id}`, {
                headers: { Authorization: `Bearer ${token}` }
            })
                .then(response => {
                    const data = response.data;
                    setUser(data);
                    setFirstName(data.userDetails?.firstName || '');
                    setLastName(data.userDetails?.lastName || '');
                    setPhone(data.userDetails?.phoneNumber || '');
                    setEmail(data.userDetails?.email || '');
                    setStreet(data.userDetails?.street || '');
                    setStreetNumber(data.userDetails?.streetNumber || '');
                    setLocality(data.userDetails?.locality || '');
                    setCountry(data.userDetails?.country || '');
                    setLoading(false);
                })
                .catch(err => {
                    console.error("Error fetching profile:", err);
                    setLoading(false);
                });
        } else {
            setLoading(false);
        }
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!user) return;
        
        const payload = {
            ...user,
            userDetails: {
                ...user.userDetails,
                firstName: firstName,
                lastName: lastName,
                phoneNumber: phone,
                email: email, // Assuming they can update it or it's disabled in UI
                street: street,
                streetNumber: streetNumber,
                locality: locality,
                country: country
            }
        };

        const token = localStorage.getItem('token');
        axios.put(`http://localhost:8900/api/accounts/users/${user.id}`, payload, {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(response => {
                onShowMessage('Cập nhật thông tin thành công!');
                // Update local storage so sidebar updates on refresh/next visit
                const updatedUserInfo = {
                    ...JSON.parse(localStorage.getItem('userInfo')),
                    userDetails: response.data.userDetails
                };
                localStorage.setItem('userInfo', JSON.stringify(updatedUserInfo));
            })
            .catch(err => {
                console.error("Error updating profile:", err);
                onShowMessage('Có lỗi xảy ra khi cập nhật!', 'error');
            });
    };

    if (loading) {
        return <div className="p-10 text-center"><i className="fa-solid fa-spinner fa-spin text-3xl text-red-400"></i></div>;
    }

    return (
        <div id="view-profile" className="user-view active w-full">
            <div className="bg-white border border-gray-100 rounded-3xl shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow p-6 sm:p-10">
                <h2 className="text-2xl sm:text-3xl font-black uppercase text-tech-dark mb-2">Hồ sơ của tôi</h2>
                <p className="font-bold text-gray-500 mb-8 pb-6 border-b-2 border-gray-100">Quản lý thông tin hồ sơ để bảo mật tài khoản</p>

                <form className="space-y-6 max-w-2xl" onSubmit={handleSubmit}>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="sm:col-span-1">
                            <label className="block font-black text-gray-500 text-sm mb-2 uppercase tracking-wider">Họ</label>
                            <input 
                                type="text" 
                                value={firstName} 
                                onChange={(e) => setFirstName(e.target.value)}
                                className="neo-input w-full px-4 py-3 border border-gray-100 rounded-xl bg-gray-50 outline-none font-bold text-tech-dark transition-all focus:bg-white" 
                            />
                        </div>
                        <div className="sm:col-span-1">
                            <label className="block font-black text-gray-500 text-sm mb-2 uppercase tracking-wider">Tên</label>
                            <input 
                                type="text" 
                                value={lastName} 
                                onChange={(e) => setLastName(e.target.value)}
                                className="neo-input w-full px-4 py-3 border border-gray-100 rounded-xl bg-gray-50 outline-none font-bold text-tech-dark transition-all focus:bg-white" 
                            />
                        </div>
                        <div>
                            <label className="block font-black text-gray-500 text-sm mb-2 uppercase tracking-wider">Số điện thoại</label>
                            <input 
                                type="tel" 
                                value={phone} 
                                onChange={(e) => setPhone(e.target.value)}
                                className="neo-input w-full px-4 py-3 border border-gray-100 rounded-xl bg-gray-50 outline-none font-bold text-tech-dark transition-all focus:bg-white" 
                            />
                        </div>
                        <div>
                            <label className="block font-black text-gray-500 text-sm mb-2 uppercase tracking-wider">Số nhà</label>
                            <input 
                                type="text" 
                                value={streetNumber} 
                                onChange={(e) => setStreetNumber(e.target.value)}
                                className="neo-input w-full px-4 py-3 border border-gray-100 rounded-xl bg-gray-50 outline-none font-bold text-tech-dark transition-all focus:bg-white" 
                            />
                        </div>
                        <div className="sm:col-span-2">
                            <label className="block font-black text-gray-500 text-sm mb-2 uppercase tracking-wider">Tên đường</label>
                            <input 
                                type="text" 
                                value={street} 
                                onChange={(e) => setStreet(e.target.value)}
                                className="neo-input w-full px-4 py-3 border border-gray-100 rounded-xl bg-gray-50 outline-none font-bold text-tech-dark transition-all focus:bg-white" 
                            />
                        </div>
                        <div className="sm:col-span-1">
                            <label className="block font-black text-gray-500 text-sm mb-2 uppercase tracking-wider">Thành phố/Tỉnh</label>
                            <input 
                                type="text" 
                                value={locality} 
                                onChange={(e) => setLocality(e.target.value)}
                                className="neo-input w-full px-4 py-3 border border-gray-100 rounded-xl bg-gray-50 outline-none font-bold text-tech-dark transition-all focus:bg-white" 
                            />
                        </div>
                        <div className="sm:col-span-1">
                            <label className="block font-black text-gray-500 text-sm mb-2 uppercase tracking-wider">Quốc gia</label>
                            <input 
                                type="text" 
                                value={country} 
                                onChange={(e) => setCountry(e.target.value)}
                                className="neo-input w-full px-4 py-3 border border-gray-100 rounded-xl bg-gray-50 outline-none font-bold text-tech-dark transition-all focus:bg-white" 
                            />
                        </div>
                        <div className="sm:col-span-2">
                            <label className="block font-black text-gray-500 text-sm mb-2 uppercase tracking-wider">Email</label>
                            <div className="flex border border-gray-100 rounded-xl overflow-hidden bg-gray-50 transition-all focus-within:border-tech-dark focus-within:shadow-[4px_4px_0px_0px_#0f172a] focus-within:-translate-y-0.5 focus-within:-translate-x-0.5">
                                <input 
                                    type="email" 
                                    value={email} 
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full px-4 py-3 bg-transparent outline-none font-bold text-gray-500 cursor-not-allowed" 
                                    disabled 
                                />
                                <button type="button" className="bg-gray-200 px-4 font-black text-gray-400 border-l-2 border-gray-200 cursor-not-allowed" disabled>Đã khóa</button>
                            </div>
                        </div>
                    </div>

                    <div className="pt-6 border-t-2 border-gray-100 mt-8">
                        <button type="submit" className="bg-red-400 text-white px-8 py-3.5 rounded-xl font-black uppercase tracking-widest text-lg shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow border border-gray-100 hover:bg-red-500 transition-all active:scale-95 transition-transform duration-200 w-full sm:w-auto cursor-pointer">
                            Lưu Thay Đổi
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ProfileDetails;
