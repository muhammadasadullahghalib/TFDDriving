import PageHeader from '../components/PageHeader';
import { Mail, MapPin, PhoneCall } from 'lucide-react';
import signalImage from '../assets/signal.svg';
import routeImage from '../assets/route.svg';

function Contact() {
  return (
    <div className="space-y-16 pb-20">
      <PageHeader
        eyebrow="Contact"
        title="Let's talk about your driving goals."
        description="Tell us your schedule and experience level, and we will build the right plan."
      />

      <section className="mx-auto grid max-w-6xl gap-8 px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <form className="card space-y-4" data-aos="fade-right">
          <div>
            <label className="text-xs uppercase tracking-[0.3em] text-steel/60">Full name</label>
            <input
              type="text"
              placeholder="Alex Rivera"
              className="mt-2 w-full rounded-2xl border border-asphalt/10 bg-white/80 px-4 py-3 text-sm"
            />
          </div>
          <div>
            <label className="text-xs uppercase tracking-[0.3em] text-steel/60">Email</label>
            <input
              type="email"
              placeholder="alex@email.com"
              className="mt-2 w-full rounded-2xl border border-asphalt/10 bg-white/80 px-4 py-3 text-sm"
            />
          </div>
          <div>
            <label className="text-xs uppercase tracking-[0.3em] text-steel/60">What do you need?</label>
            <textarea
              rows="4"
              placeholder="Tell us about your goals, schedule, or fears."
              className="mt-2 w-full rounded-2xl border border-asphalt/10 bg-white/80 px-4 py-3 text-sm"
            />
          </div>
          <button type="submit" className="btn-primary w-full">
            Send message
          </button>
        </form>

        <div className="space-y-6">
          <div className="card" data-aos="fade-left">
            <h3 className="text-xl">Studio hours</h3>
            <p className="mt-3 text-sm text-steel/70">Mon-Fri: 7:00 am - 9:00 pm</p>
            <p className="mt-2 text-sm text-steel/70">Sat-Sun: 8:00 am - 6:00 pm</p>
          </div>
          <div className="card" data-aos="fade-left" data-aos-delay="120">
            <h3 className="text-xl">Locations served</h3>
            <p className="mt-3 text-sm text-steel/70">
              Downtown, Northside, Lakeshore, Westfield, and the surrounding suburbs.
            </p>
          </div>
          <div className="card" data-aos="fade-left" data-aos-delay="200">
            <h3 className="text-xl">Quick contacts</h3>
            <p className="mt-3 flex items-center gap-2 text-sm text-steel/70"><PhoneCall className="h-4 w-4" /> (555) 210-7744</p>
            <p className="mt-2 flex items-center gap-2 text-sm text-steel/70"><Mail className="h-4 w-4" /> hello@tfd.com</p>
            <p className="mt-2 flex items-center gap-2 text-sm text-steel/70"><MapPin className="h-4 w-4" /> 1420 Sunset Ave, Suite 3</p>
          </div>
          <div className="grid gap-4">
            <img
              src={routeImage}
              alt="Service routes"
              className="w-full rounded-3xl bg-white/80 p-4"
              data-aos="fade-up"
            />
            <img
              src={signalImage}
              alt="Traffic signal"
              className="w-full rounded-3xl bg-white/80 p-4"
              data-aos="fade-up"
              data-aos-delay="120"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
