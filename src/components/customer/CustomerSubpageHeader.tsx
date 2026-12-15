import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, MapPin, User } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';

interface CustomerSubpageHeaderProps {
  title: string;
  subtitle?: string;
}

/**
 * Shared sticky top bar for customer subpages (Ride History, Profile)
 * providing an always-visible Back button to return to the booking map.
 */
export const CustomerSubpageHeader: React.FC<CustomerSubpageHeaderProps> = ({
  title,
  subtitle = 'Tirunelveli Inter-City Auto Service',
}) => {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200 flex-shrink-0">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => navigate('/app')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold text-xs transition-colors cursor-pointer flex-shrink-0"
            title="Back to Home Booking Map"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Map</span>
          </button>

          <div className="h-5 w-px bg-slate-200 hidden sm:block" />

          <div className="min-w-0 hidden sm:block">
            <h1 className="text-sm font-extrabold text-slate-950 truncate leading-tight">
              {title}
            </h1>
            <p className="text-[11px] text-slate-500 truncate leading-tight">{subtitle}</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <nav className="hidden md:flex items-center gap-2 text-xs font-semibold">
            <NavLink
              to="/app"
              end
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors ${
                  isActive
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                }`
              }
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>Book Ride</span>
            </NavLink>
            <NavLink
              to="/app/history"
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors ${
                  isActive
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                }`
              }
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Bookings</span>
            </NavLink>
            <NavLink
              to="/app/profile"
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors ${
                  isActive
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                }`
              }
            >
              <User className="w-3.5 h-3.5" />
              <span>Account</span>
            </NavLink>
          </nav>

          <Link to="/" title="Go to Main Overview Page" className="hidden sm:block">
            <BrandLogo variant="light" size="sm" showTagline={false} showBadge={false} />
          </Link>
        </div>
      </div>
    </header>
  );
};
