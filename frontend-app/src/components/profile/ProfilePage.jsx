import React, { useState } from 'react';
import Header from '../layout/Header';
import Footer from '../layout/Footer';
import ProfileSidebar from './ProfileSidebar';
import ProfileDetails from './ProfileDetails';
import ProfileOrders from './ProfileOrders';
import ProfileNotifications from './ProfileNotifications';
import ProfileAddress from './ProfileAddress';
import OrderTrackingModal from './OrderTrackingModal';
import MessageModal from '../auth/MessageModal'; // Reusing the same generic message modal

const ProfilePage = () => {
    const [activeTab, setActiveTab] = useState('view-profile'); // 'view-profile', 'view-orders', 'view-notifications', 'view-address'
    const [modalConfig, setModalConfig] = useState({ isOpen: false, message: '', type: 'success' });
    const [trackingModalConfig, setTrackingModalConfig] = useState({ isOpen: false, orderId: null, status: null });

    const handleShowMessage = (message, type = 'success') => {
        setModalConfig({ isOpen: true, message, type });
    };

    const handleShowTracking = (orderId, status) => {
        setTrackingModalConfig({ isOpen: true, orderId, status });
    };

    return (
        <div className="flex flex-col min-h-screen bg-tech-bg">
            <Header />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full flex flex-col md:flex-row gap-8">
                <ProfileSidebar activeTab={activeTab} onTabChange={setActiveTab} />
                
                {/* Main Content Area */}
                <div className="flex-1 w-full">
                    {activeTab === 'view-profile' && <ProfileDetails onShowMessage={handleShowMessage} />}
                    {activeTab === 'view-orders' && <ProfileOrders onShowTracking={handleShowTracking} onShowMessage={handleShowMessage} />}
                    {activeTab === 'view-notifications' && <ProfileNotifications />}
                    {activeTab === 'view-address' && <ProfileAddress onShowMessage={handleShowMessage} />}
                </div>
            </main>

            <Footer />

            <OrderTrackingModal 
                isOpen={trackingModalConfig.isOpen} 
                orderId={trackingModalConfig.orderId}
                status={trackingModalConfig.status}
                onClose={() => setTrackingModalConfig({ ...trackingModalConfig, isOpen: false })} 
            />

            <MessageModal 
                isOpen={modalConfig.isOpen} 
                message={modalConfig.message} 
                type={modalConfig.type} 
                onClose={() => setModalConfig({ ...modalConfig, isOpen: false })} 
            />
        </div>
    );
};

export default ProfilePage;
