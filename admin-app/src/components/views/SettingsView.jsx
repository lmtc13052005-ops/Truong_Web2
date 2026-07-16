const SettingsView = () => {
    return (
        <div className="max-w-4xl mx-auto animate-[fadeIn_0.3s_ease-in-out]">
            <div className="bg-white border border-gray-100 rounded-xl shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow p-6 mb-8">
                <h2 className="text-2xl font-black uppercase text-tech-dark border-b-2 border-tech-dark pb-4 mb-6">Thông tin cửa hàng</h2>
                
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block font-bold mb-2">Tên cửa hàng</label>
                            <input type="text" defaultValue="RedStore" className="w-full px-4 py-3 border border-gray-100 rounded-xl bg-gray-50 focus:bg-white focus:outline-none shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow font-semibold" />
                        </div>
                        <div>
                            <label className="block font-bold mb-2">Số điện thoại Hotline</label>
                            <input type="text" defaultValue="1900 1234" className="w-full px-4 py-3 border border-gray-100 rounded-xl bg-gray-50 focus:bg-white focus:outline-none shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow font-semibold" />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block font-bold mb-2">Địa chỉ</label>
                            <input type="text" defaultValue="123 Đường Công Nghệ, Quận 1, TP. HCM" className="w-full px-4 py-3 border border-gray-100 rounded-xl bg-gray-50 focus:bg-white focus:outline-none shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow font-semibold" />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block font-bold mb-2">Thông báo nổi bật (Header Bar)</label>
                            <textarea rows="2" className="w-full px-4 py-3 border border-gray-100 rounded-xl bg-gray-50 focus:bg-white focus:outline-none shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow font-semibold" defaultValue="🔥 Siêu Sale Mùa Hè 2026 - Giảm giá lên đến 50%"></textarea>
                        </div>
                    </div>
                    <div className="pt-4 border-t-2 border-gray-200">
                        <button type="submit" className="bg-red-400 text-white px-8 py-3 rounded-xl font-bold shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow border-none hover:bg-red-500 text-lg cursor-pointer">
                            <i className="fa-solid fa-floppy-disk mr-2"></i> Lưu thay đổi
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default SettingsView;
