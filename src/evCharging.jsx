import React, { useState } from "react";
import { Home, MapPin, Wallet, History, User, Menu, Search, SlidersHorizontal } from "lucide-react";
import { motion } from "framer-motion";
import EVHomePage from "./Homepage";
import WalletPage from "./walletPage";
import BookingAndHistoryPage from "./historyPage";
import ProfilePage from "./profile";

export default function EVChargingDemoApp() {
    const [activeTab, setActiveTab] = useState("home");

    const tabs = [
        { id: "home", label: "Home", icon: Home },
        { id: "stations", label: "Stations", icon: MapPin },
        { id: "wallet", label: "Wallet", icon: Wallet },
        { id: "history", label: "History", icon: History },
        { id: "profile", label: "Profile", icon: User },
    ];

    const renderContent = () => {
        switch (activeTab) {
            case "home":
                return (
                    <EVHomePage />
                );

            case "stations":
                return (
                    <div className="space-y-6">
                        {/* Header */}


                        {/* Search + Filter */}
                        <div className="flex gap-3">
                            <div className="flex-1 flex items-center bg-white rounded-2xl px-4 shadow-md">
                                <Search size={18} className="text-gray-500" />
                                <input
                                    placeholder="Search charging stations..."
                                    className="flex-1 p-3 outline-none text-sm"
                                />
                            </div>
                            <button className="bg-[#68ba7f] p-3 rounded-2xl shadow-md text-white">
                                <SlidersHorizontal size={20} />
                            </button>
                        </div>

                        {/* Ad Banner */}
                        <div className="bg-gradient-to-r from-[#68ba7f] to-[#2e5f40] text-white p-5 rounded-3xl shadow-lg">
                            <p className="text-sm opacity-90">Sponsored</p>
                            <h2 className="text-lg font-semibold mt-1">Get 20% Off on Fast Charging ⚡</h2>
                            <button className="mt-3 bg-white text-[#2e5f40] px-4 py-2 rounded-xl text-sm font-semibold">
                                Learn More
                            </button>
                        </div>

                        {/* Nearest Stations List */}
                        {[1, 2, 3].map((item) => (
                            <div
                                key={item}
                                className="bg-white p-5 rounded-3xl shadow-sm border border-[#cfffdc] hover:shadow-md transition-all duration-200"
                            >
                                <div className="flex items-start justify-between">
                                    {/* Left Content */}
                                    <div className="space-y-2 text-left">
                                        <div className="flex items-center gap-2">
                                            <p className="font-semibold text-[#253d2c] text-base">
                                                GreenCharge Hub {item}
                                            </p>
                                            <span className="text-xs px-2 py-1 bg-[#cfffdc] text-[#2e5f40] rounded-full font-medium">
                                                Available
                                            </span>
                                        </div>

                                        <p className="text-sm text-gray-500">
                                            Fast Charger • CCS2
                                        </p>

                                        <p className="text-sm font-medium text-[#2e5f40]">
                                            ₹18 / kWh
                                        </p>
                                    </div>

                                    {/* Right Content */}
                                    <div className="flex flex-col items-end justify-between h-full">
                                        <p className="text-sm text-gray-500">1.{item} km</p>
                                        <button className="mt-6 bg-[#2e5f40] text-white px-5 py-2 rounded-xl text-sm font-medium hover:bg-[#253d2c] transition">
                                            Book Slot
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                );

            case "wallet":
                return (
                    <WalletPage />
                );

            case "history":
                return (
                    <BookingAndHistoryPage />
                );

            case "profile":
                return (
                    <ProfilePage />
                );

            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col">

            <div className="bg-[#2e5f40] text-white px-5 py-4 rounded-b-3xl shadow-lg flex items-center justify-between">
                {/* Left - Drawer */}
                <button className="bg-[#68ba7f] p-2 rounded-xl">
                    <Menu size={22} />
                </button>

                {/* Center - App Name */}
                <h1 className="text-xl font-bold tracking-wide">EVCharge</h1>

                {/* Right - Wallet + Help */}
                <div className="flex items-center gap-3">
                    <button className="bg-[#68ba7f] p-2 rounded-xl">
                        <Wallet size={20} />
                    </button>
                    <button className="bg-[#68ba7f] p-2 rounded-xl">
                        <User size={20} />
                    </button>
                </div>
            </div>
            <div className="flex-1 p-4">
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    {renderContent()}
                </motion.div>
            </div>

            <div className="bg-white shadow-inner p-2 flex justify-around">
                {tabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex flex-col items-center text-xs ${activeTab === tab.id ? "text-green-600" : "text-gray-500"
                                }`}
                        >
                            <Icon size={22} />
                            {tab.label}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
