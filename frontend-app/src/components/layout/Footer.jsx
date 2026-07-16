const Footer = () => {
    return (
        <footer className="bg-white border-t-2 border-tech-dark pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    
                    {/* Brand */}
                    <div>
                        <a href="#" className="flex items-center gap-2 mb-6">
                            <div className="w-10 h-10 bg-red-400 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow flex items-center justify-center rounded-lg text-white">
                                <i className="fa-solid fa-fire text-xl"></i>
                            </div>
                            <span className="font-black text-2xl tracking-tight uppercase text-tech-dark">Red<span className="text-red-400">Store</span></span>
                        </a>
                        <p className="text-gray-600 font-medium mb-6">
                            Hệ thống bán lẻ thiết bị điện tử, điện thoại, máy tính chính hãng giá tốt nhất thị trường.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-tech-dark hover:bg-red-400 hover:text-white hover:border-red-400 transition-colors shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow"><i className="fa-brands fa-facebook-f"></i></a>
                            <a href="#" className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-tech-dark hover:bg-tech-accent hover:text-white hover:border-tech-accent transition-colors shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow"><i className="fa-brands fa-tiktok"></i></a>
                            <a href="#" className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-tech-dark hover:bg-tech-danger hover:text-white hover:border-tech-danger transition-colors shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow"><i className="fa-brands fa-youtube"></i></a>
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="font-black text-lg text-tech-dark uppercase mb-6 border-l-4 border-red-400 pl-3">Chính sách</h4>
                        <ul className="space-y-3 font-semibold text-gray-600">
                            <li><a href="#" className="hover:text-red-400 transition-colors">Chính sách bảo hành</a></li>
                            <li><a href="#" className="hover:text-red-400 transition-colors">Chính sách đổi trả</a></li>
                            <li><a href="#" className="hover:text-red-400 transition-colors">Chính sách vận chuyển</a></li>
                            <li><a href="#" className="hover:text-red-400 transition-colors">Chính sách bảo mật</a></li>
                        </ul>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="font-black text-lg text-tech-dark uppercase mb-6 border-l-4 border-tech-accent pl-3">Danh mục</h4>
                        <ul className="space-y-3 font-semibold text-gray-600">
                            <li><a href="#" className="hover:text-red-400 transition-colors">Điện thoại di động</a></li>
                            <li><a href="#" className="hover:text-red-400 transition-colors">Laptop & Máy tính</a></li>
                            <li><a href="#" className="hover:text-red-400 transition-colors">Âm thanh & Phụ kiện</a></li>
                            <li><a href="#" className="hover:text-red-400 transition-colors">Đồng hồ thông minh</a></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="font-black text-lg text-tech-dark uppercase mb-6 border-l-4 border-tech-warning pl-3">Đăng ký nhận tin</h4>
                        <p className="text-gray-600 font-medium mb-4">Nhận ngay mã giảm giá 10% cho đơn hàng đầu tiên của bạn.</p>
                        <form className="flex flex-col gap-3">
                            <input type="email" placeholder="Nhập email của bạn..." className="px-4 py-3 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-tech-primary shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow font-medium" />
                            <button type="submit" className="bg-tech-dark text-white px-4 py-3 rounded-xl font-bold hover:bg-red-400 transition-colors shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow border-none active:translate-y-1 active:translate-x-1 active:shadow-none">
                                Đăng ký
                            </button>
                        </form>
                    </div>
                </div>
                
                <div className="border-t-2 border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 font-semibold text-sm">
                    <p>&copy; 2026 RedStore. Đã đăng ký bản quyền.</p>
                    <div className="flex items-center gap-4 mt-4 md:mt-0">
                        <i className="fa-brands fa-cc-visa text-2xl"></i>
                        <i className="fa-brands fa-cc-mastercard text-2xl"></i>
                        <i className="fa-brands fa-cc-paypal text-2xl"></i>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
