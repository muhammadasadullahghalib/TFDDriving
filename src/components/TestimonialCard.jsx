function TestimonialCard({ name, quote, rating, context, aos = 'fade-up', delay = 0 }) {
  return (
    <div className="card flex h-full flex-col gap-4" data-aos={aos} data-aos-delay={delay}>
      <div className="flex items-center justify-between text-sm text-steel/70">
        <span data-aos="fade-right" data-aos-delay={delay + 50}>{context}</span>
        <span className="font-semibold text-asphalt" data-aos="fade-left" data-aos-delay={delay + 100}>
          {rating}/10
        </span>
      </div>
      <p className="text-lg text-steel" data-aos="fade-up" data-aos-delay={delay + 150}>
        "{quote}"
      </p>
      <p className="mt-auto text-xs uppercase tracking-[0.3em] text-steel/60" data-aos="fade-down" data-aos-delay={delay + 200}>
        {name}
      </p>
    </div>
  );
}

export default TestimonialCard;
