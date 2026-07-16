import React, { useEffect, useState } from 'react';

const MessageModal = ({ isOpen, message, type = 'success', onClose }) => {
    const [isVisible, setIsVisible] = useState(false);
    const [isRendered, setIsRendered] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setIsRendered(true);
            // Slight delay to allow CSS transition
            requestAnimationFrame(() => {
                requestAnimationFrame(() => setIsVisible(true));
            });
        } else {
            setIsVisible(false);
            const timer = setTimeout(() => setIsRendered(false), 300); // Wait for transition
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    if (!isRendered) return null;

    const isSuccess = type === 'success';

    return (
        <div className={`fixed inset-0 modal-overlay z-[100] flex items-center justify-center p-4 transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <div className={`bg-white max-w-sm w-full rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow text-center p-8 transition-transform duration-300 ${isVisible ? 'scale-100' : 'scale-95'}`}>
                <div className={`w-20 h-20 rounded-full border border-gray-100 mx-auto flex items-center justify-center text-4xl mb-6 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow ${isSuccess ? 'bg-emerald-100 text-tech-success' : 'bg-blue-100 text-red-400'}`}>
                    <i className={isSuccess ? 'fa-solid fa-check' : 'fa-solid fa-envelope-open-text'}></i>
                </div>
                <h3 className="text-lg font-black text-tech-dark mb-6 leading-tight">{message}</h3>
                <button 
                    onClick={onClose} 
                    className="w-full px-4 py-3 bg-tech-dark text-white font-black uppercase rounded-xl border border-gray-100 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow hover:bg-gray-800 transition-all cursor-pointer"
                >
                    Đóng
                </button>
            </div>
        </div>
    );
};

export default MessageModal;
