import { NavLink } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import CourseCard from '../components/CourseCard';
import CTASection from '../components/CTASection';
import routeImage from '../assets/route.svg';
import steeringImage from '../assets/steering.svg';

const courses = [
  {
    title: 'Confidence Kickstart',
    hours: '4 lessons - 6 hours',
    description: 'Gentle introductions, residential routes, and parking basics.',
    tag: 'Beginner',
  },
  {
    title: 'Road Test Ready',
    hours: '6 lessons - 9 hours',
    description: 'Mock tests, scoring sheets, and real DMV routes.',
    tag: 'Popular',
  },
  {
    title: 'City + Freeway Mastery',
    hours: '5 lessons - 7.5 hours',
    description: 'Downtown traffic flow, highway merges, and night driving.',
    tag: 'Advanced',
  },
  {
    title: 'Express Skills Tune-up',
    hours: '2 lessons - 3 hours',
    description: 'Perfect for returning drivers who want sharp feedback fast.',
    tag: 'Refresh',
  },
  {
    title: 'Parent + Teen Prep',
    hours: '3 lessons - 4.5 hours',
    description: 'Shared coaching for families practicing together.',
    tag: 'Family',
  },
  {
    title: 'Weekend Sprint',
    hours: '2 sessions - 4 hours',
    description: 'Focused weekend block for a busy work week schedule.',
    tag: 'Weekend',
  },
];

function Courses() {
  return (
    <div className="space-y-16 pb-20">
      <PageHeader
        eyebrow="Courses"
        title="Structured lessons that feel personal."
        description="Pick a course and we will match you with the right instructor, car, and practice routes."
        action={
          <NavLink to="/book" className="btn-primary">
            Book a lesson
          </NavLink>
        }
      />

      <section className="mx-auto max-w-6xl px-6">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="card" data-aos="fade-right">
            <p className="text-xs uppercase tracking-[0.3em] text-steel/60" data-aos="fade-down">Course paths</p>
            <h2 className="mt-3 text-2xl" data-aos="fade-right" data-aos-delay="100">
              Train with a plan that fits your week.
            </h2>
            <p className="mt-3 text-sm text-steel/70" data-aos="fade-up" data-aos-delay="200">
              Mix weekday and weekend lessons, add highway practice, and track progress after each
              session.
            </p>
            <div className="mt-4 grid gap-2 text-sm text-steel/70">
              <p>- Custom route planning for your test center.</p>
              <p>- Practice parking, merges, and defensive skills.</p>
              <p>- Clear progress notes after every lesson.</p>
            </div>
          </div>
          <div className="grid gap-4">
            <img
              src={routeImage}
              alt="Route planning"
              className="w-full rounded-3xl bg-white/80 p-4"
              data-aos="fade-left"
            />
            <img
              src={steeringImage}
              alt="Steering wheel"
              className="w-full rounded-3xl bg-white/80 p-4"
              data-aos="fade-left"
              data-aos-delay="120"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course, index) => (
            <CourseCard
              key={course.title}
              {...course}
              aos={index % 2 === 0 ? 'fade-up' : 'fade-down'}
              delay={index * 100}
            />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6">
        <div className="grid gap-6 rounded-3xl border border-white/70 bg-white/80 p-8 shadow-glow lg:grid-cols-3">
          <div data-aos="fade-right">
            <p className="text-xs uppercase tracking-[0.3em] text-steel/60">Included in every plan</p>
            <h2 className="mt-4 text-2xl">What to expect each lesson.</h2>
          </div>
          <div className="text-sm text-steel/70" data-aos="fade-up" data-aos-delay="100">
            <p>- Pre-lesson goal setting and confidence check-ins.</p>
            <p className="mt-3">- Real-time coaching with clear voice guidance.</p>
            <p className="mt-3">- Post-lesson recap plus a mini practice plan.</p>
          </div>
          <div className="text-sm text-steel/70" data-aos="fade-left" data-aos-delay="200">
            <p>- Pick-up and drop-off from home or campus.</p>
            <p className="mt-3">- Text updates after every session.</p>
            <p className="mt-3">- Dual-control vehicle and safety monitoring.</p>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}

export default Courses;
