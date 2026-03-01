import React from "react";
import { Wallet, Crown, MapPin, Car, ChevronRight } from "lucide-react";

export default function EVHomePage() {
  return (
    <div className="min-h-screen bg-[#cfffdc] flex justify-center">
      <div className="w-full max-w-md bg-[#cfffdc] px-4 pt-6 pb-10 space-y-6">

        {/* Top Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#253d2c] tracking-tight">
              evCharge
            </h1>
            <p className="text-sm text-[#2e5f40] opacity-80">
              Smart EV Charging Platform
            </p>
          </div>
          <div className="bg-[#2e5f40] text-white px-4 py-2 rounded-2xl shadow-md">
            <p className="text-xs opacity-80">Balance</p>
            <p className="text-sm font-semibold">₹1,250</p>
          </div>
        </div>

        {/* Payments Section */}
        <div className="bg-white rounded-3xl shadow-md p-5">
          <h2 className="text-base font-semibold text-[#253d2c] mb-5">
            Payments & Services
          </h2>

          <div className="grid grid-cols-4 gap-6 text-center">
            {[
              { icon: Wallet, label: "Wallet" },
              { icon: Crown, label: "Membership" },
              { icon: MapPin, label: "My Stations" },
              { icon: Car, label: "My Vehicle" },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="flex flex-col items-center gap-2">
                  <div className="bg-[#cfffdc] p-4 rounded-2xl shadow-sm">
                    <Icon size={22} className="text-[#2e5f40]" />
                  </div>
                  <p className="text-xs font-medium text-[#253d2c]">
                    {item.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Booking */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-[#253d2c]">
              Quick Booking
            </h2>
            <button className="text-sm text-[#2e5f40] font-medium flex items-center gap-1">
              View All <ChevronRight size={16} />
            </button>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-2">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="min-w-[240px] bg-white p-4 rounded-3xl shadow-sm border border-[#cfffdc]"
              >
                <p className="text-sm font-semibold text-[#253d2c]">
                  GreenCharge Hub {item}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  1.{item} km • Fast Charger
                </p>
                <p className="text-sm font-medium text-[#2e5f40] mt-3">
                  ₹18 / kWh
                </p>
                <button className="mt-4 w-full bg-[#2e5f40] text-white py-2 rounded-xl text-sm font-medium">
                  Book Now
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Favourites & Activity Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-3xl shadow-sm border border-[#cfffdc]">
            <h3 className="text-sm font-semibold text-[#253d2c] mb-2">
              Favourites
            </h3>
            <p className="text-xs text-gray-500">
              City Mall Station
            </p>
            <p className="text-xs text-gray-400 mt-1">2.4 km away</p>
          </div>

          <div className="bg-white p-4 rounded-3xl shadow-sm border border-[#cfffdc]">
            <h3 className="text-sm font-semibold text-[#253d2c] mb-2">
              Recent Activity
            </h3>
            <p className="text-xs text-gray-500">
              Charged ₹450
            </p>
            <p className="text-xs text-gray-400 mt-1">12 Feb 2026</p>
          </div>
        </div>

        {/* Newly Opened */}
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-[#253d2c]">
            Newly Opened
          </h2>
          <div className="bg-white p-5 rounded-3xl shadow-sm border border-[#cfffdc]">
            <p className="text-sm font-semibold text-[#253d2c]">
              Highway UltraFast Station
            </p>
            <p className="text-xs text-gray-500 mt-1">
              5.6 km • Ultra Fast Charging
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
