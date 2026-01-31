import { Route, ShieldCheck, Gauge, Clock, Star } from 'lucide-react';

const stats = [
  { value: '98%', label: 'Pass rate in first attempt', icon: ShieldCheck },
  { value: '10/10', label: 'Average student rating', icon: Star },
  { value: '42', label: 'Weekly road-test slots', icon: Clock },
  { value: '7', label: 'Modern dual-control cars', icon: Gauge },
];

function StatsStrip() {
  return (
    <section className="mx-auto -mt-12 max-w-6xl px-6" data-aos="fade-up">
      <div className="grid gap-6 rounded-3xl border border-white/80 bg-white/80 p-6 shadow-glow backdrop-blur md:grid-cols-4">
        {stats.map((stat, index) => (
          <div key={stat.label} className="text-center" data-aos="fade-up" data-aos-delay={index * 80}>
            <div className="mx-auto mb-3 grid h-10 w-10 place-items-center rounded-2xl bg-asphalt text-white">
              <stat.icon className="h-5 w-5" />
            </div>
            <p className="text-3xl font-semibold text-asphalt">{stat.value}</p>
            <p className="mt-2 text-xs uppercase tracking-[0.2em] text-steel/60">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default StatsStrip;
