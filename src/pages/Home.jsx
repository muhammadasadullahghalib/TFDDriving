import { NavLink } from 'react-router-dom';
import { ShieldCheck, Route, Car } from 'lucide-react';
import carImage from '../assets/car.svg';
import roadImage from '../assets/road.svg';
import coachImage from '../assets/coach.svg';
import routeImage from '../assets/route.svg';
import steeringImage from '../assets/steering.svg';
import shieldImage from '../assets/shield.svg';
import signalImage from '../assets/signal.svg';
import StatsStrip from '../components/StatsStrip';
import CourseCard from '../components/CourseCard';
import TestimonialCard from '../components/TestimonialCard';
import RatingPanel from '../components/RatingPanel';
import CTASection from '../components/CTASection';

const features = [
  {
    title: 'Calm, focused coaching',
    description: 'Lesson pacing based on your confidence level, not a timer.',
    icon: ShieldCheck,
  },
  {
    title: 'City + highway mastery',
    description: 'Structured routes for downtown, freeway merges, and night driving.',
    icon: Route,
  },
  {
    title: 'Modern dual-control cars',
    description: 'Safe, comfortable, and maintained after every lesson.',
    icon: Car,
  },
];

const courses = [
  {
    title: 'Confidence Kickstart',
    hours: '4 lessons - 6 hours',
    description: 'Perfect for nervous beginners who want a steady first step.',
    tag: 'Beginner',
  },
  {
    title: 'Road Test Ready',
    hours: '6 lessons - 9 hours',
    description: 'Parallel parking, lane changes, mock road test, and feedback.',
    tag: 'Popular',
  },
  {
    title: 'Express Skills Tune-up',
    hours: '2 lessons - 3 hours',
    description: 'Ideal for drivers returning after a long break.',
    tag: 'Refresh',
  },
];

const testimonials = [
  {
    name: 'Maya R.',
    quote: 'I went from shaky to confident in three weeks. The calm coaching is real.',
    rating: 10,
    context: 'First-time driver',
  },
  {
    name: 'Jordan P.',
    quote: 'We practiced every route the examiner loves. Passed on my first try.',
    rating: 10,
    context: 'Road test prep',
  },
  {
    name: 'Luis A.',
    quote: 'The pickup and drop-off made this so easy to fit around work.',
    rating: 9,
    context: 'Evening lessons',
  },
];

const steps = [
  {
    title: 'Tell us your schedule',
    description: 'Pick weekdays, weekends, or evenings. We confirm within 24 hours.',
  },
  {
    title: 'Meet your instructor',
    description: 'We match you with a calm coach who fits your pace and goals.',
  },
  {
    title: 'Pass with confidence',
    description: 'Mock tests, route practice, and feedback after every lesson.',
  },
];

const fleet = [
  {
    title: 'Dual-control safety',
    description: 'Every car includes instructor brakes for peace of mind.',
    image: shieldImage,
  },
  {
    title: 'Clean, modern vehicles',
    description: 'Detailed after every lesson and serviced weekly.',
    image: steeringImage,
  },
  {
    title: 'Flexible pickup zones',
    description: 'Home, campus, or work pickup at no extra cost.',
    image: signalImage,
  },
];

const faqs = [
  {
    question: 'How quickly can I start?',
    answer: 'Most students begin within 3 to 5 days depending on availability.',
  },
  {
    question: 'Do you help with the road test?',
    answer: 'Yes. We run mock exams and can provide a car for the test day.',
  },
  {
    question: 'What if I am nervous?',
    answer: 'We specialize in calm coaching and take lessons at your pace.',
  },
];

