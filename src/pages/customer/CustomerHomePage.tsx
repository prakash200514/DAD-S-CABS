import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useBookingStore } from '../../store/bookingStore';
import { TamilNaduMap } from '../../components/map/TamilNaduMap';
import { LocationSearchModal } from '../../components/customer/LocationSearchModal';
import { AdjustLocationMapModal } from '../../components/customer/AdjustLocationMapModal';
import { RideCompletedModal } from '../../components/customer/RideCompletedModal';
import { BrandLogo } from '../../components/common/BrandLogo';
import { TNLocation } from '../../types';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpDown,
  Banknote,
  Check,
  CheckCircle2,
  Clock,
  MapPin,
  Maximize2,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
  Smartphone,
  User,
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const CustomerHomePage: React.FC = () => {
  const {
    pickup,
    destination,
    vehicleType,
    paymentMethod,
    distanceKm,
    durationMin,
    routePolyline,
    fareMin,
    fareMax,
    activeBooking,
    driverCoords,
    setPickup,
    setDestination,
    setPaymentMethod,
    swapLocations,
    useCurrentGpsLocation,
    createBooking,
    cancelActiveBooking,
    completeActiveBooking,
    rateBooking,
  } = useBookingStore();

  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const [isLocating, setIsLocating] = useState(false);

  // Screen Stages: 'home' | 'route' | 'confirmed' | 'tracking'
  const [screenStage, setScreenStage] = useState<
    'home' | 'route' | 'confirmed' | 'tracking'
  >(activeBooking ? 'tracking' : 'home');

  const [searchModalType, setSearchModalType] = useState<
    'pickup' | 'destination' | null
  >(null);
  const [isAdjustMapOpen, setIsAdjustMapOpen] = useState(false);
  const [adjustLocationType, setAdjustLocationType] = useState<'pickup' | 'destination'>('pickup');
  const [completedBookingToReview, setCompletedBookingToReview] = useState<any>(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const handleChange = () => setIsDesktop(mq.matches);
    handleChange();
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  const handleOpenAdjustMap = (type: 'pickup' | 'destination' = 'pickup') => {
    setAdjustLocationType(type);
    setIsAdjustMapOpen(true);
  };

  const handleUseLiveGps = async () => {
    setIsLocating(true);
    await useCurrentGpsLocation();
    setIsLocating(false);
  };

  const handleMapClick = () => {
    handleOpenAdjustMap('pickup');
  };

  const handleOpenSearch = (type: 'pickup' | 'destination') => {
    setSearchModalType(type);
  };

  const handleSelectLocation = (loc: TNLocation) => {
    if (searchModalType === 'pickup') {
      setPickup(loc);
    } else if (searchModalType === 'destination') {
      setDestination(loc);
    }
  };

  const handleBookRideClick = () => {
    setScreenStage('route');
  };

  const handleConfirmRideClick = () => {
    createBooking();
    setScreenStage('confirmed');
    try {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.45 },
        colors: ['#F59E0B', '#10B981', '#0F172A'],
      });
    } catch {
      // Ignore confetti error
    }
  };

  const handleTrackRideClick = () => {
    setScreenStage('tracking');
  };

  const handleCancelRide = () => {
    cancelActiveBooking('Cancelled by customer');
    setScreenStage('home');
  };

  const handleCallDriver = () => {
    window.open('tel:+919443187654');
  };

  const handleWhatsAppDriver = () => {
    const text = encodeURIComponent(
      `Hello Ravi Kumar, I am waiting for ride ${activeBooking?.bookingCode || '#ATC1025'} at ${pickup.name}.`
    );
    window.open(`https://wa.me/919443187654?text=${text}`, '_blank');
  };

  const handleCompleteTrip = () => {
    if (activeBooking) {
      setCompletedBookingToReview(activeBooking);
      completeActiveBooking();
      setScreenStage('home');
    }
  };

  const renderLocationInputs = () => (
    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 relative">
      {/* Vertical connector */}
      <div className="absolute left-[29px] top-[52px] bottom-[44px] w-px bg-slate-300 pointer-events-none" />

      {/* Swap button */}
      <button
        type="button"
        onClick={swapLocations}
        title="Swap pickup and destination"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white border border-slate-200 hover:border-slate-900 text-slate-700 flex items-center justify-center shadow-xs transition-colors cursor-pointer"
      >
        <ArrowUpDown className="w-3.5 h-3.5" />
      </button>

      {/* Pickup Row */}
      <div className="pb-2.5">
        <div className="flex items-center justify-between pb-1 px-1">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            Pickup
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleOpenAdjustMap('pickup')}
              className="text-[11px] font-semibold text-slate-700 hover:text-slate-950 bg-white hover:bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-md flex items-center gap-1 transition-colors cursor-pointer"
            >
              <MapPin className="w-3 h-3 text-amber-600" />
              <span>Pin on Map</span>
            </button>
            <button
              type="button"
              onClick={handleUseLiveGps}
              className="text-[11px] font-semibold text-emerald-700 hover:text-emerald-900 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-2 py-0.5 rounded-md flex items-center gap-1 transition-colors cursor-pointer"
            >
              <Navigation className={`w-3 h-3 ${isLocating ? 'animate-spin' : ''}`} />
              <span>{isLocating ? 'Locating' : 'GPS'}</span>
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => handleOpenSearch('pickup')}
          className="w-full text-left flex items-center gap-3 p-2 rounded-xl hover:bg-white border border-transparent hover:border-slate-200 transition-colors cursor-pointer pr-10"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 ring-4 ring-emerald-100 flex-shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-slate-950 truncate">{pickup.name}</p>
            <p className="text-xs text-slate-500 truncate">{pickup.address}</p>
          </div>
        </button>
      </div>

      <div className="border-t border-slate-200 mx-2 my-1" />

      {/* Destination Row */}
      <div className="pt-2">
        <div className="flex items-center justify-between pb-1 px-1">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            Drop-off
          </span>
          <button
            type="button"
            onClick={() => handleOpenAdjustMap('destination')}
            className="text-[11px] font-semibold text-slate-700 hover:text-slate-950 bg-white hover:bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-md flex items-center gap-1 transition-colors cursor-pointer"
          >
            <MapPin className="w-3 h-3 text-slate-600" />
            <span>Pin on Map</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => handleOpenSearch('destination')}
          className="w-full text-left flex items-center gap-3 p-2 rounded-xl hover:bg-white border border-transparent hover:border-slate-200 transition-colors cursor-pointer pr-10"
        >
          <span className="w-2.5 h-2.5 rounded-xs bg-slate-900 ring-4 ring-slate-200 flex-shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-slate-950 truncate">
              {destination.name || 'Enter drop-off location'}
            </p>
            <p className="text-xs text-slate-500 truncate">{destination.address}</p>
          </div>
        </button>
      </div>
    </div>
  );

  const renderBookingStageContent = () => {
    if (screenStage === 'home') {
      return (
        <div className="space-y-4">
          {renderLocationInputs()}

          {/* Compact Route Metrics */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
              <span className="text-[11px] text-slate-500 font-medium block">Distance</span>
              <span className="text-sm font-extrabold text-slate-950">{distanceKm} km</span>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
              <span className="text-[11px] text-slate-500 font-medium block">Est. Time</span>
              <span className="text-sm font-extrabold text-slate-950">{durationMin} min</span>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3">
              <span className="text-[11px] text-amber-800 font-medium block">Meter Fare</span>
              <span className="text-sm font-extrabold text-slate-950">
                ₹{fareMin}–{fareMax}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-2.5 text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-xl p-3">
            <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
            <span>
              Standard TN 72 meter rate (no surge). Pay directly to your auto driver by Cash or UPI.
            </span>
          </div>
        </div>
      );
    }

    if (screenStage === 'route') {
      return (
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => setScreenStage('home')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-950 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Change route</span>
          </button>

          {/* Route Summary */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-1 text-xs">
            <div className="flex items-center gap-2 font-bold text-slate-950 truncate">
              <span className="w-2 h-2 rounded-full bg-emerald-600 flex-shrink-0" />
              <span className="truncate">{pickup.name}</span>
            </div>
            <div className="flex items-center gap-2 font-bold text-slate-950 truncate">
              <span className="w-2 h-2 rounded-xs bg-slate-900 flex-shrink-0" />
              <span className="truncate">{destination.name}</span>
            </div>
            <p className="text-slate-500 pt-1">
              {distanceKm} km road route • ~{durationMin} min
            </p>
          </div>

          {/* Selected Auto Option */}
          <div className="border-2 border-slate-900 bg-white rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-lg bg-amber-100 border border-amber-200 flex items-center justify-center p-1.5">
                <img
                  src="/assets/topdown_auto.svg"
                  alt="City Auto"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-sm text-slate-950">City Auto Rickshaw</h4>
                  <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full">
                    No Surge
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  3 Seats • Bajaj RE / TN 72 Metered
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-extrabold text-base text-slate-950">
                ₹{fareMin}–{fareMax}
              </p>
              <p className="text-[11px] text-slate-500">3 min away</p>
            </div>
          </div>

          {/* Payment Method Toggle */}
          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-slate-600 block">
              Pay Driver Directly Via
            </span>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setPaymentMethod('UPI')}
                className={`py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  paymentMethod === 'UPI'
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
                }`}
              >
                <Smartphone className="w-4 h-4" />
                <span>UPI (GPay / PhonePe)</span>
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod('CASH')}
                className={`py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  paymentMethod === 'CASH'
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
                }`}
              >
                <Banknote className="w-4 h-4" />
                <span>Cash</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    if (screenStage === 'confirmed') {
      return (
        <div className="space-y-4">
          <div className="flex items-center gap-3 p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl">
            <div className="w-9 h-9 rounded-full bg-emerald-600 text-white flex items-center justify-center flex-shrink-0">
              <Check className="w-5 h-5 stroke-[3]" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-slate-950">Ride Confirmed</h3>
              <p className="text-xs text-slate-600">
                Booking ID{' '}
                <span className="font-bold text-slate-900">
                  {activeBooking?.bookingCode || '#ATC1025'}
                </span>{' '}
                • Arriving in 5 min
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-4">
            <div className="flex items-center gap-3.5">
              <img
                src="/assets/driver-avatar.svg"
                alt="Ravi Kumar"
                className="w-12 h-12 rounded-full object-cover border border-amber-400 bg-amber-50 flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-sm text-slate-950">Ravi Kumar</h4>
                  <span className="text-xs font-bold text-amber-600">★ 4.8</span>
                </div>
                <p className="text-xs text-slate-600 font-medium">Auto • TN 72 AB 4587</p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Payment: <span className="font-semibold text-slate-800">{paymentMethod}</span>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleCallDriver}
                className="py-2.5 rounded-lg border border-slate-200 hover:border-slate-900 bg-white text-slate-900 font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Driver</span>
              </button>

              <button
                type="button"
                onClick={handleWhatsAppDriver}
                className="py-2.5 rounded-lg border border-emerald-600 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCancelRide}
            className="w-full py-2 text-xs font-semibold text-slate-500 hover:text-red-600 transition-colors cursor-pointer"
          >
            Cancel Booking
          </button>
        </div>
      );
    }

    // Tracking stage
    return (
      <div className="space-y-4">
        <div className="bg-emerald-50 border border-emerald-200 p-3.5 rounded-xl flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse" />
            <div>
              <h4 className="font-bold text-xs text-slate-950">Driver En Route to Pickup</h4>
              <p className="text-[11px] text-slate-600">Estimated arrival: 5 min</p>
            </div>
          </div>
          <span className="text-xs font-bold text-slate-800 font-mono">
            {activeBooking?.bookingCode || '#ATC1025'}
          </span>
        </div>

        {/* Status Steps */}
        <div className="grid grid-cols-4 gap-1 text-center py-2 border-y border-slate-200">
          {[
            { name: 'Assigned', done: true },
            { name: 'Arriving', done: true },
            { name: 'On Trip', done: false },
            { name: 'Reached', done: false },
          ].map((step) => (
            <div key={step.name} className="flex flex-col items-center gap-1">
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                  step.done ? 'bg-slate-900 text-white' : 'bg-slate-200 text-slate-500'
                }`}
              >
                {step.done ? <Check className="w-3.5 h-3.5" /> : '•'}
              </div>
              <span className="text-[11px] font-medium text-slate-700">{step.name}</span>
            </div>
          ))}
        </div>

        {/* Driver Row */}
        <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-xl border border-slate-200">
          <div className="flex items-center gap-3">
            <img
              src="/assets/driver-avatar.svg"
              alt="Ravi Kumar"
              className="w-10 h-10 rounded-full object-cover border border-amber-400 bg-amber-50"
            />
            <div>
              <h4 className="font-bold text-xs text-slate-950">Ravi Kumar ★ 4.8</h4>
              <span className="text-[11px] text-slate-500 font-mono">TN 72 AB 4587</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCallDriver}
              title="Call Driver"
              className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-800 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleWhatsAppDriver}
              title="WhatsApp Driver"
              className="w-8 h-8 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleCancelRide}
            className="py-2.5 rounded-xl border border-slate-200 hover:border-red-300 hover:text-red-600 text-slate-700 font-semibold text-xs transition-colors cursor-pointer"
          >
            Cancel Ride
          </button>
          <button
            type="button"
            onClick={handleCompleteTrip}
            className="py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Complete Trip</span>
          </button>
        </div>
      </div>
    );
  };

  const renderPrimaryCta = () => {
    if (screenStage === 'home') {
      return (
        <button
          type="button"
          onClick={handleBookRideClick}
          className="w-full py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 active:scale-[0.99] text-slate-950 font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>See Auto &amp; Meter Fare</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      );
    }
    if (screenStage === 'route') {
      return (
        <button
          type="button"
          onClick={handleConfirmRideClick}
          className="w-full py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-[0.99] text-white font-bold text-sm transition-all cursor-pointer"
        >
          Confirm Auto Booking
        </button>
      );
    }
    if (screenStage === 'confirmed') {
      return (
        <button
          type="button"
          onClick={handleTrackRideClick}
          className="w-full py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 active:scale-[0.99] text-slate-950 font-bold text-sm transition-all cursor-pointer"
        >
          Track Live Location
        </button>
      );
    }
    return null;
  };

  return (
    <div className="relative flex-1 flex flex-col lg:flex-row h-full min-h-0 overflow-hidden bg-white text-slate-900 select-none">
      {/* ------------------------------------------------------------- */}
      {/* MOBILE VIEW (< 1024px): Clean full-screen web app layout       */}
      {/* ------------------------------------------------------------- */}
      {!isDesktop && (
        <div className="flex-1 flex flex-col h-full min-h-0 overflow-y-auto bg-white">
          {/* Mobile / Tablet Top App Bar */}
          <header className="px-4 py-3 border-b border-slate-200 flex items-center justify-between bg-white sticky top-0 z-20">
            <Link to="/" title="Home & Tariff">
              <BrandLogo variant="light" size="sm" showTagline={false} showBadge={false} />
            </Link>
            <div className="flex items-center gap-3">
              <Link
                to="/app/history"
                className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-950"
              >
                <Clock className="w-3.5 h-3.5" />
                <span>Bookings</span>
              </Link>
              <Link
                to="/app/profile"
                className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-950"
              >
                <User className="w-3.5 h-3.5" />
                <span>Account</span>
              </Link>
              <Link
                to="/"
                className="text-xs font-semibold text-slate-700 hover:text-slate-950 px-2.5 py-1 rounded-md border border-slate-200"
              >
                Tariff &amp; Info
              </Link>
            </div>
          </header>

          {/* Mobile Interactive Map Preview */}
          <div
            onClick={() => handleOpenAdjustMap('pickup')}
            className="relative h-56 sm:h-64 w-full border-b border-slate-200 flex-shrink-0 cursor-pointer"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleOpenAdjustMap('pickup');
              }}
              className="absolute bottom-3 left-3 z-20 bg-white/95 hover:bg-white text-slate-900 font-semibold text-xs px-3 py-1.5 rounded-lg shadow-md border border-slate-200 flex items-center gap-1.5 cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5 text-amber-600" />
              <span>Full Screen Map</span>
            </button>

            <TamilNaduMap
              pickup={pickup}
              destination={destination}
              polyline={routePolyline}
              driverCoords={screenStage === 'tracking' ? driverCoords : undefined}
              vehicleType={vehicleType}
              interactive={true}
              showCenterControls={true}
              showTopBar={true}
              onMapClick={handleMapClick}
              onLocateGps={handleUseLiveGps}
            />
          </div>

          {/* Mobile Booking Panel */}
          <div className="p-4 space-y-4 flex-1">
            {renderBookingStageContent()}
            {renderPrimaryCta() && <div className="pt-1 pb-4">{renderPrimaryCta()}</div>}
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* DESKTOP VIEW (>= 1024px): Commercial Split-Screen Workspace   */}
      {/* ------------------------------------------------------------- */}
      {isDesktop && (
        <div className="flex flex-row w-full h-full min-h-0 overflow-hidden bg-slate-100">
          {/* Left Desktop Booking Sidebar */}
          <aside className="w-[420px] xl:w-[450px] h-full flex flex-col justify-between bg-white border-r border-slate-200 z-20 flex-shrink-0">
            {/* Desktop Header + Quick Navigation */}
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <Link to="/" title="Back to Home">
                <BrandLogo variant="light" size="sm" showTagline={false} showBadge={false} />
              </Link>
              <nav className="flex items-center gap-4 text-xs font-semibold text-slate-600">
                <Link
                  to="/app/history"
                  className="hover:text-slate-950 flex items-center gap-1 transition-colors"
                >
                  <Clock className="w-3.5 h-3.5" />
                  <span>Bookings</span>
                </Link>
                <Link
                  to="/app/profile"
                  className="hover:text-slate-950 flex items-center gap-1 transition-colors"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>Account</span>
                </Link>
              </nav>
            </div>

            {/* Sidebar Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              <div>
                <h1 className="text-xl font-extrabold text-slate-950 tracking-tight">
                  {screenStage === 'home' && 'Book an Auto in Tirunelveli'}
                  {screenStage === 'route' && 'Review Ride & Fare'}
                  {screenStage === 'confirmed' && 'Driver Assigned'}
                  {screenStage === 'tracking' && 'Live Ride Status'}
                </h1>
                <p className="text-xs text-slate-500 mt-0.5">
                  Tirunelveli Inter-City Auto Service (TN 72)
                </p>
              </div>

              {renderBookingStageContent()}
            </div>

            {/* Sidebar Footer Action */}
            {renderPrimaryCta() && (
              <div className="p-6 pt-4 border-t border-slate-200 bg-white">
                {renderPrimaryCta()}
              </div>
            )}
          </aside>

          {/* Right Desktop Full-Height Interactive Map */}
          <section className="flex-1 h-full relative z-10 overflow-hidden bg-slate-100">
            {/* Top Floating Non-Overlapping Map Bar */}
            <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between gap-4 pointer-events-none">
              <div className="pointer-events-auto bg-white/95 backdrop-blur-md rounded-xl px-4 py-2.5 shadow-md border border-slate-200 flex items-center gap-3 max-w-md">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-950 truncate">
                    {pickup.name} → {destination.name}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Tirunelveli City Route • {distanceKm} km • ~{durationMin} min
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleOpenAdjustMap('pickup')}
                className="pointer-events-auto bg-white/95 hover:bg-white text-slate-900 font-semibold text-xs px-3.5 py-2.5 rounded-xl shadow-md border border-slate-200 flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5 text-amber-600" />
                <span>Adjust Pin on Map</span>
              </button>
            </div>

            {/* Interactive Map (topBar disabled so zero overlap with desktop header) */}
            <TamilNaduMap
              pickup={pickup}
              destination={destination}
              polyline={routePolyline}
              driverCoords={driverCoords}
              vehicleType={vehicleType}
              interactive={true}
              showCenterControls={true}
              showTopBar={false}
              onMapClick={handleMapClick}
              onLocateGps={handleUseLiveGps}
            />

            {/* Bottom-Left Compact Route Summary (clears bottom-right zoom & GPS controls) */}
            <div className="absolute bottom-5 left-4 z-20 bg-white/95 backdrop-blur-md text-slate-900 rounded-xl px-4 py-2.5 shadow-md border border-slate-200 flex items-center gap-4 text-xs pointer-events-auto">
              <div>
                <span className="text-[10px] uppercase tracking-wide text-slate-500 font-semibold block">
                  Distance
                </span>
                <span className="font-extrabold text-slate-950">{distanceKm} km</span>
              </div>
              <div className="w-px h-6 bg-slate-200" />
              <div>
                <span className="text-[10px] uppercase tracking-wide text-slate-500 font-semibold block">
                  Time
                </span>
                <span className="font-extrabold text-slate-950">{durationMin} min</span>
              </div>
              <div className="w-px h-6 bg-slate-200" />
              <div>
                <span className="text-[10px] uppercase tracking-wide text-slate-500 font-semibold block">
                  Meter Fare
                </span>
                <span className="font-extrabold text-amber-700">
                  ₹{fareMin}–{fareMax}
                </span>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Modals */}
      <LocationSearchModal
        isOpen={searchModalType !== null}
        type={searchModalType || 'destination'}
        currentValue={searchModalType === 'pickup' ? pickup : destination}
        onSelect={handleSelectLocation}
        onClose={() => setSearchModalType(null)}
        onOpenMap={() => {
          const type = searchModalType || 'pickup';
          setSearchModalType(null);
          handleOpenAdjustMap(type);
        }}
      />

      <AdjustLocationMapModal
        isOpen={isAdjustMapOpen}
        onClose={() => setIsAdjustMapOpen(false)}
        initialLocation={adjustLocationType === 'pickup' ? pickup : destination}
        onConfirm={(loc) => {
          if (adjustLocationType === 'pickup') {
            setPickup(loc);
          } else {
            setDestination(loc);
          }
        }}
        title={
          adjustLocationType === 'pickup'
            ? 'Move map to adjust location'
            : 'Move map to set destination'
        }
      />

      {completedBookingToReview && (
        <RideCompletedModal
          booking={completedBookingToReview}
          onDone={(r, f) => {
            rateBooking(completedBookingToReview.id, r, f);
            setCompletedBookingToReview(null);
          }}
        />
      )}
    </div>
  );
};
