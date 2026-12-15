import React, { useEffect, useRef, useState } from 'react';
import { TNLocation } from '../../types';
import { Navigation, Compass, Layers, ShieldCheck } from 'lucide-react';
import L from 'leaflet';

interface TamilNaduMapProps {
  pickup?: TNLocation;
  destination?: TNLocation;
  polyline?: [number, number][];
  driverCoords?: { lat: number; lng: number };
  vehicleType?: 'AUTO' | 'CAB';
  interactive?: boolean;
  className?: string;
  onMapClick?: (lat: number, lng: number) => void;
  onLocateGps?: () => void;
  showCenterControls?: boolean;
  showTopBar?: boolean;
}

export const TamilNaduMap: React.FC<TamilNaduMapProps> = ({
  pickup,
  destination,
  polyline = [],
  driverCoords,
  vehicleType = 'AUTO',
  interactive = true,
  className = 'h-full w-full',
  onMapClick,
  onLocateGps,
  showCenterControls = true,
  showTopBar = true,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const leafletMapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<{ [key: string]: L.Marker | L.Polyline }>({});
  const [googleMapsKey] = useState<string>(
    import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''
  );
  const [mapMode, setMapMode] = useState<'leaflet' | 'google'>(
    googleMapsKey ? 'google' : 'leaflet'
  );

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Check if Leaflet map is already initialized
    if (!leafletMapRef.current) {
      const defaultCenter: [number, number] = pickup
        ? [pickup.lat, pickup.lng]
        : [8.7245, 77.725]; // Tirunelveli center

      const map = L.map(mapContainerRef.current, {
        center: defaultCenter,
        zoom: 13,
        zoomControl: false,
        dragging: interactive,
        touchZoom: interactive,
        scrollWheelZoom: interactive,
        doubleClickZoom: interactive,
      });

      // Clean OpenStreetMap tiles without watermarks
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(map);

      if (interactive) {
        L.control.zoom({ position: 'bottomright' }).addTo(map);
      }

      map.on('click', (e) => {
        if (onMapClick) {
          onMapClick(e.latlng.lat, e.latlng.lng);
        }
      });

      leafletMapRef.current = map;

      const safeInvalidate = () => {
        const el = mapContainerRef.current;
        if (
          leafletMapRef.current &&
          el &&
          el.offsetWidth > 0 &&
          el.offsetHeight > 0
        ) {
          try {
            leafletMapRef.current.invalidateSize({ animate: false });
          } catch {
            // Ignore transient resize errors during unmount
          }
        }
      };

      // Force recalculation of map container dimensions
      const timerId = setTimeout(safeInvalidate, 200);

      // Listen for window & container resizes to maintain full-screen map dimensions
      let resizeObserver: ResizeObserver | null = null;
      if (typeof ResizeObserver !== 'undefined' && mapContainerRef.current) {
        resizeObserver = new ResizeObserver(() => {
          safeInvalidate();
        });
        resizeObserver.observe(mapContainerRef.current);
      }

      return () => {
        clearTimeout(timerId);
        if (resizeObserver) {
          resizeObserver.disconnect();
        }
        if (leafletMapRef.current) {
          leafletMapRef.current.remove();
          leafletMapRef.current = null;
        }
      };
    }

    return () => {
      if (leafletMapRef.current) {
        leafletMapRef.current.remove();
        leafletMapRef.current = null;
      }
    };
  }, []);

  // Update Markers and Polyline whenever props change
  useEffect(() => {
    const map = leafletMapRef.current;
    if (!map) return;

    // Clear previous markers
    Object.values(markersRef.current).forEach((layer) => {
      map.removeLayer(layer);
    });
    markersRef.current = {};

    const bounds: [number, number][] = [];

    // 1. Pickup Marker (Green Pin with Pulse)
    if (pickup) {
      bounds.push([pickup.lat, pickup.lng]);
      const pickupIcon = L.divIcon({
        className: 'custom-map-marker',
        html: `
          <div class="relative flex items-center justify-center -top-4 -left-4">
            <span class="absolute w-8 h-8 rounded-full bg-emerald-500/30 animate-ping"></span>
            <div class="w-8 h-8 rounded-full bg-emerald-600 border-2 border-white shadow-lg flex items-center justify-center text-white">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>
            </div>
            <div class="absolute -bottom-6 bg-slate-900/90 text-white font-semibold text-[10px] px-2 py-0.5 rounded shadow whitespace-nowrap">
              ${pickup.name.split(' ')[0]}
            </div>
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      });

      const pMarker = L.marker([pickup.lat, pickup.lng], { icon: pickupIcon }).addTo(map);
      markersRef.current['pickup'] = pMarker;
    }

    // 2. Destination Marker (Red Flag Pin)
    if (destination) {
      bounds.push([destination.lat, destination.lng]);
      const destIcon = L.divIcon({
        className: 'custom-map-marker',
        html: `
          <div class="relative flex items-center justify-center -top-4 -left-4">
            <div class="w-8 h-8 rounded-full bg-red-600 border-2 border-white shadow-lg flex items-center justify-center text-white">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>
            </div>
            <div class="absolute -bottom-6 bg-slate-900/90 text-white font-semibold text-[10px] px-2 py-0.5 rounded shadow whitespace-nowrap">
              ${destination.name.split(' ')[0]}
            </div>
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      });

      const dMarker = L.marker([destination.lat, destination.lng], { icon: destIcon }).addTo(map);
      markersRef.current['destination'] = dMarker;
    }

    // 3. Driver Real-Time / Simulation Marker (Angled Yellow Auto / Cab matching mockup)
    if (driverCoords) {
      const isAuto = vehicleType === 'AUTO';
      const driverIcon = L.divIcon({
        className: 'custom-map-marker',
        html: `
          <div class="relative flex items-center justify-center -top-6 -left-6">
            <span class="absolute w-12 h-12 rounded-full bg-amber-400/30 animate-ping pointer-events-none"></span>
            <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-500 border-2 border-slate-900 shadow-2xl flex items-center justify-center p-1.5 transition-transform duration-700 ease-out transform rotate-12">
              <img src="/assets/topdown_auto.svg" alt="Auto" class="w-full h-full object-contain filter drop-shadow" />
            </div>
            <div class="absolute -bottom-5 bg-slate-900 text-[#F5A623] font-bold text-[8px] px-1.5 py-0.5 rounded shadow border border-amber-500/30 whitespace-nowrap">
              Ravi (TN 72)
            </div>
          </div>
        `,
        iconSize: [48, 48],
        iconAnchor: [24, 24],
      });

      const drvMarker = L.marker([driverCoords.lat, driverCoords.lng], {
        icon: driverIcon,
      }).addTo(map);
      markersRef.current['driver'] = drvMarker;
    }

    // 4. Polyline Route (Electric Blue with Dark casing matching mockup)
    if (polyline && polyline.length > 1) {
      const roadLine = L.polyline(polyline, {
        color: '#2563EB',
        weight: 6,
        opacity: 0.95,
        lineCap: 'round',
        lineJoin: 'round',
      }).addTo(map);

      // Add a subtle darker outline for contrast
      const roadCasing = L.polyline(polyline, {
        color: '#1E3A8A',
        weight: 9,
        opacity: 0.5,
        lineCap: 'round',
        lineJoin: 'round',
      }).addTo(map);

      roadCasing.bringToBack();

      markersRef.current['polyline'] = roadLine;
      markersRef.current['polyline_casing'] = roadCasing;

      polyline.forEach((p) => bounds.push(p));
    }

    // Auto fit map view to cover pickup, destination, and route when container is visible
    const el = mapContainerRef.current;
    if (bounds.length > 0 && el && el.offsetWidth > 0 && el.offsetHeight > 0) {
      try {
        map.fitBounds(bounds, {
          padding: [50, 50],
          maxZoom: 15,
          animate: true,
        });
      } catch {
        // Ignore if container becomes hidden during breakpoint switch
      }
    }
  }, [pickup, destination, polyline, driverCoords, vehicleType]);

  const handleCenterOnLocation = () => {
    if (onLocateGps) {
      onLocateGps();
      return;
    }
    if (!leafletMapRef.current) return;
    if (pickup) {
      leafletMapRef.current.setView([pickup.lat, pickup.lng], 15, { animate: true });
    } else if (driverCoords) {
      leafletMapRef.current.setView([driverCoords.lat, driverCoords.lng], 15, { animate: true });
    }
  };

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Map Container */}
      <div ref={mapContainerRef} className="h-full w-full z-0 cursor-crosshair" />

      {/* Floating Status & GPS Pills (only shown when parent requests compact top bar) */}
      {showTopBar && (
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-20">
          <div className="pointer-events-auto flex items-center gap-1.5 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full border border-slate-200 text-slate-900 text-xs shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
            <span className="font-bold text-slate-900 truncate max-w-[170px]">
              {pickup ? pickup.name : 'Tap map to set location'}
            </span>
          </div>

          {onLocateGps && (
            <button
              type="button"
              onClick={onLocateGps}
              className="pointer-events-auto flex items-center gap-1.5 bg-white/95 hover:bg-white backdrop-blur-md px-3 py-1.5 rounded-full border border-slate-200 text-slate-900 text-xs font-semibold shadow-sm transition-all active:scale-95 cursor-pointer"
            >
              <Navigation className="w-3.5 h-3.5 text-emerald-600" />
              <span>GPS</span>
            </button>
          )}
        </div>
      )}

      {/* GPS Recenter Button positioned cleanly above bottom-right Leaflet zoom controls */}
      {showCenterControls && (
        <div className="absolute bottom-24 right-2.5 flex flex-col gap-2 z-20">
          <button
            type="button"
            onClick={handleCenterOnLocation}
            title="Recenter to Exact GPS Location"
            className="w-9 h-9 rounded-lg bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 flex items-center justify-center shadow-md transition-transform active:scale-95 cursor-pointer"
          >
            <Navigation className="w-4 h-4 text-emerald-600" />
          </button>
        </div>
      )}
    </div>
  );
};
