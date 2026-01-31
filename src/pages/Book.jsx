import PageHeader from '../components/PageHeader';
import carImage from '../assets/car.svg';
import steeringImage from '../assets/steering.svg';

function Book() {
  return (
    <div className="space-y-16 pb-20">
      <PageHeader
        eyebrow="Book"
        title="Reserve your first lesson in minutes."
        description="Share your availability and we will confirm your instructor, car, and pickup location."
      />

      <section className="mx-auto grid max-w-6xl gap-8 px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <form className="card space-y-4" data-aos="fade-right">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs uppercase tracking-[0.3em] text-steel/60">First name</label>
              <input
                type="text"
                placeholder="Jordan"
                className="mt-2 w-full rounded-2xl border border-asphalt/10 bg-white/80 px-4 py-3 text-sm"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-[0.3em] text-steel/60">Last name</label>
              <input
                type="text"
                placeholder="Lee"
                className="mt-2 w-full rounded-2xl border border-asphalt/10 bg-white/80 px-4 py-3 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="text-xs uppercase tracking-[0.3em] text-steel/60">Preferred course</label>
            <select className="mt-2 w-full rounded-2xl border border-asphalt/10 bg-white/80 px-4 py-3 text-sm">
              <option>Confidence Kickstart</option>
              <option>Road Test Ready</option>
              <option>City + Freeway Mastery</option>
              <option>Express Skills Tune-up</option>
            </select>
          </div>
          <div>
            <label className="text-xs uppercase tracking-[0.3em] text-steel/60">Best days</label>
            <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                <label
                  key={day}
                  className="flex items-center gap-2 rounded-2xl border border-asphalt/10 bg-white/80 px-3 py-2"
                >
                  <input type="checkbox" className="accent-asphalt" />
                  {day}
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="text-xs uppercase tracking-[0.3em] text-steel/60">Notes</label>
            <textarea
              rows="4"
              placeholder="Pickup address, driving experience, or any requests."
              className="mt-2 w-full rounded-2xl border border-asphalt/10 bg-white/80 px-4 py-3 text-sm"
            />
          </div>
          <button type="submit" className="btn-primary w-full">
            Request booking
          </button>
        </form>

        <div className="space-y-6">
          <div className="card" data-aos="fade-left">
            <h3 className="text-xl">What happens next?</h3>
            <p className="mt-3 text-sm text-steel/70">
              We call within one business day to confirm your pickup, instructor match, and lesson plan.
            </p>
          </div>
          <div className="card" data-aos="fade-left" data-aos-delay="120">
            <h3 className="text-xl">Bring to the first lesson</h3>
            <ul className="mt-3 space-y-2 text-sm text-steel/70">
              <li>- Learner's permit or license</li>
              <li>- Comfortable shoes</li>
              <li>- A list of any driving questions</li>
            </ul>
          </div>
          <div className="card" data-aos="fade-left" data-aos-delay="200">
            <h3 className="text-xl">Need a rush booking?</h3>
            <p className="mt-3 text-sm text-steel/70">Call us for same-week slots: (555) 210-7744.</p>
          </div>
          <div className="grid gap-4">
            <img
              src={carImage}
              alt="Training car"
              className="w-full rounded-3xl bg-white/80 p-4"
              data-aos="fade-up"
            />
            <img
              src={steeringImage}
              alt="Steering wheel"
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

export default Book;
