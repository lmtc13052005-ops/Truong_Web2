import React, { useState } from 'react';
import { getImageSrc } from '../../utils/imageUtils';

const CartItem = ({ item, onRemove, onUpdateQuantity }) => {
    const [isRemoving, setIsRemoving] = useState(false);
    
    const handleRemove = () => {
        setIsRemoving(true);
        setTimeout(() => {
            onRemove(item.product?.id || item.id);
        }, 400); // Matches the CSS animation duration
    };

    return (
        <div className={`cart-item bg-white border border-gray-100 rounded-2xl p-4 sm:p-6 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow flex flex-col sm:flex-row gap-4 sm:gap-6 items-start sm:items-center relative ${isRemoving ? 'item-removing' : ''}`}>
            <div className="w-24 h-24 sm:w-32 sm:h-32 bg-gray-50 border border-gray-100 rounded-xl flex-shrink-0 flex items-center justify-center p-2">
                <img src={getImageSrc(item.product?.imageBase64 || item.image)} alt={item.product?.productName || item.name} className="w-full h-full object-contain" />
            </div>
            <div className="flex-1 w-full">
                <div className="flex justify-between items-start mb-2 w-full">
                    <div>
                        <h3 className="font-black text-lg text-tech-dark leading-tight line-clamp-2">{item.product?.productName || item.name}</h3>
                        <p className="text-sm font-bold text-gray-500 mt-1">Phân loại: {item.variant || 'Mặc định'}</p>
                    </div>
                    <button onClick={handleRemove} className="text-gray-400 hover:text-tech-danger transition-colors p-2 bg-gray-50 hover:bg-red-50 rounded-lg border-2 border-transparent hover:border-tech-danger cursor-pointer">
                        <i className="fa-solid fa-trash-can text-lg"></i>
                    </button>
                </div>
                <div className="flex flex-wrap sm:flex-nowrap justify-between items-center mt-4 sm:mt-6 gap-4 w-full">
                    <div className="flex items-center bg-gray-50 border border-gray-100 rounded-xl h-12 w-32 overflow-hidden shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow">
                        <button onClick={() => onUpdateQuantity(item.product?.id || item.id, item.quantity - 1)} className="w-10 h-full font-black text-xl hover:bg-gray-200 cursor-pointer">-</button>
                        <input type="number" value={item.quantity} className="w-12 h-full text-center font-black text-base outline-none border-x-2 border-tech-dark bg-white" readOnly />
                        <button 
                            onClick={() => onUpdateQuantity(item.product?.id || item.id, item.quantity + 1)} 
                            disabled={item.quantity >= (item.product?.stockQuantity || 0)}
                            className="w-10 h-full font-black text-xl hover:bg-gray-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            +
                        </button>
                    </div>
                    <div className="text-right flex-1">
                        <p className="text-xl sm:text-2xl font-black text-tech-danger">
                            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.product?.price || item.price)}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartItem;
