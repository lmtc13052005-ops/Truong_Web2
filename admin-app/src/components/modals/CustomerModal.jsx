import React, { useState, useEffect } from 'react';

const CustomerModal = ({ isOpen, onClose, customer, onSave }) => {
    const [formData, setFormData] = useState({
        userName: '',
        userPassword: '',
        firstName: '',
        lastName: '',
        email: '',
        phoneNumber: '',
        avatarBase64: '',
        street: '',
        streetNumber: '',
        zipCode: '',
        locality: '',
        country: ''
    });

    useEffect(() => {
        if (customer) {
            setFormData({
                userName: customer.userName || '',
                userPassword: '', // Don't show existing password
                firstName: customer.userDetails?.firstName || '',
                lastName: customer.userDetails?.lastName || '',
                email: customer.userDetails?.email || '',
                phoneNumber: customer.userDetails?.phoneNumber || '',
                avatarBase64: customer.userDetails?.avatarBase64 || '',
                street: customer.userDetails?.street || '',
                streetNumber: customer.userDetails?.streetNumber || '',
                zipCode: customer.userDetails?.zipCode || '',
                locality: customer.userDetails?.locality || '',
                country: customer.userDetails?.country || ''
            });
        } else {
            setFormData({
                userName: '',
                userPassword: '',
                firstName: '',
                lastName: '',
                email: '',
                phoneNumber: '',
                avatarBase64: '',
                street: '',
                streetNumber: '',
                zipCode: '',
                locality: '',
                country: ''
            });
        }
    }, [customer, isOpen]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData(prev => ({ ...prev, avatarBase64: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        const payload = {
            userName: formData.userName,
            userPassword: formData.userPassword,
            userDetails: {
                firstName: formData.firstName,
                lastName: formData.lastName,
                email: formData.email,
                phoneNumber: formData.phoneNumber,
                avatarBase64: formData.avatarBase64,
                street: formData.street,
                streetNumber: formData.streetNumber,
                zipCode: formData.zipCode,
                locality: formData.locality,
                country: formData.country
            }
        };

        if (customer) {
            if (!payload.userPassword) {
                delete payload.userPassword; // Don't update password if empty
            }
            onSave(customer.id, payload);
        } else {
            onSave(null, payload);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 modal-overlay z-50 flex items-center justify-center p-4">
            <div className="bg-white max-w-2xl w-full rounded-2xl border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow flex flex-col max-h-[90vh] animate-[popIn_0.3s_cubic-bezier(0.16,1,0.3,1)]">
                <div className="flex justify-between items-center p-6 border-b-2 border-tech-dark bg-gray-50 rounded-t-xl">
                    <h2 className="text-2xl font-black uppercase tracking-tight text-tech-dark">
                        {customer ? 'Sửa Thành Viên' : 'Thêm Thành Viên Mới'}
                    </h2>
                    <button 
                        onClick={onClose} 
                        className="w-10 h-10 flex items-center justify-center bg-white hover:bg-gray-100 border border-gray-100 rounded-xl shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow transition-colors active:scale-95 transition-transform duration-200"
                    >
                        <i className="fa-solid fa-xmark text-lg"></i>
                    </button>
                </div>

                <div className="p-6 overflow-y-auto custom-scrollbar">
                    <form id="customerForm" onSubmit={handleSubmit} className="space-y-5">
                        {/* Avatar Upload Area */}
                        <div className="flex justify-center mb-6">
                            <div className="relative group w-24 h-24">
                                <div className="w-full h-full rounded-full border-4 border-gray-100 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow overflow-hidden bg-gray-50 flex items-center justify-center">
                                    {formData.avatarBase64 ? (
                                        <img src={formData.avatarBase64} alt="Avatar" className="w-full h-full object-cover" />
                                    ) : (
                                        <i className="fa-solid fa-user text-3xl text-gray-300"></i>
                                    )}
                                </div>
                                <label className="absolute bottom-0 right-0 w-8 h-8 bg-red-400 text-white rounded-full flex items-center justify-center cursor-pointer shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow hover:scale-110 transition-transform">
                                    <i className="fa-solid fa-camera text-sm"></i>
                                    <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                                </label>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label className="block font-black mb-2 uppercase text-sm tracking-widest text-gray-600">Tên Đăng Nhập</label>
                                <input 
                                    type="text" 
                                    name="userName"
                                    value={formData.userName}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-white border border-gray-100 rounded-xl font-bold focus:outline-none focus:ring-4 focus:ring-tech-primary/20 transition-all shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow" 
                                    required 
                                />
                            </div>
                            <div>
                                <label className="block font-black mb-2 uppercase text-sm tracking-widest text-gray-600">
                                    Mật Khẩu {customer && <span className="text-xs text-gray-400 lowercase">(Để trống nếu không đổi)</span>}
                                </label>
                                <input 
                                    type="password" 
                                    name="userPassword"
                                    value={formData.userPassword}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-white border border-gray-100 rounded-xl font-bold focus:outline-none focus:ring-4 focus:ring-tech-primary/20 transition-all shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow" 
                                    required={!customer} 
                                />
                            </div>
                            <div>
                                <label className="block font-black mb-2 uppercase text-sm tracking-widest text-gray-600">Họ</label>
                                <input 
                                    type="text" 
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-white border border-gray-100 rounded-xl font-bold focus:outline-none focus:ring-4 focus:ring-tech-primary/20 transition-all shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow" 
                                    required 
                                />
                            </div>
                            <div>
                                <label className="block font-black mb-2 uppercase text-sm tracking-widest text-gray-600">Tên</label>
                                <input 
                                    type="text" 
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-white border border-gray-100 rounded-xl font-bold focus:outline-none focus:ring-4 focus:ring-tech-primary/20 transition-all shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow" 
                                    required 
                                />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block font-black mb-2 uppercase text-sm tracking-widest text-gray-600">Email</label>
                                <input 
                                    type="email" 
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-white border border-gray-100 rounded-xl font-bold focus:outline-none focus:ring-4 focus:ring-tech-primary/20 transition-all shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow" 
                                    required 
                                />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block font-black mb-2 uppercase text-sm tracking-widest text-gray-600">Số Điện Thoại</label>
                                <input 
                                    type="tel" 
                                    name="phoneNumber"
                                    value={formData.phoneNumber}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-white border border-gray-100 rounded-xl font-bold focus:outline-none focus:ring-4 focus:ring-tech-primary/20 transition-all shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow" 
                                />
                            </div>
                            
                            {/* Address Fields */}
                            <div className="md:col-span-2 mt-4 pt-4 border-t-2 border-gray-100">
                                <h3 className="font-black text-tech-dark mb-4 text-lg">ĐỊA CHỈ (Tùy chọn)</h3>
                            </div>
                            <div className="md:col-span-2 flex flex-col sm:flex-row gap-5">
                                <div className="w-full sm:w-1/3">
                                    <label className="block font-black mb-2 uppercase text-sm tracking-widest text-gray-600">Số nhà</label>
                                    <input type="text" name="streetNumber" value={formData.streetNumber} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-gray-100 rounded-xl font-bold focus:outline-none focus:ring-4 focus:ring-tech-primary/20 transition-all shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow" />
                                </div>
                                <div className="w-full sm:w-2/3">
                                    <label className="block font-black mb-2 uppercase text-sm tracking-widest text-gray-600">Tên Đường</label>
                                    <input type="text" name="street" value={formData.street} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-gray-100 rounded-xl font-bold focus:outline-none focus:ring-4 focus:ring-tech-primary/20 transition-all shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow" />
                                </div>
                            </div>
                            <div>
                                <label className="block font-black mb-2 uppercase text-sm tracking-widest text-gray-600">Thành phố/Tỉnh</label>
                                <input type="text" name="locality" value={formData.locality} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-gray-100 rounded-xl font-bold focus:outline-none focus:ring-4 focus:ring-tech-primary/20 transition-all shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow" />
                            </div>
                            <div>
                                <label className="block font-black mb-2 uppercase text-sm tracking-widest text-gray-600">Quốc gia</label>
                                <input type="text" name="country" value={formData.country} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-gray-100 rounded-xl font-bold focus:outline-none focus:ring-4 focus:ring-tech-primary/20 transition-all shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow" />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block font-black mb-2 uppercase text-sm tracking-widest text-gray-600">Mã bưu điện (Zip Code)</label>
                                <input type="text" name="zipCode" value={formData.zipCode} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-gray-100 rounded-xl font-bold focus:outline-none focus:ring-4 focus:ring-tech-primary/20 transition-all shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow" />
                            </div>
                        </div>
                    </form>
                </div>

                <div className="p-6 border-t-2 border-tech-dark bg-gray-50 rounded-b-xl flex justify-end gap-4">
                    <button 
                        onClick={onClose} 
                        className="px-6 py-3 bg-white text-tech-dark border border-gray-100 rounded-xl font-black uppercase hover:bg-gray-100 transition-colors shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow active:scale-95 transition-transform duration-200"
                    >
                        Hủy
                    </button>
                    <button 
                        type="submit" 
                        form="customerForm"
                        className="px-6 py-3 bg-tech-success text-white border border-gray-100 rounded-xl font-black uppercase hover:bg-green-600 transition-colors shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow active:scale-95 transition-transform duration-200 flex items-center gap-2"
                    >
                        <i className="fa-solid fa-save"></i> Lưu Dữ Liệu
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CustomerModal;