function Home() {
  return (
    <div className="space-y-20 pb-20">
      <section className="bg-hero-gradient">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <span className="badge" data-aos="fade-down">Trusted 10/10 by new drivers</span>
            <h1 className="mt-6 text-4xl text-shadow md:text-6xl" data-aos="fade-right" data-aos-delay="100">
              Master the road with calm, modern coaching.
            </h1>
            <p className="mt-4 max-w-xl text-base text-steel/80" data-aos="fade-up" data-aos-delay="200">
              TFD. turns first lessons into confident habits. Flexible pickup, city-tested routes,
              and instructors who meet you exactly where you are.
            </p>
            <div className="mt-8 flex flex-wrap gap-3" data-aos="fade-up" data-aos-delay="300">
              <NavLink to="/book" className="btn-primary">
                Book your first lesson
              </NavLink>
              <NavLink to="/courses" className="btn-ghost">
                View courses
              </NavLink>
            </div>
          </div>
          <div className="relative" data-aos="fade-left" data-aos-delay="200">
            <div className="absolute -top-6 left-6 hidden rounded-2xl bg-white/90 px-4 py-3 text-xs uppercase tracking-[0.3em] text-steel/70 shadow-glow lg:block">
              98% pass rate
            </div>
            <img src={carImage} alt="Training car" className="w-full rounded-3xl shadow-neon" />
          </div>
        </div>
      </section>

      <StatsStrip />

      <section className="mx-auto grid max-w-6xl gap-8 px-6 lg:grid-cols-[1fr_1fr]">
        <div className="space-y-6">
          <h2 className="text-3xl" data-aos="fade-right">Everything you need to feel test-day ready.</h2>
          <p className="text-sm text-steel/70" data-aos="fade-up" data-aos-delay="100">
            Structured lessons, supportive instructors, and real-world routes that build your
            confidence quickly.
          </p>
          <div className="grid gap-4">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="card"
                data-aos={index % 2 === 0 ? 'fade-right' : 'fade-left'}
                data-aos-delay={index * 80}
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-2xl bg-asphalt text-white">
                    <feature.icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg" data-aos="fade-right" data-aos-delay={index * 80 + 50}>
                    {feature.title}
                  </h3>
                </div>
                <p className="mt-2 text-sm text-steel/70" data-aos="fade-up" data-aos-delay={index * 80 + 100}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="grid gap-6">
          <img src={roadImage} alt="Road illustration" className="w-full rounded-3xl shadow-glow" data-aos="fade-left" />
          <img
            src={coachImage}
            alt="Instructor illustration"
            className="w-full rounded-3xl shadow-glow"
            data-aos="fade-left"
            data-aos-delay="120"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-steel/60" data-aos="fade-down">Courses</p>
            <h2 className="mt-3 text-3xl" data-aos="fade-right" data-aos-delay="100">
              Choose the path that fits your timeline.
            </h2>
          </div>
          <NavLink to="/courses" className="btn-ghost" data-aos="fade-left" data-aos-delay="150">
            See all courses
          </NavLink>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {courses.map((course, index) => (
            <CourseCard key={course.title} {...course} aos={index % 2 === 0 ? 'fade-up' : 'fade-down'} delay={index * 100} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6">
        <div className="grid gap-8 rounded-3xl border border-white/70 bg-white/80 p-8 shadow-glow lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-steel/60" data-aos="fade-down">How it works</p>
            <h2 className="mt-3 text-3xl" data-aos="fade-right" data-aos-delay="100">
              A clear path from lesson one to license.
            </h2>
            <p className="mt-3 text-sm text-steel/70" data-aos="fade-up" data-aos-delay="200">
              We keep things simple. Book, drive, and track progress without the stress.
            </p>
            <img
              src={routeImage}
              alt="Driving route"
              className="mt-6 w-full rounded-3xl bg-white/80 p-4"
              data-aos="zoom-in"
              data-aos-delay="250"
            />
          </div>
          <div className="grid gap-4">
            {steps.map((step, index) => (
              <div key={step.title} className="card" data-aos={index % 2 === 0 ? 'fade-right' : 'fade-left'} data-aos-delay={index * 100}>
                <p className="text-xs uppercase tracking-[0.3em] text-steel/60">
                  Step {index + 1}
                </p>
                <h3 className="mt-2 text-lg">{step.title}</h3>
                <p className="mt-2 text-sm text-steel/70">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-steel/60" data-aos="fade-down">Fleet and pickup</p>
            <h2 className="mt-3 text-3xl" data-aos="fade-right" data-aos-delay="100">
              Safe rides, clean cars, flexible pickups.
            </h2>
          </div>
          <NavLink to="/contact" className="btn-ghost" data-aos="fade-left" data-aos-delay="150">
            Ask about locations
          </NavLink>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {fleet.map((item, index) => (
            <div key={item.title} className="card" data-aos={index === 0 ? 'fade-right' : index === 1 ? 'fade-up' : 'fade-left'} data-aos-delay={index * 100}>
              <img
                src={item.image}
                alt={item.title}
                className="h-40 w-full rounded-2xl bg-white/80 p-3"
              />
              <h3 className="mt-4 text-lg">{item.title}</h3>
              <p className="mt-2 text-sm text-steel/70">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-steel/60" data-aos="fade-down">FAQ</p>
            <h2 className="mt-3 text-3xl" data-aos="fade-right" data-aos-delay="100">
              Quick answers for new drivers.
            </h2>
            <p className="mt-3 text-sm text-steel/70" data-aos="fade-up" data-aos-delay="200">
              Still unsure? Reach out and we will walk you through options.
            </p>
            <img
              src={signalImage}
              alt="Traffic signal"
              className="mt-6 w-full rounded-3xl bg-white/80 p-4"
              data-aos="zoom-in"
              data-aos-delay="250"
            />
          </div>
          <div className="grid gap-4">
            {faqs.map((faq, index) => (
              <div key={faq.question} className="card" data-aos={index % 2 === 0 ? 'fade-left' : 'fade-right'} data-aos-delay={index * 100}>
                <h3 className="text-lg">{faq.question}</h3>
                <p className="mt-2 text-sm text-steel/70">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <RatingPanel />
          <div className="grid gap-6">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard
                key={testimonial.name}
                {...testimonial}
                aos={index % 2 === 0 ? 'fade-left' : 'fade-right'}
                delay={index * 100}
              />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}

export default Home;
