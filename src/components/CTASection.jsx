import { NavLink } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

function CTASection() {
  return (
    <section className="mx-auto max-w-6xl px-6" data-aos="fade-up">
      <div className="rounded-3xl bg-asphalt px-8 py-12 text-white shadow-neon md:flex md:items-center md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-white/60" data-aos="fade-down">
            Ready to start?
          </p>
          <h2 className="mt-4 text-3xl" data-aos="fade-right" data-aos-delay="100">
            Book your first lesson this week.
          </h2>
          <p className="mt-3 text-sm text-white/70" data-aos="fade-up" data-aos-delay="200">
            Flexible pickup times, bilingual instructors, and calm coaching for every driver.
          </p>
        </div>
        <div className="mt-6 flex flex-wrap gap-3 md:mt-0" data-aos="fade-left" data-aos-delay="250">
          <NavLink to="/book" className="btn-primary">
            Book a Lesson
            <ArrowRight className="h-4 w-4" />
          </NavLink>
          <NavLink to="/pricing" className="btn-ghost">
            View Pricing
          </NavLink>
        </div>
      </div>
    </section>
  );
}

export default CTASection;
