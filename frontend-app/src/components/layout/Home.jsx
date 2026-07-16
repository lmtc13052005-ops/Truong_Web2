import React from 'react';
import HeroBanner from '../home/HeroBanner';
import CategoryList from '../home/CategoryList';
import TrendingProducts from '../home/TrendingProducts';
import NewsSection from '../home/NewsSection';

const Home = () => {
    return (
        <main>
            <HeroBanner />
            <CategoryList />
            <TrendingProducts />
            <NewsSection />
        </main>
    );
};

export default Home;
