import { NavLink } from 'react-router-dom';

function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 text-center">
      <p className="text-xs uppercase tracking-[0.3em] text-steel/60">404</p>
      <h1 className="mt-4 text-4xl">We took a wrong turn.</h1>
      <p className="mt-4 text-sm text-steel/70">
        That page is not on our route. Head back to the homepage.
      </p>
      <NavLink to="/" className="btn-primary mt-8">
        Back to Home
      </NavLink>
    </section>
  );
}

export default NotFound;
