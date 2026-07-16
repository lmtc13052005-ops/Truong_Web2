import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const DashboardView = () => {
    const data = {
        labels: ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'Chủ nhật'],
        datasets: [{
            label: 'Doanh thu (Triệu ₫)',
            data: [45, 59, 80, 81, 56, 120, 124.5],
            backgroundColor: '#0f172a',
            borderColor: '#0f172a',
            borderWidth: 2,
            borderRadius: 4,
            hoverBackgroundColor: '#3b82f6'
        }]
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: '#3b82f6',
                titleFont: { family: 'Inter', size: 14 },
                bodyFont: { family: 'Inter', size: 16, weight: 'bold' },
                padding: 12,
                borderColor: '#0f172a',
                borderWidth: 2
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: { color: '#e2e8f0', drawBorder: false },
                ticks: { font: { family: 'Inter', weight: 'bold' }, color: '#0f172a' }
            },
            x: {
                grid: { display: false, drawBorder: false },
                ticks: { font: { family: 'Inter', weight: 'bold' }, color: '#0f172a' }
            }
        }
    };

    return (
        <div className="space-y-6">
            {/* Color Block Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
                {/* Revenue */}
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow relative overflow-hidden group">
                    <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-red-400 rounded-full opacity-20 group-hover:scale-150 transition-transform duration-500"></div>
                    <div className="flex justify-between items-start mb-4 relative z-10">
                        <div>
                            <p className="text-gray-500 text-sm font-black uppercase tracking-wider mb-1">Doanh thu</p>
                            <h3 className="text-3xl font-black text-tech-dark">124.5M</h3>
                        </div>
                        <div className="w-12 h-12 bg-red-400 rounded-xl border border-gray-100 flex items-center justify-center text-white shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow transform group-hover:rotate-12 transition-transform">
                            <i className="fa-solid fa-wallet text-xl"></i>
                        </div>
                    </div>
                    <div className="relative z-10 flex items-center gap-2">
                        <span className="bg-tech-success text-white px-2 py-1 rounded text-xs font-bold border border-gray-100 flex items-center shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow">
                            <i className="fa-solid fa-arrow-trend-up mr-1"></i> 14.5%
                        </span>
                        <span className="text-xs font-bold text-gray-500">So với tháng trước</span>
                    </div>
                </div>

                {/* Orders */}
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow relative overflow-hidden group">
                    <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-tech-accent rounded-full opacity-20 group-hover:scale-150 transition-transform duration-500"></div>
                    <div className="flex justify-between items-start mb-4 relative z-10">
                        <div>
                            <p className="text-gray-500 text-sm font-black uppercase tracking-wider mb-1">Đơn hàng mới</p>
                            <h3 className="text-3xl font-black text-tech-dark">156</h3>
                        </div>
                        <div className="w-12 h-12 bg-tech-accent rounded-xl border border-gray-100 flex items-center justify-center text-white shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow transform group-hover:-rotate-12 transition-transform">
                            <i className="fa-solid fa-bag-shopping text-xl"></i>
                        </div>
                    </div>
                    <div className="relative z-10 flex items-center gap-2">
                        <span className="bg-tech-success text-white px-2 py-1 rounded text-xs font-bold border border-gray-100 flex items-center shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow">
                            <i className="fa-solid fa-arrow-trend-up mr-1"></i> 5.2%
                        </span>
                        <span className="text-xs font-bold text-gray-500">Đang chờ xử lý: 12</span>
                    </div>
                </div>

                {/* Customers */}
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow relative overflow-hidden group">
                    <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-tech-success rounded-full opacity-20 group-hover:scale-150 transition-transform duration-500"></div>
                    <div className="flex justify-between items-start mb-4 relative z-10">
                        <div>
                            <p className="text-gray-500 text-sm font-black uppercase tracking-wider mb-1">Khách hàng</p>
                            <h3 className="text-3xl font-black text-tech-dark">2,405</h3>
                        </div>
                        <div className="w-12 h-12 bg-tech-success rounded-xl border border-gray-100 flex items-center justify-center text-white shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow transform group-hover:rotate-12 transition-transform">
                            <i className="fa-solid fa-users text-xl"></i>
                        </div>
                    </div>
                    <div className="relative z-10 flex items-center gap-2">
                        <span className="bg-tech-danger text-white px-2 py-1 rounded text-xs font-bold border border-gray-100 flex items-center shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow">
                            <i className="fa-solid fa-arrow-trend-down mr-1"></i> 1.2%
                        </span>
                        <span className="text-xs font-bold text-gray-500">Người dùng mới: 42</span>
                    </div>
                </div>

                {/* Alerts */}
                <div className="bg-tech-danger rounded-2xl p-6 border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow relative overflow-hidden group">
                    <div className="absolute inset-0 opacity-10" style={{ background: 'repeating-linear-gradient(45deg, #000, #000 10px, transparent 10px, transparent 20px)' }}></div>
                    
                    <div className="flex justify-between items-start mb-4 relative z-10">
                        <div>
                            <p className="text-white text-sm font-black uppercase tracking-wider mb-1" style={{ WebkitTextStroke: '0.5px #0f172a' }}>Cảnh báo kho</p>
                            <h3 className="text-3xl font-black text-white" style={{ WebkitTextStroke: '1px #0f172a' }}>8 SẢN PHẨM</h3>
                        </div>
                        <div className="w-12 h-12 bg-white rounded-xl border border-gray-100 flex items-center justify-center text-tech-danger shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow">
                            <i className="fa-solid fa-triangle-exclamation text-xl animate-pulse"></i>
                        </div>
                    </div>
                    <button className="relative z-10 w-full bg-tech-dark text-white px-3 py-2 rounded-lg text-sm font-bold border border-gray-100 flex justify-center items-center shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow hover:bg-gray-800 transition-colors">
                        Nhập hàng ngay <i className="fa-solid fa-arrow-right ml-2"></i>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                {/* Chart */}
                <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow xl:col-span-2 flex flex-col no-hover">
                    <div className="flex justify-between items-center mb-6 border-b-2 border-gray-100 pb-4">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded bg-red-400 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow border border-gray-100 flex items-center justify-center text-white"><i className="fa-solid fa-chart-line"></i></div>
                            <h2 className="text-xl font-black uppercase text-tech-dark">Biểu đồ doanh thu</h2>
                        </div>
                        <select className="border border-gray-100 rounded-xl px-4 py-2 font-bold bg-white hover:bg-gray-50 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow outline-none cursor-pointer text-sm">
                            <option>7 ngày qua</option>
                            <option>Tháng này</option>
                        </select>
                    </div>
                    <div className="relative flex-1 w-full min-h-[300px]">
                        <Bar options={options} data={data} />
                    </div>
                </div>

                {/* Top Products */}
                <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow flex flex-col no-hover">
                    <div className="flex items-center gap-3 mb-6 border-b-2 border-gray-100 pb-4">
                        <div className="w-8 h-8 rounded bg-tech-warning shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow border border-gray-100 flex items-center justify-center text-tech-dark"><i className="fa-solid fa-fire"></i></div>
                        <h2 className="text-xl font-black uppercase text-tech-dark">Top Bán Chạy</h2>
                    </div>
                    
                    <div className="flex-1 flex flex-col gap-4">
                        {/* Item 1 */}
                        <div className="flex items-center gap-4 bg-white border border-gray-100 hover:border-red-400 p-3 rounded-xl transition-colors cursor-pointer group">
                            <div className="w-16 h-16 bg-gray-50 rounded-lg border border-gray-100 p-1 group-hover:border-red-400 transition-colors">
                                <img src="https://placehold.co/100/ffffff/333333?text=IP15" className="w-full h-full object-contain" alt="Product" />
                            </div>
                            <div className="flex-1">
                                <h4 className="font-bold text-sm leading-tight text-tech-dark mb-1">iPhone 15 Pro Max 256GB</h4>
                                <div className="flex justify-between items-center">
                                    <span className="text-xs font-black text-red-400 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">Đã bán: 45</span>
                                    <span className="text-sm font-black">29.9M</span>
                                </div>
                            </div>
                        </div>
                        {/* Item 2 */}
                        <div className="flex items-center gap-4 bg-white border border-gray-100 hover:border-red-400 p-3 rounded-xl transition-colors cursor-pointer group">
                            <div className="w-16 h-16 bg-gray-50 rounded-lg border border-gray-100 p-1 group-hover:border-red-400 transition-colors">
                                <img src="https://placehold.co/100/ffffff/333333?text=MAC" className="w-full h-full object-contain" alt="Product" />
                            </div>
                            <div className="flex-1">
                                <h4 className="font-bold text-sm leading-tight text-tech-dark mb-1">MacBook Pro 14 M3 Pro</h4>
                                <div className="flex justify-between items-center">
                                    <span className="text-xs font-black text-red-400 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">Đã bán: 28</span>
                                    <span className="text-sm font-black">49.9M</span>
                                </div>
                            </div>
                        </div>
                        {/* Item 3 */}
                        <div className="flex items-center gap-4 bg-white border border-gray-100 hover:border-red-400 p-3 rounded-xl transition-colors cursor-pointer group">
                            <div className="w-16 h-16 bg-gray-50 rounded-lg border border-gray-100 p-1 group-hover:border-red-400 transition-colors">
                                <img src="https://placehold.co/100/ffffff/333333?text=PODS" className="w-full h-full object-contain" alt="Product" />
                            </div>
                            <div className="flex-1">
                                <h4 className="font-bold text-sm leading-tight text-tech-dark mb-1">AirPods Pro 2 Type-C</h4>
                                <div className="flex justify-between items-center">
                                    <span className="text-xs font-black text-red-400 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">Đã bán: 112</span>
                                    <span className="text-sm font-black">5.9M</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <button className="w-full mt-4 py-3 bg-gray-50 border-2 border-dashed border-gray-300 rounded-xl font-bold text-gray-500 hover:bg-gray-100 hover:text-tech-dark hover:border-tech-dark transition-all cursor-pointer">
                        Xem báo cáo đầy đủ
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DashboardView;
