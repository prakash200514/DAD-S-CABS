import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBookingStore } from '../../store/bookingStore';
import { Booking } from '../../types';
import { CustomerSubpageHeader } from '../../components/customer/CustomerSubpageHeader';
import { ArrowLeft, Car, RotateCcw, Star } from 'lucide-react';

export const BookingHistoryPage: React.FC = () => {
  const { bookingsList, setPickup, setDestination, setVehicleType } =
    useBookingStore();
  const [filter, setFilter] = useState<'ALL' | 'COMPLETED' | 'CANCELLED'>('ALL');
  const navigate = useNavigate();

  const filteredBookings = bookingsList.filter((b) => {
    if (filter === 'COMPLETED') return b.status === 'COMPLETED';
    if (filter === 'CANCELLED') return b.status === 'CANCELLED';
    return true;
  });

  const handleRebook = (b: Booking) => {
    setPickup(b.pickup);
    setDestination(b.destination);
    setVehicleType('AUTO');
    navigate('/app');
  };

  return (
    <div className="flex-1 flex flex-col h-full min-h-0 bg-slate-50 text-slate-900 overflow-hidden">
      <CustomerSubpageHeader title="My Ride History" />

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 space-y-5">
          {/* Page Title Row */}
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950 tracking-tight">
                My Ride History
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Past trips &amp; one-click rebooking across Tirunelveli
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/app')}
              className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Book New Auto</span>
            </button>
          </div>

          {/* Filter Tabs */}
          <div className="flex rounded-xl bg-slate-200/80 p-1 border border-slate-200">
            {(['ALL', 'COMPLETED', 'CANCELLED'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  filter === tab
                    ? 'bg-white text-slate-950 shadow-xs'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {tab === 'ALL' && 'All Rides'}
                {tab === 'COMPLETED' && 'Completed'}
                {tab === 'CANCELLED' && 'Cancelled'}
              </button>
            ))}
          </div>

          {/* Bookings List */}
          <div className="space-y-3">
            {filteredBookings.length > 0 ? (
              filteredBookings.map((b) => {
                const isCompleted = b.status === 'COMPLETED';
                const isCancelled = b.status === 'CANCELLED';

                return (
                  <div
                    key={b.id}
                    className="bg-white rounded-2xl p-4 border border-slate-200 space-y-3 hover:border-slate-300 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-amber-100 border border-amber-200 flex items-center justify-center p-1.5">
                          <img
                            src="/assets/topdown_auto.svg"
                            alt="City Auto"
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div>
                          <span className="font-bold text-sm text-slate-950 block leading-tight">
                            Tirunelveli City Auto
                          </span>
                          <span className="text-[11px] text-slate-500 font-mono">
                            {b.bookingCode}
                          </span>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="font-extrabold text-sm text-slate-950 block">
                          ₹{b.finalFare || b.estimatedFare}
                        </span>
                        <span
                          className={`inline-block text-[10px] font-bold uppercase tracking-wide ${
                            isCompleted
                              ? 'text-emerald-700'
                              : isCancelled
                              ? 'text-red-600'
                              : 'text-amber-700'
                          }`}
                        >
                          {b.status}
                        </span>
                      </div>
                    </div>

                    {/* Route Summary */}
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-600 flex-shrink-0" />
                        <span className="font-semibold text-slate-900 truncate">
                          {b.pickup.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-xs bg-slate-900 flex-shrink-0" />
                        <span className="font-semibold text-slate-900 truncate">
                          {b.destination.name}
                        </span>
                      </div>
                    </div>

                    {/* Rating or Cancellation Note */}
                    {b.rating && (
                      <div className="flex items-center gap-1.5 text-xs text-amber-700 font-medium">
                        <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500 flex-shrink-0" />
                        <span>
                          Rated {b.rating} Stars: &ldquo;{b.feedback}&rdquo;
                        </span>
                      </div>
                    )}
                    {b.cancellationReason && (
                      <p className="text-xs text-red-600">Reason: {b.cancellationReason}</p>
                    )}

                    {/* Footer Row */}
                    <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                      <span className="text-[11px] text-slate-500">
                        {new Date(b.createdAt).toLocaleDateString('en-IN', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>

                      <button
                        type="button"
                        onClick={() => handleRebook(b)}
                        className="px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Rebook Route</span>
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-12 bg-white rounded-2xl border border-slate-200">
                <Car className="w-10 h-10 text-slate-400 mx-auto mb-2 opacity-50" />
                <h4 className="font-bold text-slate-800 text-sm">
                  No bookings found in this category
                </h4>
                <p className="text-xs text-slate-500 mt-1">
                  Your Tirunelveli auto trips will appear here.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
