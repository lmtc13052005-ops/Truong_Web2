import React, { useState, useEffect } from 'react';

const AddAdminModal = ({ isOpen, onClose, admin, onSave }) => {
    const [isVisible, setIsVisible] = useState(false);
    const [isRendered, setIsRendered] = useState(false);

    const [formData, setFormData] = useState({
        userName: '',
        userPassword: '',
        firstName: '',
        lastName: '',
        email: '',
        phoneNumber: '',
        role: 'ADMIN',
        avatarBase64: ''
    });

    useEffect(() => {
        if (isOpen) {
            setIsRendered(true);
            requestAnimationFrame(() => {
                requestAnimationFrame(() => setIsVisible(true));
            });
            
            if (admin) {
                setFormData({
                    userName: admin.userName || '',
                    userPassword: '',
                    firstName: admin.userDetails?.firstName || '',
                    lastName: admin.userDetails?.lastName || '',
                    email: admin.userDetails?.email || '',
                    phoneNumber: admin.userDetails?.phoneNumber || '',
                    role: admin.role?.roleName || 'ADMIN',
                    avatarBase64: admin.userDetails?.avatarBase64 || ''
                });
            } else {
                setFormData({
                    userName: '',
                    userPassword: '',
                    firstName: '',
                    lastName: '',
                    email: '',
                    phoneNumber: '',
                    role: 'ADMIN',
                    avatarBase64: ''
                });
            }
        } else {
            setIsVisible(false);
            const timer = setTimeout(() => setIsRendered(false), 300);
            return () => clearTimeout(timer);
        }
    }, [isOpen, admin]);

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
            role: { roleName: formData.role },
            userDetails: {
                firstName: formData.firstName,
                lastName: formData.lastName,
                email: formData.email,
                phoneNumber: formData.phoneNumber,
                avatarBase64: formData.avatarBase64
            }
        };

        if (admin) {
            if (!payload.userPassword) {
                delete payload.userPassword;
            }
            onSave(admin.id, payload);
        } else {
            onSave(null, payload);
        }
    };

    if (!isRendered) return null;

    return (
        <div className={`fixed inset-0 modal-overlay z-50 flex items-center justify-center p-4 transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <div className={`bg-white w-full max-w-4xl rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow flex flex-col md:flex-row transition-transform duration-300 overflow-hidden ${isVisible ? 'scale-100' : 'scale-95'}`}>
                
                {/* Left Banner (Illustration) */}
                <div className="md:w-2/5 bg-tech-danger p-8 text-white flex flex-col justify-center items-center border-b-2 md:border-b-0 md:border-r-2 border-tech-dark relative overflow-hidden hidden md:flex">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full mix-blend-overlay filter blur-[40px] opacity-20"></div>
                    
                    {/* Avatar Upload Preview */}
                    <div className="relative group w-32 h-32 mb-6">
                        <div className="w-full h-full rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow flex items-center justify-center overflow-hidden bg-white text-tech-danger transform -rotate-6 transition-transform group-hover:rotate-0">
                            {formData.avatarBase64 ? (
                                <img src={formData.avatarBase64} alt="Avatar" className="w-full h-full object-cover" />
                            ) : (
                                <i className="fa-solid fa-user-astronaut text-6xl"></i>
                            )}
                        </div>
                        <label className="absolute -bottom-2 -right-2 w-10 h-10 bg-tech-dark text-white rounded-xl flex items-center justify-center cursor-pointer shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow hover:scale-110 transition-transform border-2 border-white">
                            <i className="fa-solid fa-camera text-sm"></i>
                            <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                        </label>
                    </div>

                    <h3 className="text-3xl font-black uppercase text-center mb-2 tracking-tight">{admin ? 'Sửa Nhân Sự' : 'Thêm Nhân Sự'}</h3>
                    <p className="text-sm font-bold opacity-90 text-center px-4 leading-relaxed">Cấp quyền truy cập hệ thống quản trị RedStore. Hãy chắc chắn phân quyền đúng vai trò.</p>
                </div>

                {/* Right Form Content */}
                <div className="md:w-3/5 p-6 sm:p-8 flex flex-col max-h-[90vh] overflow-y-auto custom-scrollbar bg-white">
                    <div className="flex justify-between items-center mb-6 md:hidden">
                        <h3 className="text-2xl font-black uppercase text-tech-dark">{admin ? 'Sửa Nhân Sự' : 'Thêm Nhân Sự'}</h3>
                        <button type="button" onClick={onClose} className="w-8 h-8 rounded-lg border border-gray-100 bg-gray-100 flex items-center justify-center shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow active:scale-95 transition-transform duration-200"><i className="fa-solid fa-xmark"></i></button>
                    </div>

                    <form className="space-y-5 flex-1" onSubmit={handleSubmit}>
                        {/* Mobile Avatar Upload */}
                        <div className="flex justify-center mb-6 md:hidden">
                            <div className="relative group w-24 h-24">
                                <div className="w-full h-full rounded-full border-4 border-gray-100 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow overflow-hidden bg-gray-50 flex items-center justify-center">
                                    {formData.avatarBase64 ? (
                                        <img src={formData.avatarBase64} alt="Avatar" className="w-full h-full object-cover" />
                                    ) : (
                                        <i className="fa-solid fa-user text-3xl text-gray-300"></i>
                                    )}
                                </div>
                                <label className="absolute bottom-0 right-0 w-8 h-8 bg-tech-danger text-white rounded-full flex items-center justify-center cursor-pointer shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow hover:scale-110 transition-transform border-2 border-white">
                                    <i className="fa-solid fa-camera text-sm"></i>
                                    <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                                </label>
                            </div>
                        </div>

                        <div>
                            <label className="block font-black text-gray-500 text-xs mb-2 uppercase tracking-wider">Thông tin đăng nhập *</label>
                            <div className="space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="relative input-focus border border-gray-100 rounded-xl transition-all">
                                        <i className="fa-solid fa-user-lock absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                                        <input type="text" name="userName" value={formData.userName} onChange={handleChange} placeholder="Tên đăng nhập..." className="w-full pl-11 pr-4 py-3.5 bg-transparent outline-none font-bold text-tech-dark" required />
                                    </div>
                                    <div className="relative input-focus border border-gray-100 rounded-xl transition-all">
                                        <i className="fa-solid fa-key absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                                        <input type="password" name="userPassword" value={formData.userPassword} onChange={handleChange} placeholder={`Mật khẩu${admin ? ' (bỏ trống nếu giữ nguyên)' : ''}`} className="w-full pl-11 pr-4 py-3.5 bg-transparent outline-none font-bold text-tech-dark" required={!admin} />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block font-black text-gray-500 text-xs mb-2 uppercase tracking-wider">Thông tin cá nhân *</label>
                            <div className="space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="relative input-focus border border-gray-100 rounded-xl transition-all">
                                        <i className="fa-solid fa-user absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                                        <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="Họ..." className="w-full pl-11 pr-4 py-3.5 bg-transparent outline-none font-bold text-tech-dark" required />
                                    </div>
                                    <div className="relative input-focus border border-gray-100 rounded-xl transition-all">
                                        <i className="fa-solid fa-user absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                                        <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Tên..." className="w-full pl-11 pr-4 py-3.5 bg-transparent outline-none font-bold text-tech-dark" required />
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="relative input-focus border border-gray-100 rounded-xl transition-all">
                                        <i className="fa-solid fa-envelope absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                                        <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email công ty" className="w-full pl-11 pr-4 py-3.5 bg-transparent outline-none font-bold text-tech-dark" required />
                                    </div>
                                    <div className="relative input-focus border border-gray-100 rounded-xl transition-all">
                                        <i className="fa-solid fa-phone absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                                        <input type="tel" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} placeholder="Số điện thoại" className="w-full pl-11 pr-4 py-3.5 bg-transparent outline-none font-bold text-tech-dark" required />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="pt-2">
                            <label className="block font-black text-gray-500 text-xs mb-3 uppercase tracking-wider">Chọn Vai trò / Phân quyền *</label>
                            <div className="space-y-3">
                                {/* Role Option 1 */}
                                <label className="cursor-pointer relative block group">
                                    <input type="radio" name="role" value="ROLE_ADMIN" checked={formData.role === 'ROLE_ADMIN'} onChange={handleChange} className="peer hidden" />
                                    <div className="p-4 border border-gray-100 rounded-xl bg-white peer-checked:border-tech-danger peer-checked:bg-red-50 group-hover:border-gray-300 transition-all flex items-start gap-4">
                                        <div className="w-6 h-6 rounded-full border border-gray-100 peer-checked:border-tech-danger peer-checked:border-[6px] transition-all flex-shrink-0 mt-0.5"></div>
                                        <div>
                                            <h4 className="font-black text-tech-dark text-sm mb-0.5">Super Admin</h4>
                                            <p className="text-xs font-bold text-gray-500">Toàn quyền truy cập, chỉnh sửa cấu hình hệ thống và nhân sự.</p>
                                        </div>
                                        <div className="hidden peer-checked:block absolute right-4 top-4 text-tech-danger text-lg"><i className="fa-solid fa-shield-halved"></i></div>
                                    </div>
                                </label>
                                
                                {/* Role Option 2 */}
                                <label className="cursor-pointer relative block group">
                                    <input type="radio" name="role" value="ROLE_SALES" checked={formData.role === 'ROLE_SALES'} onChange={handleChange} className="peer hidden" />
                                    <div className="p-4 border border-gray-100 rounded-xl bg-white peer-checked:border-tech-success peer-checked:bg-emerald-50 group-hover:border-gray-300 transition-all flex items-start gap-4">
                                        <div className="w-6 h-6 rounded-full border border-gray-100 peer-checked:border-tech-success peer-checked:border-[6px] transition-all flex-shrink-0 mt-0.5"></div>
                                        <div>
                                            <h4 className="font-black text-tech-dark text-sm mb-0.5">Sales Manager</h4>
                                            <p className="text-xs font-bold text-gray-500">Quản lý Đơn hàng, Sản phẩm, Tồn kho và Khách hàng.</p>
                                        </div>
                                        <div className="hidden peer-checked:block absolute right-4 top-4 text-tech-success text-lg"><i className="fa-solid fa-chart-pie"></i></div>
                                    </div>
                                </label>

                                {/* Role Option 3 */}
                                <label className="cursor-pointer relative block group">
                                    <input type="radio" name="role" value="ROLE_EDITOR" checked={formData.role === 'ROLE_EDITOR'} onChange={handleChange} className="peer hidden" />
                                    <div className="p-4 border border-gray-100 rounded-xl bg-white peer-checked:border-tech-accent peer-checked:bg-purple-50 group-hover:border-gray-300 transition-all flex items-start gap-4">
                                        <div className="w-6 h-6 rounded-full border border-gray-100 peer-checked:border-tech-accent peer-checked:border-[6px] transition-all flex-shrink-0 mt-0.5"></div>
                                        <div>
                                            <h4 className="font-black text-tech-dark text-sm mb-0.5">Content Editor</h4>
                                            <p className="text-xs font-bold text-gray-500">Viết bài Blog, cập nhật thông tin mô tả sản phẩm và tin tức.</p>
                                        </div>
                                        <div className="hidden peer-checked:block absolute right-4 top-4 text-tech-accent text-lg"><i className="fa-solid fa-pen-nib"></i></div>
                                    </div>
                                </label>
                            </div>
                        </div>

                        <div className="mt-8 flex justify-end gap-3 pt-6 border-t-2 border-gray-100">
                            <button type="button" onClick={onClose} className="px-6 py-3.5 border border-gray-100 text-tech-dark rounded-xl font-black bg-white hover:bg-gray-50 transition-colors shadow-sm hidden md:block active:scale-95 transition-transform duration-200">Hủy bỏ</button>
                            <button type="submit" className="px-6 py-3.5 border border-gray-100 rounded-xl font-black bg-tech-danger text-white shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow hover:bg-red-600 transition-all flex-1 md:flex-none flex justify-center items-center gap-2 active:scale-95 transition-transform duration-200">
                                <i className="fa-solid fa-check"></i> {admin ? 'Lưu thay đổi' : 'Tạo tài khoản'}
                            </button>
                        </div>
                    </form>
                </div>

            </div>
        </div>
    );
};

export default AddAdminModal;
