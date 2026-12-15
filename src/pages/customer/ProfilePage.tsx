import React from 'react';
import { useAuthStore } from '../../store/authStore';
import { useLangStore } from '../../store/langStore';
import { CustomerSubpageHeader } from '../../components/customer/CustomerSubpageHeader';
import {
  ChevronRight,
  CreditCard,
  Globe,
  Info,
  LogOut,
  MapPin,
  ShieldCheck,
} from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const { currentUser, logout } = useAuthStore();
  const { language, setLanguage } = useLangStore();

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ta' : 'en');
  };

  return (
    <div className="flex-1 flex flex-col h-full min-h-0 bg-slate-50 text-slate-900 overflow-hidden">
      <CustomerSubpageHeader title="Account & Preferences" />

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 space-y-5">
          {/* Profile Header Card */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 flex items-center gap-4">
            <div className="relative flex-shrink-0">
              <img
                src="/assets/driver-avatar.svg"
                alt="Passenger Profile"
                className="w-16 h-16 rounded-full object-cover border-2 border-amber-400 bg-amber-50"
              />
              <span className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-600 border-2 border-white rounded-full" />
            </div>

            <div className="flex-1 min-w-0">
              <h2 className="text-lg font-extrabold text-slate-950 truncate">
                {currentUser?.name || 'Karthik Raja'}
              </h2>
              <p className="text-xs text-slate-600 font-semibold font-mono">
                {currentUser?.phone || '+91 98401 23456'}
              </p>
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 mt-1.5 border border-emerald-200">
                Verified Passenger • Tirunelveli
              </span>
            </div>
          </div>

          {/* Settings List */}
          <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100 overflow-hidden">
            <button
              type="button"
              onClick={toggleLanguage}
              className="w-full text-left p-4 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-950">Language / மொழி</p>
                  <p className="text-xs text-slate-500">
                    Current: {language === 'en' ? 'English' : 'தமிழ் (Tamil)'}
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold text-slate-900 bg-amber-100 border border-amber-200 px-3 py-1 rounded-full">
                {language === 'en' ? 'Switch to தமிழ்' : 'Switch to English'}
              </span>
            </button>

            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-950">Saved Places</p>
                  <p className="text-xs text-slate-500">
                    Home (Palayamkottai), Work (Tirunelveli Town)
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </div>

            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-950">
                    Safety &amp; Emergency Helpline
                  </p>
                  <p className="text-xs text-slate-500">
                    Local support +91 94431 87654 • Emergency 112
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </div>

            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-950">Payment Preferences</p>
                  <p className="text-xs text-slate-500">Direct UPI (GPay / PhonePe) &amp; Cash</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </div>

            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center">
                  <Info className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-950">About Dad&apos;s Auto &amp; Cab</p>
                  <p className="text-xs text-slate-500">
                    Tirunelveli Inter-City Auto Service (TN 72 RTO Compliant)
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </div>
          </div>

          {/* Logout CTA */}
          <button
            type="button"
            onClick={logout}
            className="w-full py-3.5 rounded-xl bg-white hover:bg-red-50 text-red-600 font-bold text-sm flex items-center justify-center gap-2 border border-red-200 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </div>
  );
};
