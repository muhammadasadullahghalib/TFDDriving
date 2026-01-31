import { Clock, ShieldCheck, Star } from 'lucide-react';

const tagIcons = {
  Beginner: ShieldCheck,
  Popular: Star,
  Refresh: Clock,
  Advanced: ShieldCheck,
  Family: Star,
  Weekend: Clock,
};

function CourseCard({ title, hours, description, tag, aos = 'fade-up', delay = 0 }) {
  const Icon = tagIcons[tag] || ShieldCheck;

  return (
    <div className="card flex h-full flex-col gap-4" data-aos={aos} data-aos-delay={delay}>
      <span className="badge w-fit flex items-center gap-2" data-aos="fade-down" data-aos-delay={delay + 50}>
        <Icon className="h-4 w-4" />
        {tag}
      </span>
      <h3 className="text-xl" data-aos="fade-right" data-aos-delay={delay + 100}>{title}</h3>
      <p className="text-sm text-steel/70" data-aos="fade-up" data-aos-delay={delay + 150}>{description}</p>
      <div className="mt-auto flex items-center justify-between text-sm font-semibold text-steel">
        <span>{hours}</span>
        <span className="text-asphalt">Learn more</span>
      </div>
    </div>
  );
}

export default CourseCard;
