import { NavLink } from 'react-router-dom';
import { PhoneCall } from 'lucide-react';
import { useState } from 'react';

const links = [
  { label: 'Home', to: '/' },
  { label: 'Courses', to: '/courses' },
  { label: 'Instructors', to: '/instructors' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'Contact', to: '/contact' },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/60 bg-white/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <NavLink to="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-asphalt text-sm font-bold text-white">TFD.</span>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-steel">TFD.</p>
            <p className="text-xs text-steel/70">Driving School</p>
          </div>
        </NavLink>
        <nav className="hidden items-center gap-6 text-sm font-semibold text-steel/80 lg:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `transition hover:text-asphalt ${
                  isActive ? 'text-asphalt' : 'text-steel/70'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <NavLink to="/book" className="btn-primary">
            <PhoneCall className="h-4 w-4" />
            Book a Lesson
          </NavLink>
        </div>
        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-xl border border-asphalt/20 bg-white/70 text-xs font-semibold text-steel lg:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      {open && (
        <div className="border-t border-white/60 bg-white/95 px-6 pb-6 lg:hidden">
          <div className="flex flex-col gap-4 pt-4 text-sm font-semibold">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `transition ${isActive ? 'text-asphalt' : 'text-steel/70'}`
                }
                onClick={() => setOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
            <NavLink to="/book" className="btn-primary" onClick={() => setOpen(false)}>
              <PhoneCall className="h-4 w-4" />
              Book a Lesson
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
