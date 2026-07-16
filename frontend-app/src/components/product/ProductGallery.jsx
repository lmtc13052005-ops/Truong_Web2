import React, { useState, useEffect } from 'react';
import { getImageSrc } from '../../utils/imageUtils';

const ProductGallery = ({ imageBase64, productName }) => {
    const defaultImage = "https://placehold.co/500x500/ffffff/333333?text=Product";
    const mainImage = getImageSrc(imageBase64, defaultImage);
    const [currentImg, setCurrentImg] = useState(mainImage);

    // Update currentImg if mainImage changes (e.g. data loaded)
    useEffect(() => {
        setCurrentImg(mainImage);
    }, [mainImage]);

    return (
        <div className="flex flex-col gap-4">
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-8 flex items-center justify-center h-96 relative shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow">
                {/* Badge */}
                <span className="absolute top-4 left-4 bg-tech-danger text-white text-sm font-bold px-3 py-1 rounded-lg border border-gray-100 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow">
                    -15%
                </span>
                <img 
                    id="main-image" 
                    src={currentImg} 
                    alt={productName} 
                    className="max-h-full object-contain drop-shadow-xl transition-opacity duration-300" 
                />
            </div>
            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-4">
                <button 
                    onClick={() => setCurrentImg(mainImage)} 
                    className="bg-gray-50 border border-gray-100 rounded-xl h-24 p-2 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow hover:-translate-y-1 transition-transform focus:outline-none focus:ring-2 focus:ring-tech-primary"
                >
                    <img src={mainImage} alt="Thumb 1" className="w-full h-full object-contain" />
                </button>
                <button 
                    onClick={() => setCurrentImg(mainImage)} 
                    className="bg-gray-50 border border-gray-100 rounded-xl h-24 p-2 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow hover:-translate-y-1 transition-transform focus:outline-none focus:ring-2 focus:ring-tech-primary"
                >
                    <img src={mainImage} alt="Thumb 2" className="w-full h-full object-contain" />
                </button>
                <button 
                    onClick={() => setCurrentImg(mainImage)} 
                    className="bg-gray-50 border border-gray-100 rounded-xl h-24 p-2 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow hover:-translate-y-1 transition-transform focus:outline-none focus:ring-2 focus:ring-tech-primary"
                >
                    <img src={mainImage} alt="Thumb 3" className="w-full h-full object-contain" />
                </button>
                <button 
                    onClick={() => setCurrentImg(mainImage)} 
                    className="bg-gray-50 border border-gray-100 rounded-xl h-24 p-2 shadow-md shadow-gray-200/50 hover:shadow-lg transition-shadow hover:-translate-y-1 transition-transform focus:outline-none focus:ring-2 focus:ring-tech-primary"
                >
                    <img src={mainImage} alt="Thumb 4" className="w-full h-full object-contain" />
                </button>
            </div>
        </div>
    );
};

export default ProductGallery;
