import React from "react";
import { Plus, Crown, ArrowUpRight, ArrowDownLeft, CreditCard } from "lucide-react";

export default function WalletPage() {
  return (
    <div className="min-h-screen bg-[#cfffdc] flex justify-center">
      <div className="w-full max-w-md px-4 pt-6 pb-10 space-y-8">

        {/* Page Title */}
        <div>
          <h1 className="text-2xl font-bold text-[#253d2c] tracking-tight">
            My Wallet
          </h1>
          <p className="text-sm text-[#2e5f40] opacity-80 mt-1">
            Manage balance, memberships & payments
          </p>
        </div>

        {/* Wallet Card (ATM Style) */}
        <div className="relative bg-gradient-to-br from-[#2e5f40] to-[#253d2c] text-white rounded-3xl p-6 shadow-xl overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#68ba7f] opacity-20 rounded-full blur-2xl" />

          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs opacity-70">Available Balance</p>
              <p className="text-3xl font-bold mt-2">₹1,250.00</p>
            </div>
            <CreditCard size={28} className="opacity-80" />
          </div>

          <div className="mt-10 flex justify-between items-end text-sm">
            <div>
              <p className="opacity-70 text-xs">Expiry</p>
              <p className="font-medium">12/29</p>
            </div>
            <div className="text-right">
              <p className="opacity-70 text-xs">Powered by</p>
              <p className="font-medium tracking-wide">evCharge</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <button className="bg-[#2e5f40] text-white p-4 rounded-2xl flex items-center justify-center gap-2 shadow-md">
            <Plus size={18} /> Add Balance
          </button>

          <button className="bg-white border border-[#cfffdc] p-4 rounded-2xl flex items-center justify-center gap-2 shadow-sm text-[#253d2c]">
            <ArrowUpRight size={18} /> Transfer
          </button>
        </div>

        {/* Membership Section */}
        <div className="bg-white rounded-3xl p-5 shadow-md space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-[#253d2c]">
              Membership Plans
            </h2>
            <Crown size={18} className="text-[#2e5f40]" />
          </div>

          {/* Example Membership Card */}
          <div className="border border-[#cfffdc] rounded-2xl p-4 space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold text-[#253d2c]">Pro Saver Plan</h3>
              <span className="text-xs bg-[#cfffdc] text-[#2e5f40] px-3 py-1 rounded-full font-medium">
                10% OFF
              </span>
            </div>

            <p className="text-sm text-gray-500">
              Get 10% discount on all partner charging stations.
            </p>

            <div className="flex justify-between items-center pt-2">
              <p className="font-semibold text-[#2e5f40]">₹199 / month</p>
              <button className="bg-[#2e5f40] text-white px-4 py-2 rounded-xl text-sm font-medium">
                Upgrade
              </button>
            </div>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-[#253d2c]">
            Recent Transactions
          </h2>

          {[1, 2].map((item) => (
            <div
              key={item}
              className="bg-white p-4 rounded-2xl shadow-sm border border-[#cfffdc] flex justify-between items-center"
            >
              <div>
                <p className="text-sm font-medium text-[#253d2c]">
                  GreenCharge Hub
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  12 Feb 2026
                </p>
              </div>
              <div className="flex items-center gap-2 text-[#2e5f40] font-semibold">
                <ArrowDownLeft size={16} /> ₹450
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}