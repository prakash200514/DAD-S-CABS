import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BrandLogo } from '../../components/common/BrandLogo';
import { PwaInstallPrompt } from '../../components/common/PwaInstallPrompt';
import { useBookingStore } from '../../store/bookingStore';
import { TIRUNELVELI_LOCATIONS, calculateRoute } from '../../services/locationService';
import { calculateEstimatedFare, DEFAULT_FARE_RULES } from '../../services/fareCalculator';
import { TNLocation } from '../../types';
import {
  ArrowRight,
  ArrowUpDown,
  Check,
  Clock,
  CreditCard,
  MapPin,
  Navigation,
  Phone,
  ShieldCheck,
} from 'lucide-react';

const POPULAR_ROUTES = [
  {
    pickupId: 'tvl-01', // Palayamkottai Bus Stand
    destId: 'tvl-02', // Tirunelveli Junction
    title: 'Palayamkottai to Junction',
    tag: 'Railway Station',
  },
  {
    pickupId: 'tvl-04', // New Bus Stand
    destId: 'tvl-03', // Nellaiappar Temple
    title: 'New Bus Stand to Town',
    tag: 'Temple & Market',
  },
  {
    pickupId: 'tvl-05', // Vannarpettai Roundana
    destId: 'tvl-06', // Melapalayam
    title: 'Vannarpettai to Melapalayam',
    tag: 'City Transit',
  },
  {
    pickupId: 'tvl-02', // Junction
    destId: 'tvl-07', // Medical College High Ground
    title: 'Junction to High Ground',
    tag: 'Hospital Route',
  },
  {
    pickupId: 'tvl-09', // Thatchanallur
    destId: 'tvl-01', // Palayamkottai Bus Stand
    title: 'Thatchanallur to Palayamkottai',
    tag: 'North-South Link',
  },
  {
    pickupId: 'tvl-08', // Pettai
    destId: 'tvl-02', // Junction
    title: 'Pettai to Tirunelveli Junction',
    tag: 'West Corridor',
  },
];

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { setPickup, setDestination } = useBookingStore();

  const [pickupId, setPickupId] = useState<string>('tvl-01');
  const [destId, setDestId] = useState<string>('tvl-02');

  const pickupLocation = useMemo<TNLocation>(
    () => TIRUNELVELI_LOCATIONS.find((l) => l.id === pickupId) || TIRUNELVELI_LOCATIONS[0],
    [pickupId]
  );

  const destLocation = useMemo<TNLocation>(
    () => TIRUNELVELI_LOCATIONS.find((l) => l.id === destId) || TIRUNELVELI_LOCATIONS[1],
    [destId]
  );

  const routeMetrics = useMemo(() => {
    const route = calculateRoute(pickupLocation, destLocation);
    const fare = calculateEstimatedFare('AUTO', route.distanceKm);
    return {
      distanceKm: route.distanceKm,
      durationMin: route.durationMinutes,
      fareMin: fare.fareRangeMin,
      fareMax: fare.fareRangeMax,
    };
  }, [pickupLocation, destLocation]);

  const handleSwap = () => {
    setPickupId(destId);
    setDestId(pickupId);
  };

  const handleBookWithRoute = (pLoc: TNLocation, dLoc: TNLocation) => {
    setPickup(pLoc);
    setDestination(dLoc);
    navigate('/app');
  };

  const autoRule = DEFAULT_FARE_RULES.AUTO;

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-amber-200 selection:text-slate-950 font-sans antialiased">
      {/* ------------------------------------------------------------------ */}
      {/* 1. CLEAN COMMERCIAL TOP NAVIGATION BAR                             */}
      {/* ------------------------------------------------------------------ */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3.5 flex items-center justify-between">
          <BrandLogo variant="light" size="md" showTagline={false} showBadge={true} />

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#routes" className="hover:text-slate-950 transition-colors">
              Popular Routes
            </a>
            <a href="#tariff" className="hover:text-slate-950 transition-colors">
              Meter Tariff
            </a>
            <a href="#how-it-works" className="hover:text-slate-950 transition-colors">
              How It Works
            </a>
            <a href="#safety" className="hover:text-slate-950 transition-colors">
              Safety
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleBookWithRoute(pickupLocation, destLocation)}
              className="px-5 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm transition-colors flex items-center gap-2 cursor-pointer"
            >
              <span>Book a Ride</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* ------------------------------------------------------------------ */}
      {/* 2. COMMERCIAL HERO & INTERACTIVE TRIP ESTIMATOR                    */}
      {/* ------------------------------------------------------------------ */}
      <section className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Direct Copy + Functional Booking Widget */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
                  Tirunelveli City Auto Service • TN 72
                </p>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight leading-[1.12]">
                  Reliable auto rides across Tirunelveli at standard meter fares.
                </h1>
                <p className="text-base text-slate-600 leading-relaxed max-w-xl">
                  Transparent fares with zero surge pricing. Book verified TN 72 autos across
                  Palayamkottai, Junction, Town, New Bus Stand, Melapalayam, and Pettai, and pay
                  directly via UPI or cash.
                </p>
              </div>

              {/* Interactive Commercial Trip Planner Box */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4">
                <div className="relative space-y-2.5">
                  {/* Pickup Dropdown */}
                  <div className="bg-white border border-slate-200 focus-within:border-slate-900 rounded-xl px-3.5 py-2.5 flex items-center gap-3 transition-colors">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 flex-shrink-0"></span>
                    <div className="flex-1 min-w-0">
                      <label
                        htmlFor="hero-pickup"
                        className="text-[11px] font-semibold text-slate-500 block"
                      >
                        Pickup Location
                      </label>
                      <select
                        id="hero-pickup"
                        value={pickupId}
                        onChange={(e) => setPickupId(e.target.value)}
                        className="w-full bg-transparent text-sm font-semibold text-slate-900 outline-none cursor-pointer truncate"
                      >
                        {TIRUNELVELI_LOCATIONS.map((loc) => (
                          <option key={loc.id} value={loc.id}>
                            {loc.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Swap Button */}
                  <button
                    type="button"
                    onClick={handleSwap}
                    title="Swap pickup and destination"
                    className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white border border-slate-300 hover:border-slate-900 text-slate-700 flex items-center justify-center shadow-xs transition-colors cursor-pointer"
                  >
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </button>

                  {/* Destination Dropdown */}
                  <div className="bg-white border border-slate-200 focus-within:border-slate-900 rounded-xl px-3.5 py-2.5 flex items-center gap-3 transition-colors">
                    <span className="w-2.5 h-2.5 rounded-sm bg-slate-900 flex-shrink-0"></span>
                    <div className="flex-1 min-w-0">
                      <label
                        htmlFor="hero-dest"
                        className="text-[11px] font-semibold text-slate-500 block"
                      >
                        Drop Location
                      </label>
                      <select
                        id="hero-dest"
                        value={destId}
                        onChange={(e) => setDestId(e.target.value)}
                        className="w-full bg-transparent text-sm font-semibold text-slate-900 outline-none cursor-pointer truncate"
                      >
                        {TIRUNELVELI_LOCATIONS.map((loc) => (
                          <option key={loc.id} value={loc.id}>
                            {loc.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Live Fare Estimate & Primary Action */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-200">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 block">
                      Estimated Meter Fare
                    </span>
                    <div className="flex items-baseline gap-2 mt-0.5">
                      <span className="text-2xl font-extrabold text-slate-950">
                        ₹{routeMetrics.fareMin} – ₹{routeMetrics.fareMax}
                      </span>
                      <span className="text-xs font-medium text-slate-500">
                        {routeMetrics.distanceKm} km • ~{routeMetrics.durationMin} min
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleBookWithRoute(pickupLocation, destLocation)}
                    className="px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>See Map &amp; Book</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </button>
                </div>
              </div>

              {/* Clean Trust Indicators */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600">
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-600" />
                  No surge pricing
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-600" />
                  Direct UPI or cash to driver
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-600" />
                  PSV-verified TN 72 pilots
                </span>
              </div>
            </div>

            {/* Right Column: Clean Editorial Photo */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                <img
                  src="/assets/tn_auto_temple_hero.jpg"
                  alt="Tirunelveli City Auto near Nellaiappar Temple"
                  className="w-full h-72 sm:h-[420px] object-cover"
                />
                <div className="bg-white px-5 py-3.5 border-t border-slate-200 flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-800">
                    Serving all Tirunelveli Municipal Corporation wards
                  </span>
                  <span className="text-slate-500 font-medium">24/7 Dispatch</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 3. POPULAR TIRUNELVELI ROUTES (CLICK TO BOOK)                      */}
      {/* ------------------------------------------------------------------ */}
      <section id="routes" className="bg-slate-50 border-b border-slate-200 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
                Popular Tirunelveli Routes
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Select any common city route below to open the live map and book immediately.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/app')}
              className="text-sm font-semibold text-slate-900 hover:text-amber-700 inline-flex items-center gap-1 cursor-pointer"
            >
              <span>Open Custom Route Map</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {POPULAR_ROUTES.map((item, idx) => {
              const pLoc =
                TIRUNELVELI_LOCATIONS.find((l) => l.id === item.pickupId) ||
                TIRUNELVELI_LOCATIONS[0];
              const dLoc =
                TIRUNELVELI_LOCATIONS.find((l) => l.id === item.destId) ||
                TIRUNELVELI_LOCATIONS[1];
              const route = calculateRoute(pLoc, dLoc);
              const fare = calculateEstimatedFare('AUTO', route.distanceKm);

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleBookWithRoute(pLoc, dLoc)}
                  className="text-left bg-white hover:border-slate-900 border border-slate-200 rounded-xl p-5 transition-all flex flex-col justify-between gap-4 cursor-pointer group"
                >
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                      {item.tag}
                    </span>
                    <h3 className="text-base font-bold text-slate-950 group-hover:text-amber-700 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {route.distanceKm} km • ~{route.durationMinutes} min drive
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-base font-extrabold text-slate-950">
                      ₹{fare.fareRangeMin} – ₹{fare.fareRangeMax}
                    </span>
                    <span className="text-xs font-semibold text-slate-700 group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                      Book <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 4. TRANSPARENT METER TARIFF & FLEET SPECIFICATION                  */}
      {/* ------------------------------------------------------------------ */}
      <section id="tariff" className="bg-white border-b border-slate-200 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                <img
                  src="/assets/auto_rickshaw_card.jpg"
                  alt="TN 72 Commercial Auto Rickshaw"
                  className="w-full h-72 object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
                  Standard Tirunelveli Auto Tariff
                </h2>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                  Every ride operates on regulated TN 72 commercial fares under the Motor Vehicles
                  Act, 1988. You see the distance and fare upfront before confirming pickup.
                </p>
              </div>

              <div className="border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-200 text-sm">
                <div className="px-5 py-3.5 flex items-center justify-between bg-slate-50">
                  <span className="text-slate-600 font-medium">
                    Minimum Base Fare (first {autoRule.baseDistanceKm} km)
                  </span>
                  <span className="font-bold text-slate-950">₹{autoRule.baseFare}</span>
                </div>
                <div className="px-5 py-3.5 flex items-center justify-between bg-white">
                  <span className="text-slate-600 font-medium">Distance Rate (beyond base)</span>
                  <span className="font-bold text-slate-950">₹{autoRule.perKmRate} / km</span>
                </div>
                <div className="px-5 py-3.5 flex items-center justify-between bg-slate-50">
                  <span className="text-slate-600 font-medium">Seating &amp; Luggage</span>
                  <span className="font-bold text-slate-950">Up to 3 Passengers + 2 Bags</span>
                </div>
                <div className="px-5 py-3.5 flex items-center justify-between bg-white">
                  <span className="text-slate-600 font-medium">Peak Hour / Rain Surge</span>
                  <span className="font-bold text-emerald-700">₹0 (No Surge Multipliers)</span>
                </div>
                <div className="px-5 py-3.5 flex items-center justify-between bg-slate-50">
                  <span className="text-slate-600 font-medium">Accepted Payment Modes</span>
                  <span className="font-bold text-slate-950">Cash &amp; Direct UPI to Driver</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 5. HOW IT WORKS & SAFETY STANDARDS                                 */}
      {/* ------------------------------------------------------------------ */}
      <section id="how-it-works" className="bg-slate-50 py-14 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              Simple booking from pickup to drop
            </h2>
            <p className="text-sm text-slate-600 mt-1.5">
              Built for everyday commuters, hospital visits, students, and railway transfers in
              Tirunelveli.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-900 text-white text-xs font-bold">
                1
              </span>
              <h3 className="text-base font-bold text-slate-950">Pin Pickup &amp; Destination</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Search any Tirunelveli landmark or drag the full-screen map pin directly onto your
                exact street corner.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-900 text-white text-xs font-bold">
                2
              </span>
              <h3 className="text-base font-bold text-slate-950">Verify Distance &amp; Fare</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                See the road route, estimated arrival time, and standard meter fare range before
                confirming your auto.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-900 text-white text-xs font-bold">
                3
              </span>
              <h3 className="text-base font-bold text-slate-950">Track Live &amp; Pay Directly</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Follow your driver on the live map, call or message directly if needed, and pay the
                pilot by cash or UPI.
              </p>
            </div>
          </div>

          {/* Safety Bar */}
          <div
            id="safety"
            className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 flex-1">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-950">Verified PSV Drivers</h4>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Checked TN 72 licences, fitness permits, and vehicle badges.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Navigation className="w-5 h-5 text-slate-800 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-950">Live Route Visibility</h4>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Real-time GPS tracking along Tirunelveli city roads.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-slate-800 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-950">Direct Helpline</h4>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Local support desk at +91 94431 87654.
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate('/app')}
              className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer flex-shrink-0"
            >
              <span>Open Live Booking Map</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 6. COMMERCIAL FOOTER                                               */}
      {/* ------------------------------------------------------------------ */}
      <footer className="bg-slate-950 text-slate-400 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <BrandLogo variant="dark" size="sm" showTagline={false} showBadge={false} />
            <p className="text-xs text-slate-400">
              City Auto Rickshaw Booking • Tirunelveli District, Tamil Nadu (TN 72)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs">
            <span>Palayamkottai • Junction • Town • New Bus Stand • Pettai</span>
            <span className="text-slate-300 font-medium">Helpline: +91 94431 87654</span>
          </div>
        </div>
      </footer>

      <PwaInstallPrompt />
    </div>
  );
};
