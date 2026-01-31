function PageHeader({ eyebrow, title, description, action }) {
  return (
    <section className="relative overflow-hidden bg-hero-gradient">
      <div className="mx-auto max-w-6xl px-6 pb-16 pt-12">
        <span className="badge" data-aos="fade-down">{eyebrow}</span>
        <h1 className="mt-6 text-4xl text-shadow md:text-5xl" data-aos="fade-right" data-aos-delay="100">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base text-steel/80" data-aos="fade-up" data-aos-delay="200">
          {description}
        </p>
        {action ? <div className="mt-6" data-aos="fade-up" data-aos-delay="300">{action}</div> : null}
      </div>
      <div className="absolute inset-x-0 bottom-0 h-2 bg-road-stripe" />
    </section>
  );
}

export default PageHeader;
