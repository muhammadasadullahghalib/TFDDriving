function InstructorCard({ name, role, focus, image, aos = 'fade-up', delay = 0 }) {
  return (
    <div className="card flex flex-col gap-4" data-aos={aos} data-aos-delay={delay}>
      <div className="overflow-hidden rounded-2xl bg-sky/60">
        <img src={image} alt={name} className="h-48 w-full object-cover" />
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-steel/60" data-aos="fade-down" data-aos-delay={delay + 50}>
          {role}
        </p>
        <h3 className="mt-2 text-xl" data-aos="fade-right" data-aos-delay={delay + 100}>{name}</h3>
        <p className="mt-2 text-sm text-steel/70" data-aos="fade-up" data-aos-delay={delay + 150}>{focus}</p>
      </div>
    </div>
  );
}

export default InstructorCard;
