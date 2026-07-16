import React, { useState } from 'react';
import { getImageSrc } from '../../utils/imageUtils';

const ProductTabs = ({ product }) => {
    const [activeTab, setActiveTab] = useState('desc');

    return (
        <div className="bg-white border border-gray-100 rounded-3xl shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow overflow-hidden mb-12">
            <div className="flex border-b-2 border-tech-dark bg-gray-50">
                <button 
                    onClick={() => setActiveTab('desc')} 
                    className={`flex-1 py-4 uppercase transition-colors cursor-pointer ${
                        activeTab === 'desc' 
                            ? 'font-black text-tech-dark border-r-2 border-tech-dark bg-white' 
                            : 'font-bold text-gray-500 bg-gray-100 hover:bg-white border-r-2 border-tech-dark'
                    }`}
                >
                    Đặc điểm nổi bật
                </button>
                <button 
                    onClick={() => setActiveTab('specs')} 
                    className={`flex-1 py-4 uppercase transition-colors cursor-pointer ${
                        activeTab === 'specs' 
                            ? 'font-black text-tech-dark bg-white border-l-2 -ml-[2px] border-tech-dark' 
                            : 'font-bold text-gray-500 bg-gray-100 hover:bg-white'
                    }`}
                >
                    Thông số kỹ thuật
                </button>
            </div>
            
            <div className="p-6 lg:p-10 min-h-[300px]">
                {/* Tab: Description */}
                {activeTab === 'desc' && (
                    <div className="tab-content active text-gray-700 font-medium space-y-6">
                        <h3 className="text-2xl font-black text-tech-dark uppercase mb-4 border-l-8 border-red-400 pl-4">Thông tin sản phẩm</h3>
                        <p>{product.discription || 'Chưa có mô tả cho sản phẩm này.'}</p>
                        
                        {product.imageBase64 && (
                            <div className="flex justify-center mb-8">
                                <img src={getImageSrc(product.imageBase64)} alt={product.productName} className="rounded-2xl border border-gray-100 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow w-full max-w-3xl object-contain max-h-[400px]" />
                            </div>
                        )}

                        <h3 className="text-2xl font-black text-tech-dark uppercase mb-4 border-l-8 border-tech-accent pl-4">Hiệu năng mạnh mẽ</h3>
                        <p>Sản phẩm mang lại trải nghiệm tuyệt vời, đáp ứng mọi nhu cầu từ giải trí đến công việc.</p>
                    </div>
                )}

                {/* Tab: Specifications */}
                {activeTab === 'specs' && (
                    <div className="tab-content active">
                        <div className="max-w-3xl mx-auto">
                            <table className="w-full border-collapse">
                                <tbody>
                                    <tr className="border-b-2 border-gray-200">
                                        <td className="py-4 font-bold text-gray-500 w-1/3">Tên sản phẩm</td>
                                        <td className="py-4 font-semibold text-tech-dark">{product.productName}</td>
                                    </tr>
                                    <tr className="border-b-2 border-gray-200 bg-gray-50">
                                        <td className="py-4 px-4 font-bold text-gray-500 w-1/3">Danh mục</td>
                                        <td className="py-4 px-4 font-semibold text-tech-dark">{product.category}</td>
                                    </tr>
                                    <tr className="border-b-2 border-gray-200">
                                        <td className="py-4 font-bold text-gray-500 w-1/3">Tình trạng</td>
                                        <td className="py-4 font-semibold text-tech-dark">{product.availability === 1 ? 'Còn hàng' : 'Hết hàng'}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductTabs;
