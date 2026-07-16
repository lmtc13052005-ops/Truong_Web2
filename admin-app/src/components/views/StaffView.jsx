import React, { useState, useEffect } from 'react';
import axios from '../../utils/axiosConfig';
import AddAdminModal from '../modals/AddAdminModal';

const StaffView = () => {
    const [staffList, setStaffList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [editingAdmin, setEditingAdmin] = useState(null);
    const [isDeleting, setIsDeleting] = useState(null);

    const API_URL = 'http://localhost:8900/api/accounts/users';

    const fetchStaff = async () => {
        try {
            setLoading(true);
            const response = await axios.get(API_URL);
            // Lọc ra các tài khoản Admin (chứa chữ 'admin' trong username hoặc có role Admin/Sales/Editor)
            const admins = response.data.filter(user => 
                user.userName.toLowerCase().includes('admin') ||
                ['ADMIN', 'SALES', 'EDITOR', 'ROLE_ADMIN', 'ROLE_SALES', 'ROLE_EDITOR'].includes(user.role?.roleName)
            );
            setStaffList(admins);
            setError(null);
        } catch (err) {
            console.error('Error fetching staff:', err);
            setError('Không thể tải dữ liệu nhân sự. Vui lòng kiểm tra kết nối.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStaff();
    }, []);

    const handleAddClick = () => {
        setEditingAdmin(null);
        setIsAddModalOpen(true);
    };

    const handleEditClick = (admin) => {
        setEditingAdmin(admin);
        setIsAddModalOpen(true);
    };

    const handleDeleteClick = async (id) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa tài khoản này? Hành động này không thể hoàn tác.')) {
            try {
                setIsDeleting(id);
                await axios.delete(`${API_URL}/${id}`);
                setStaffList(staffList.filter(s => s.id !== id));
            } catch (err) {
                console.error('Error deleting staff:', err);
                alert('Có lỗi xảy ra khi xóa tài khoản.');
            } finally {
                setIsDeleting(null);
            }
        }
    };

    const handleSaveAdmin = async (id, payload) => {
        try {
            if (id) {
                await axios.put(`${API_URL}/${id}`, payload);
            } else {
                await axios.post(API_URL, payload);
            }
            setIsAddModalOpen(false);
            fetchStaff();
        } catch (err) {
            console.error('Error saving admin:', err);
            if (err.response && err.response.status === 409) {
                alert('Lỗi: Tên đăng nhập hoặc Email đã tồn tại trong hệ thống!');
            } else {
                alert('Có lỗi xảy ra khi lưu thông tin nhân sự.');
            }
        }
    };

    // Helper function to get role UI details
    const getRoleDetails = (roleName) => {
        switch (roleName) {
            case 'ADMIN':
            case 'ROLE_ADMIN':
                return {
                    title: 'Super Admin',
                    icon: 'fa-crown',
                    gradient: 'from-red-500 to-tech-danger',
                    badgeBg: 'bg-red-50',
                    badgeText: 'text-tech-danger',
                    badgeBorder: 'border-red-200',
                    avatarBg: 'bg-red-100 text-tech-danger',
                    status: { text: 'Đang Online', color: 'text-green-300', dot: true, bg: 'bg-white/20' }
                };
            case 'SALES':
            case 'ROLE_SALES':
                return {
                    title: 'Sales Manager',
                    icon: 'fa-chart-line',
                    gradient: 'from-emerald-400 to-tech-success',
                    badgeBg: 'bg-emerald-50',
                    badgeText: 'text-tech-success',
                    badgeBorder: 'border-emerald-200',
                    avatarBg: 'bg-emerald-100 text-tech-success',
                    status: { text: 'Offline 2h trước', color: 'text-white', dot: false, bg: 'bg-gray-900/40' }
                };
            case 'EDITOR':
            case 'ROLE_EDITOR':
                return {
                    title: 'Content Editor',
                    icon: 'fa-pen-nib',
                    gradient: 'from-purple-500 to-tech-accent',
                    badgeBg: 'bg-purple-50',
                    badgeText: 'text-tech-accent',
                    badgeBorder: 'border-purple-200',
                    avatarBg: 'bg-purple-100 text-tech-accent',
                    status: null
                };
            default:
                return {
                    title: 'Admin',
                    icon: 'fa-shield-halved',
                    gradient: 'from-gray-500 to-gray-700',
                    badgeBg: 'bg-gray-50',
                    badgeText: 'text-gray-600',
                    badgeBorder: 'border-gray-200',
                    avatarBg: 'bg-gray-100 text-gray-500',
                    status: null
                };
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-full">
                <i className="fa-solid fa-circle-notch fa-spin text-4xl text-red-400"></i>
            </div>
        );
    }

    return (
        <div className="animate-[fadeIn_0.3s_ease-in-out] h-full overflow-y-auto pr-2 custom-scrollbar">
            
            {/* Header Area */}
            <div className="bg-tech-dark rounded-3xl shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow p-8 mb-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-red-400 rounded-full mix-blend-screen filter blur-[80px] opacity-30 -translate-y-1/2 translate-x-1/4"></div>
                <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                        <h2 className="text-3xl font-black uppercase text-white mb-2 tracking-tight">Đội ngũ Quản trị</h2>
                        <p className="text-gray-400 font-bold text-sm max-w-md">Quản lý và cấp quyền truy cập hệ thống cho nhân sự của RedStore.</p>
                    </div>
                    <div className="flex gap-4 w-full md:w-auto">
                        <div className="relative flex-1 md:w-64 input-focus rounded-xl">
                            <i className="fa-solid fa-search absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                            <input type="text" placeholder="Tìm nhân sự..." className="w-full pl-11 pr-4 py-3 bg-gray-800 border-2 border-gray-700 text-white rounded-xl outline-none focus:border-red-400 font-bold transition-colors" />
                        </div>
                        <button onClick={handleAddClick} className="bg-tech-danger text-white px-6 py-3 rounded-xl font-black shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow border border-gray-100 hover:bg-red-600 transition-all flex items-center gap-2 flex-shrink-0 active:scale-95 transition-transform duration-200">
                            <i className="fa-solid fa-user-plus"></i> <span className="hidden sm:inline">Thêm Admin</span>
                        </button>
                    </div>
                </div>
            </div>

            {error && (
                <div className="bg-red-100 border-2 border-tech-danger text-tech-danger p-4 rounded-xl mb-6 font-bold flex items-center gap-2 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow">
                    <i className="fa-solid fa-circle-exclamation"></i> {error}
                </div>
            )}

            {/* Admin Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {staffList.map(admin => {
                    const roleName = admin.role?.roleName || 'ADMIN';
                    const details = getRoleDetails(roleName);
                    const isSuperAdmin = admin.userName.toLowerCase() === 'admin@techstore.vn'; // Protect master account

                    return (
                        <div key={admin.id} className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow flex flex-col overflow-hidden relative hover:-translate-y-1 transition-transform duration-300">
                            <div className={`h-28 bg-gradient-to-r ${details.gradient} relative`}>
                                {details.status && (
                                    <div className={`absolute top-4 right-4 ${details.status.bg} backdrop-blur-sm px-3 py-1 rounded-lg text-white text-xs font-black border border-white/30 flex items-center gap-1`}>
                                        {details.status.dot && <i className={`fa-solid fa-circle-dot text-[8px] animate-pulse ${details.status.color}`}></i>}
                                        {details.status.text}
                                    </div>
                                )}
                            </div>
                            
                            <div className="px-6 pb-6 flex-1 flex flex-col relative bg-white">
                                <div className="absolute -top-12 left-6">
                                    <div className="w-20 h-20 bg-white rounded-2xl border border-gray-100 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow p-1">
                                        {admin.userDetails?.avatarBase64 ? (
                                            <img src={admin.userDetails.avatarBase64} className="w-full h-full rounded-xl object-cover" alt="Admin" />
                                        ) : (
                                            <div className={`w-full h-full rounded-xl ${details.avatarBg} flex items-center justify-center text-2xl font-black`}>
                                                {admin.userName.substring(0, 2).toUpperCase()}
                                            </div>
                                        )}
                                    </div>
                                </div>
                                
                                <div className="mt-12">
                                    <h3 className="text-xl font-black text-tech-dark leading-tight line-clamp-1">
                                        {admin.userDetails?.firstName ? `${admin.userDetails.firstName} ${admin.userDetails.lastName}` : admin.userName}
                                    </h3>
                                    <p className="text-xs font-bold text-gray-400 mb-3">Mã NV: AD-{admin.id.toString().padStart(3, '0')}</p>
                                    
                                    <span className={`${details.badgeBg} ${details.badgeText} border-2 ${details.badgeBorder} px-3 py-1.5 rounded-lg text-xs font-black inline-block mb-4 shadow-sm`}>
                                        <i className={`fa-solid ${details.icon} mr-1`}></i> {details.title}
                                    </span>
                                    
                                    <div className="space-y-2.5 text-sm font-bold text-gray-600 border-t-2 border-gray-100 pt-4">
                                        <div className="flex items-center gap-3 truncate" title={admin.userDetails?.email || admin.userName}>
                                            <div className="w-8 h-8 flex-shrink-0 rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-400">
                                                <i className="fa-solid fa-envelope"></i>
                                            </div> 
                                            <span className="truncate">{admin.userDetails?.email || admin.userName}</span>
                                        </div>
                                        <div className="flex items-center gap-3 truncate">
                                            <div className="w-8 h-8 flex-shrink-0 rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-400">
                                                <i className="fa-solid fa-phone"></i>
                                            </div> 
                                            {admin.userDetails?.phoneNumber || 'N/A'}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="p-4 bg-gray-50 border-t-2 border-gray-100 flex gap-3">
                                {isSuperAdmin ? (
                                    <button className="flex-1 py-2.5 bg-gray-200 text-gray-400 rounded-xl font-black text-sm border border-gray-100 cursor-not-allowed flex justify-center items-center gap-2" title="Không thể sửa tài khoản root">
                                        <i className="fa-solid fa-lock"></i> Mặc định
                                    </button>
                                ) : (
                                    <>
                                        <button onClick={() => handleEditClick(admin)} className="flex-1 py-2.5 bg-white text-tech-dark hover:text-red-400 hover:border-red-400 rounded-xl font-black text-sm border border-gray-100 shadow-sm transition-colors flex justify-center items-center gap-2 active:scale-95 transition-transform duration-200">
                                            <i className="fa-solid fa-pen"></i> Chỉnh sửa
                                        </button>
                                        <button 
                                            onClick={() => handleDeleteClick(admin.id)}
                                            disabled={isDeleting === admin.id}
                                            className="w-12 h-12 bg-white text-gray-500 hover:text-tech-danger hover:border-tech-danger hover:bg-red-50 rounded-xl font-black text-sm border border-gray-100 shadow-sm transition-colors flex justify-center items-center active:scale-95 transition-transform duration-200" 
                                            title="Khóa tài khoản"
                                        >
                                            <i className={`fa-solid ${isDeleting === admin.id ? 'fa-circle-notch fa-spin' : 'fa-trash'}`}></i>
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    );
                })}
                
                {staffList.length === 0 && !loading && (
                    <div className="col-span-full p-12 text-center border-2 border-dashed border-gray-300 rounded-3xl">
                        <i className="fa-solid fa-users-slash text-4xl text-gray-300 mb-3"></i>
                        <h3 className="text-xl font-black text-gray-400 uppercase">Chưa có nhân sự</h3>
                        <p className="text-gray-400 font-bold mt-1">Hãy thêm admin đầu tiên của bạn.</p>
                    </div>
                )}
            </div>

            <AddAdminModal 
                isOpen={isAddModalOpen} 
                onClose={() => setIsAddModalOpen(false)} 
                admin={editingAdmin}
                onSave={handleSaveAdmin}
            />
        </div>
    );
};

export default StaffView;
