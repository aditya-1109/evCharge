import React from "react";

export default function ProfilePage() {
  const chargingLevel = 18; // demo value

  return (
    <div className="bg-[#cfffdc] min-h-screen p-6 space-y-8">
      {/* Low Battery Warning */}
      {chargingLevel < 20 && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-5 py-4 rounded-2xl text-sm font-medium text-left">
          ⚠ Your vehicle battery is below 20%. Please charge soon.
        </div>
      )}

      {/* Profile Info */}
      <div className="bg-white rounded-3xl shadow-lg p-6 space-y-5 border border-[#e6f7ec] text-left">
        <h2 className="text-2xl font-bold text-[#253d2c]">Profile Details</h2>

        <div className="space-y-3">
          <div>
            <p className="text-xs text-gray-500">Full Name</p>
            <p className="font-semibold text-[#253d2c]">Aditya Jain</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Email</p>
            <p className="font-semibold text-[#253d2c]">aditya@example.com</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Phone</p>
            <p className="font-semibold text-[#253d2c]">+91 9876543210</p>
          </div>
        </div>
      </div>

      {/* Address Details */}
      <div className="bg-white rounded-3xl shadow-md p-6 border border-[#e6f7ec] text-left space-y-4">
        <h2 className="text-2xl font-bold text-[#253d2c]">Address</h2>
        <div>
          <p className="text-xs text-gray-500">Home Address</p>
          <p className="font-medium text-[#253d2c]">Sector 21, Gurugram, Haryana</p>
        </div>
      </div>

      {/* Membership Section */}
      <div className="bg-white rounded-3xl shadow-md p-6 border border-[#e6f7ec] text-left space-y-4">
        <h2 className="text-2xl font-bold text-[#253d2c]">Membership</h2>
        <div className="bg-gradient-to-r from-[#2e5f40] to-[#68ba7f] text-white rounded-2xl p-5">
          <p className="text-sm opacity-80">Active Plan</p>
          <p className="text-xl font-semibold">Green Pro Membership</p>
          <p className="text-sm mt-1">10% Discount on All Charging Sessions</p>
          <p className="text-xs mt-3 opacity-80">Valid Till: 31 Dec 2026</p>
        </div>
      </div>

      {/* Vehicle Details */}
      <div className="bg-white rounded-3xl shadow-lg p-6 border border-[#e6f7ec] text-left space-y-5">
        <h2 className="text-2xl font-bold text-[#253d2c]">My Vehicle</h2>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-gray-500">Vehicle Name</p>
            <p className="font-semibold text-[#253d2c]">Tata Nexon EV</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Vehicle Number</p>
            <p className="font-semibold text-[#253d2c]">HR26AB1234</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Battery Level</p>
            <p className="font-semibold text-[#253d2c]">{chargingLevel}%</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Charging Status</p>
            <p className="font-semibold text-[#2e5f40]">Not Charging</p>
          </div>
        </div>

        <button className="bg-[#2e5f40] text-white px-6 py-3 rounded-xl text-sm font-semibold shadow-md">
          Add / Update Vehicle
        </button>
      </div>

      {/* Favourite Stations */}
      <div className="space-y-4 text-left">
        <h2 className="text-2xl font-bold text-[#253d2c]">Favourite Charging Points</h2>

        {[1, 2].map((item) => (
          <div
            key={item}
            className="bg-white rounded-2xl p-5 shadow-sm border border-[#e6f7ec]"
          >
            <p className="font-semibold text-[#253d2c]">GreenCharge Hub {item}</p>
            <p className="text-sm text-gray-500">Fast Charger • 1.{item} km away</p>
          </div>
        ))}
      </div>
    </div>
  );
}