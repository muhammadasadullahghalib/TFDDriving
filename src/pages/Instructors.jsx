import PageHeader from '../components/PageHeader';
import InstructorCard from '../components/InstructorCard';
import coachImage from '../assets/coach.svg';
import roadImage from '../assets/road.svg';
import carImage from '../assets/car.svg';
import shieldImage from '../assets/shield.svg';
import steeringImage from '../assets/steering.svg';
import CTASection from '../components/CTASection';

const instructors = [
  {
    name: 'Harper Nunez',
    role: 'Lead Instructor',
    focus: 'Known for calm freeway coaching and lane-change confidence building.',
    image: coachImage,
  },
  {
    name: 'Avery Park',
    role: 'Road Test Specialist',
    focus: 'Mock-test specialist with a 98% pass rate for first-time testers.',
    image: roadImage,
  },
  {
    name: 'Noah Grant',
    role: 'City Routes Coach',
    focus: 'Teaches downtown and night driving with steady, clear direction.',
    image: carImage,
  },
];

function Instructors() {
  return (
    <div className="space-y-16 pb-20">
      <PageHeader
        eyebrow="Instructors"
        title="Your calm, certified co-pilots."
        description="Our team is trained in anxiety-aware coaching, defensive driving, and real-world route planning."
      />

      <section className="mx-auto max-w-6xl px-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {instructors.map((instructor, index) => (
            <InstructorCard
              key={instructor.name}
              {...instructor}
              aos={index % 2 === 0 ? 'fade-up' : 'fade-down'}
              delay={index * 100}
            />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <img
            src={shieldImage}
            alt="Safety badge"
            className="w-full rounded-3xl bg-white/80 p-6 shadow-glow"
            data-aos="fade-right"
          />
          <div className="card" data-aos="fade-left">
            <p className="text-xs uppercase tracking-[0.3em] text-steel/60">Training focus</p>
            <h2 className="mt-4 text-2xl">Safety-first coaching for every student.</h2>
            <p className="mt-3 text-sm text-steel/70">
              Each instructor completes monthly refreshers on defensive driving, anxiety support,
              and coaching clarity.
            </p>
            <div className="mt-4 grid gap-2 text-sm text-steel/70">
              <p>- Weekly ride-alongs for quality.</p>
              <p>- Clear feedback after every session.</p>
              <p>- Calm communication and pacing.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6">
        <div className="grid gap-6 rounded-3xl border border-white/70 bg-white/80 p-8 shadow-glow lg:grid-cols-[1.1fr_0.9fr]">
          <div data-aos="fade-right">
            <p className="text-xs uppercase tracking-[0.3em] text-steel/60">Instructor standards</p>
            <h2 className="mt-4 text-2xl">We coach beyond the test.</h2>
            <p className="mt-3 text-sm text-steel/70">
              Every TFD. instructor completes ongoing training in defensive driving, student anxiety support,
              and safe-ride decision making.
            </p>
          </div>
          <div className="space-y-4" data-aos="fade-left">
            <img
              src={steeringImage}
              alt="Steering wheel"
              className="w-full rounded-3xl bg-white/80 p-4"
            />
            <div className="text-sm text-steel/70">
              <p>- Background-checked and state-certified.</p>
              <p className="mt-3">- Trauma-informed communication.</p>
              <p className="mt-3">- Weekly instructor ride-alongs for quality.</p>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}

export default Instructors;
