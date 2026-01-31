import { CheckCircle } from 'lucide-react';

function PricingCard({ title, price, features, accent, aos = 'fade-up', delay = 0 }) {
  return (
    <div
      className={`card flex h-full flex-col gap-4 ${accent ? 'border-asphalt/50 bg-white' : ''}`}
      data-aos={aos}
      data-aos-delay={delay}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-steel/60" data-aos="fade-down" data-aos-delay={delay + 50}>
            {title}
          </p>
          <p className="mt-3 text-3xl font-semibold text-asphalt" data-aos="fade-right" data-aos-delay={delay + 100}>
            {price}
          </p>
        </div>
        {accent ? <span className="badge" data-aos="fade-left" data-aos-delay={delay + 150}>Most Loved</span> : null}
      </div>
      <ul className="mt-2 space-y-2 text-sm text-steel/70">
        {features.map((item) => (
          <li key={item} className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-asphalt" />
            {item}
          </li>
        ))}
      </ul>
      <button type="button" className={accent ? 'btn-primary mt-auto' : 'btn-ghost mt-auto'}>
        Choose plan
      </button>
    </div>
  );
}

export default PricingCard;
