import PageHeader from '../components/PageHeader';
import PricingCard from '../components/PricingCard';
import CTASection from '../components/CTASection';
import steeringImage from '../assets/steering.svg';
import routeImage from '../assets/route.svg';

const plans = [
  {
    title: 'Starter',
    price: '$189',
    features: ['2 lessons (3 hours)', 'Home pickup included', 'Digital progress notes'],
  },
  {
    title: 'Road Test Ready',
    price: '$469',
    features: ['6 lessons (9 hours)', 'Mock road test', 'Priority scheduling'],
    accent: true,
  },
  {
    title: 'Unlimited Week',
    price: '$699',
    features: ['Up to 10 lessons', 'Weekend sprint option', 'Road test day support'],
  },
];

function Pricing() {
  return (
    <div className="space-y-16 pb-20">
      <PageHeader
        eyebrow="Pricing"
        title="Simple plans. Premium support."
        description="Choose a plan that matches your goals. Need something custom? We build it in minutes."
      />

      <section className="mx-auto max-w-6xl px-6">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="card" data-aos="fade-right">
            <p className="text-xs uppercase tracking-[0.3em] text-steel/60">Value highlights</p>
            <h2 className="mt-4 text-2xl">Every plan includes premium coaching.</h2>
            <p className="mt-3 text-sm text-steel/70">
              Transparent pricing, flexible scheduling, and test-day support when you need it.
            </p>
            <div className="mt-4 grid gap-2 text-sm text-steel/70">
              <p>- Pick-up and drop-off included.</p>
              <p>- Custom lesson routes for your test center.</p>
              <p>- Progress updates after every drive.</p>
            </div>
          </div>
          <div className="grid gap-4">
            <img
              src={steeringImage}
              alt="Steering wheel"
              className="w-full rounded-3xl bg-white/80 p-4"
              data-aos="fade-left"
            />
            <img
              src={routeImage}
              alt="Driving route"
              className="w-full rounded-3xl bg-white/80 p-4"
              data-aos="fade-left"
              data-aos-delay="120"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <PricingCard
              key={plan.title}
              {...plan}
              aos={index % 2 === 0 ? 'fade-up' : 'fade-down'}
              delay={index * 100}
            />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6">
        <div className="grid gap-6 rounded-3xl border border-white/70 bg-white/80 p-8 shadow-glow lg:grid-cols-3">
          <div data-aos="fade-right">
            <p className="text-xs uppercase tracking-[0.3em] text-steel/60">Payment options</p>
            <h2 className="mt-4 text-2xl">Flexible and transparent.</h2>
          </div>
          <div className="text-sm text-steel/70" data-aos="fade-up" data-aos-delay="100">
            <p>- Pay per lesson or in bundles.</p>
            <p className="mt-3">- No cancellation fees with 24-hour notice.</p>
          </div>
          <div className="text-sm text-steel/70" data-aos="fade-left" data-aos-delay="200">
            <p>- Student and military discounts available.</p>
            <p className="mt-3">- Digital receipts for reimbursement.</p>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}

export default Pricing;
