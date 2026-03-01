import React from "react";

export default function BookingHistoryPage() {
    return (
        <div className="bg-[#cfffdc] min-h-screen p-6 space-y-8">
            {/* Current Booking Section */}
            <div className="space-y-4">
                <h2 className="text-2xl font-bold text-[#253d2c] text-left">Current Booking</h2>

                <div className="bg-white rounded-3xl shadow-lg p-6 space-y-5 border border-[#e6f7ec]">
                    {/* Station Info */}
                    <div className="space-y-1 text-left">
                        <p className="text-sm text-gray-500">Charging Station</p>
                        <p className="text-lg font-semibold text-[#253d2c]">GreenCharge Hub - Sector 21</p>
                        <p className="text-sm text-gray-500">Open 6:00 AM - 11:00 PM</p>
                        <span className="inline-block bg-[#68ba7f]/20 text-[#2e5f40] text-xs font-semibold px-3 py-1 rounded-full mt-2">
                            Charging • 42 kW Fast Charger
                        </span>
                    </div>

                    {/* Map Placeholder */}
                    <div className="bg-gray-100 rounded-2xl h-44 flex items-center justify-start px-4 text-gray-400 text-sm">
                        Map Tracker Integration Area
                    </div>

                    {/* Booking Details */}
                    <div className="grid grid-cols-2 gap-4 text-left">
                        <div>
                            <p className="text-xs text-gray-500">Vehicle</p>
                            <p className="font-medium text-[#253d2c]">Tata Nexon EV</p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-500">Slot Time</p>
                            <p className="font-medium text-[#253d2c]">3:00 PM - 4:00 PM</p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-500">Estimated Cost</p>
                            <p className="font-medium text-[#253d2c]">₹420</p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-500">Energy Delivered</p>
                            <p className="font-medium text-[#253d2c]">18.6 kWh</p>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4 pt-2">
                        <button className="bg-[#2e5f40] text-white px-6 py-3 rounded-xl text-sm font-semibold shadow-md">
                            Navigate
                        </button>
                        <button className="border border-[#2e5f40] text-[#2e5f40] px-6 py-3 rounded-xl text-sm font-semibold">
                            Stop Charging
                        </button>
                    </div>
                </div>
            </div>

            {/* Booking History */}
            <div className="space-y-4">
                <h2 className="text-2xl font-bold text-[#253d2c] text-left">Booking History</h2>

                {[1, 2, 3].map((item) => (
                    <div
                        key={item}
                        className="bg-white rounded-2xl p-5 shadow-sm border border-[#e6f7ec] text-left"
                    >
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="font-semibold text-[#253d2c]">GreenCharge Hub {item}</p>
                                <p className="text-sm text-gray-500">12 Feb 2026 • 22 kWh</p>
                            </div>
                            <p className="font-semibold text-[#2e5f40]">₹380</p>
                        </div>
                        <p className="text-xs text-gray-400 mt-2">Completed Successfully</p>
                    </div>
                ))}
            </div>

            {/* Transaction History */}
            <div className="space-y-4">
                <h2 className="text-2xl font-bold text-[#253d2c] text-left">Transaction History</h2>

                {[1, 2].map((item) => (
                    <div
                        key={item}
                        className="bg-white rounded-2xl p-5 shadow-sm border border-[#e6f7ec] flex justify-between items-center text-left"
                    >
                        <div>
                            <p className="font-medium text-[#253d2c]">Wallet Debit</p>
                            <p className="text-sm text-gray-500">12 Feb 2026</p>
                        </div>
                        <p className="font-semibold text-red-500">- ₹380</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
