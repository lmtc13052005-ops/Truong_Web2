import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import ProductGallery from './ProductGallery';
import ProductInfo from './ProductInfo';
import ProductTabs from './ProductTabs';
import RelatedProducts from './RelatedProducts';

const ProductDetail = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setLoading(true);
        axios.get(`http://localhost:8900/api/catalog/products/${id}`)
            .then(response => {
                setProduct(response.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching product details:", err);
                setError(err);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center"><i className="fa-solid fa-spinner fa-spin text-4xl text-red-400"></i></div>;
    }

    if (error || !product) {
        return (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
                <h2 className="text-2xl font-bold text-tech-danger">Không tìm thấy sản phẩm!</h2>
                <Link to="/" className="text-red-400 hover:underline mt-4 inline-block">Quay lại trang chủ</Link>
            </div>
        );
    }

    return (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            
            {/* Breadcrumb */}
            <nav className="flex text-sm font-semibold text-gray-500 mb-8 items-center space-x-2">
                <Link to="/" className="hover:text-red-400"><i className="fa-solid fa-house"></i></Link>
                <span>/</span>
                <span className="hover:text-red-400">{product.category || 'Sản phẩm'}</span>
                <span>/</span>
                <span className="text-tech-dark font-bold">{product.productName}</span>
            </nav>

            {/* Product Main Area */}
            <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow border border-gray-100 p-6 lg:p-10 mb-12 grid grid-cols-1 lg:grid-cols-2 gap-10">
                <ProductGallery imageBase64={product.imageBase64} productName={product.productName} />
                <ProductInfo product={product} />
            </div>

            {/* Tabs Section */}
            <ProductTabs product={product} />

            {/* Related Products */}
            <RelatedProducts />
            
        </main>
    );
};

export default ProductDetail;
