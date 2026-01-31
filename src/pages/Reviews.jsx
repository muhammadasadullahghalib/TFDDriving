import PageHeader from '../components/PageHeader';
import RatingPanel from '../components/RatingPanel';
import TestimonialCard from '../components/TestimonialCard';
import CTASection from '../components/CTASection';
import routeImage from '../assets/route.svg';
import shieldImage from '../assets/shield.svg';

const reviews = [
  {
    name: 'Samir V.',
    quote: 'No yelling, just clear steps. I finally felt in control on the highway.',
    rating: 10,
    context: 'Highway coaching',
  },
  {
    name: 'Elena M.',
    quote: 'They matched me with an instructor who understands anxiety. Huge difference.',
    rating: 10,
    context: 'Anxiety support',
  },
  {
    name: 'Kiara T.',
    quote: 'The mock test felt exactly like the real thing. Passed the next day.',
    rating: 9,
    context: 'Mock road test',
  },
  {
    name: 'Marcus W.',
    quote: 'Loved the evening lessons and the focus on defensive driving.',
    rating: 9,
    context: 'After work lessons',
  },
];

function Reviews() {
  return (
    <div className="space-y-16 pb-20">
      <PageHeader
        eyebrow="Reviews"
        title="Rated 10/10 by drivers who were once nervous too."
        description="Real feedback from students who wanted confidence, calm coaching, and test-day success."
      />

      <section className="mx-auto max-w-6xl px-6">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <RatingPanel />
          <div className="grid gap-4">
            <img
              src={routeImage}
              alt="Route planning"
              className="w-full rounded-3xl bg-white/80 p-4"
              data-aos="fade-left"
            />
            <img
              src={shieldImage}
              alt="Safety badge"
              className="w-full rounded-3xl bg-white/80 p-4"
              data-aos="fade-left"
              data-aos-delay="120"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6">
        <div className="grid gap-6 md:grid-cols-2">
          {reviews.map((review, index) => (
            <TestimonialCard
              key={review.name}
              {...review}
              aos={index % 2 === 0 ? 'fade-right' : 'fade-left'}
              delay={index * 100}
            />
          ))}
        </div>
      </section>

      <CTASection />
    </div>
  );
}

export default Reviews;
