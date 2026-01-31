import { NavLink } from 'react-router-dom';
import { Mail, MapPin, PhoneCall } from 'lucide-react';

function Footer() {
  return (
    <footer className="mt-20 border-t border-white/70 bg-white/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 lg:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-steel">TFD.</p>
          <h3 className="mt-4 text-2xl">Drive with confidence, not nerves.</h3>
          <p className="mt-4 text-sm text-steel/70">
            City-center pickup, modern cars, and coaching that feels like a
            supportive co-pilot. Proudly helping new drivers since 2009.
          </p>
        </div>
        <div className="text-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-steel/60">Explore</p>
          <ul className="mt-4 space-y-2 text-steel/70">
            <li>
              <NavLink to="/courses" className="hover:text-asphalt">
                Courses
              </NavLink>
            </li>
            <li>
              <NavLink to="/instructors" className="hover:text-asphalt">
                Instructors
              </NavLink>
            </li>
            <li>
              <NavLink to="/pricing" className="hover:text-asphalt">
                Pricing
              </NavLink>
            </li>
            <li>
              <NavLink to="/reviews" className="hover:text-asphalt">
                Reviews
              </NavLink>
            </li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-steel/60">Contact</p>
          <div className="mt-4 space-y-2 text-steel/70">
            <p className="flex items-center gap-2"><PhoneCall className="h-4 w-4" /> (555) 210-7744</p>
            <p className="flex items-center gap-2"><Mail className="h-4 w-4" /> hello@tfd.com</p>
            <p className="flex items-center gap-2"><MapPin className="h-4 w-4" /> 1420 Sunset Ave, Suite 3</p>
          </div>
          <NavLink to="/book" className="btn-primary mt-6">
            Start Booking
          </NavLink>
        </div>
      </div>
      <div className="border-t border-white/70 py-6 text-center text-xs text-steel/60">
        (c) 2026 TFD. Driving School. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
