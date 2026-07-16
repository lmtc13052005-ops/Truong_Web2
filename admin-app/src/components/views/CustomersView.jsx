import React, { useState, useEffect } from 'react';
import axios from '../../utils/axiosConfig';
import CustomerModal from '../modals/CustomerModal';

const CustomersView = () => {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    // Modal states
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCustomer, setEditingCustomer] = useState(null);
    const [isDeleting, setIsDeleting] = useState(null); // stores id of customer being deleted

    const API_URL = 'http://localhost:8900/api/accounts/users';

    const fetchCustomers = async () => {
        try {
            setLoading(true);
            const response = await axios.get(API_URL);
            // Lọc bỏ các tài khoản Admin (chứa chữ 'admin' trong username hoặc có role Admin)
            const customerUsers = response.data.filter(user => 
                !user.userName.toLowerCase().includes('admin') &&
                user.role?.roleName !== 'ADMIN'
            );
            setCustomers(customerUsers);
            setError(null);
        } catch (err) {
            console.error('Error fetching customers:', err);
            setError('Không thể tải dữ liệu khách hàng. Vui lòng kiểm tra kết nối.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCustomers();
    }, []);

    const handleAddClick = () => {
        setEditingCustomer(null);
        setIsModalOpen(true);
    };

    const handleEditClick = (customer) => {
        setEditingCustomer(customer);
        setIsModalOpen(true);
    };

    const handleDeleteClick = async (id) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa thành viên này? Hành động này không thể hoàn tác.')) {
            try {
                setIsDeleting(id);
                await axios.delete(`${API_URL}/${id}`);
                setCustomers(customers.filter(c => c.id !== id));
            } catch (err) {
                console.error('Error deleting customer:', err);
                alert('Có lỗi xảy ra khi xóa thành viên.');
            } finally {
                setIsDeleting(null);
            }
        }
    };

    const handleSaveCustomer = async (id, payload) => {
        try {
            if (id) {
                // Update
                await axios.put(`${API_URL}/${id}`, payload);
            } else {
                // Create
                await axios.post(API_URL, payload);
            }
            setIsModalOpen(false);
            fetchCustomers(); // Refresh list
        } catch (err) {
            console.error('Error saving customer:', err);
            alert('Có lỗi xảy ra khi lưu thông tin thành viên.');
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <i className="fa-solid fa-circle-notch fa-spin text-4xl text-red-400"></i>
            </div>
        );
    }

    return (
        <div className="animate-[fadeIn_0.3s_ease-in-out]">
            {/* Header Actions */}
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-black text-tech-dark uppercase tracking-tight">Thành Viên</h1>
                <button 
                    onClick={handleAddClick}
                    className="bg-tech-success text-white px-5 py-2.5 rounded-xl font-black uppercase flex items-center gap-2 border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow hover:bg-green-600 transition-all active:scale-95 transition-transform duration-200"
                >
                    <i className="fa-solid fa-plus"></i> Thêm Mới
                </button>
            </div>

            {error && (
                <div className="bg-red-100 border-2 border-tech-danger text-tech-danger p-4 rounded-xl mb-6 font-bold flex items-center gap-2 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow">
                    <i className="fa-solid fa-circle-exclamation"></i> {error}
                </div>
            )}

            {/* Customers Table */}
            <div className="bg-white border border-gray-100 rounded-xl shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-tech-dark text-white uppercase text-sm tracking-widest border-b-2 border-tech-dark">
                                <th className="p-4 font-black w-16 text-center border-r-2 border-gray-700">ID</th>
                                <th className="p-4 font-black border-r-2 border-gray-700">Tài Khoản</th>
                                <th className="p-4 font-black border-r-2 border-gray-700">Họ & Tên</th>
                                <th className="p-4 font-black border-r-2 border-gray-700">Email</th>
                                <th className="p-4 font-black border-r-2 border-gray-700">SĐT</th>
                                <th className="p-4 font-black w-32 text-center">Thao Tác</th>
                            </tr>
                        </thead>
                        <tbody>
                            {customers.length > 0 ? customers.map(customer => (
                                <tr key={customer.id} className="border-b-2 border-gray-200 hover:bg-blue-50/50 transition-colors">
                                    <td className="p-4 font-black text-center text-gray-500 border-r-2 border-gray-200">#{customer.id}</td>
                                    <td className="p-4 border-r-2 border-gray-200">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-red-400 font-black flex-shrink-0 overflow-hidden">
                                                {customer.userDetails?.avatarBase64 ? (
                                                    <img src={customer.userDetails.avatarBase64} alt={customer.userName} className="w-full h-full object-cover" />
                                                ) : (
                                                    customer.userName.charAt(0).toUpperCase()
                                                )}
                                            </div>
                                            <div>
                                                <p className="font-bold text-tech-dark">{customer.userName}</p>
                                                {customer.active === 1 ? (
                                                    <span className="text-xs font-black text-tech-success bg-green-100 px-2 py-0.5 rounded border border-tech-success">Hoạt động</span>
                                                ) : (
                                                    <span className="text-xs font-black text-gray-500 bg-gray-200 px-2 py-0.5 rounded border border-gray-400">Đã khóa</span>
                                                )}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4 font-bold text-gray-700 border-r-2 border-gray-200">
                                        {customer.userDetails?.firstName} {customer.userDetails?.lastName}
                                    </td>
                                    <td className="p-4 font-bold text-gray-600 border-r-2 border-gray-200">
                                        {customer.userDetails?.email || 'N/A'}
                                    </td>
                                    <td className="p-4 font-bold text-gray-600 border-r-2 border-gray-200">
                                        {customer.userDetails?.phoneNumber || 'N/A'}
                                    </td>
                                    <td className="p-4 text-center">
                                        <div className="flex items-center justify-center gap-2">
                                            <button 
                                                onClick={() => handleEditClick(customer)}
                                                className="w-8 h-8 bg-tech-warning text-white rounded border border-gray-100 flex items-center justify-center hover:bg-yellow-500 transition-colors shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow active:scale-95 transition-transform duration-200"
                                                title="Sửa"
                                            >
                                                <i className="fa-solid fa-pen"></i>
                                            </button>
                                            <button 
                                                onClick={() => handleDeleteClick(customer.id)}
                                                disabled={isDeleting === customer.id}
                                                className={`w-8 h-8 bg-tech-danger text-white rounded border border-gray-100 flex items-center justify-center hover:bg-red-600 transition-colors shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow active:scale-95 transition-transform duration-200 ${isDeleting === customer.id ? 'opacity-50 cursor-not-allowed' : ''}`}
                                                title="Xóa"
                                            >
                                                <i className={`fa-solid ${isDeleting === customer.id ? 'fa-circle-notch fa-spin' : 'fa-trash'}`}></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="6" className="p-12 text-center text-gray-500 font-bold">
                                        Chưa có thành viên nào trong hệ thống.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <CustomerModal 
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                customer={editingCustomer}
                onSave={handleSaveCustomer}
            />
        </div>
    );
};

export default CustomersView;
