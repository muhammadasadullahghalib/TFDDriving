import { useState } from 'react';

const scores = Array.from({ length: 10 }, (_, index) => index + 1);

function RatingPanel() {
  const [score, setScore] = useState(10);
  const [name, setName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="card" data-aos="fade-right">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-steel/60" data-aos="fade-down">
            Rate Your Lesson
          </p>
          <h3 className="mt-2 text-2xl" data-aos="fade-right" data-aos-delay="100">
            How did TFD. do today?
          </h3>
          <p className="mt-2 text-sm text-steel/70" data-aos="fade-up" data-aos-delay="200">
            Tap a score (1-10). We read every note and improve weekly.
          </p>
        </div>
        <div className="rounded-2xl border border-asphalt/10 bg-white px-4 py-3 text-center" data-aos="fade-left" data-aos-delay="150">
          <p className="text-xs uppercase tracking-[0.3em] text-steel/50">Current Avg</p>
          <p className="text-2xl font-semibold text-asphalt">9.8 / 10</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
          {scores.map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setScore(value)}
              className={`rounded-xl border px-0 py-3 text-sm font-semibold transition ${
                score === value
                  ? 'border-asphalt bg-asphalt text-white'
                  : 'border-asphalt/20 bg-white text-steel hover:border-asphalt/40'
              }`}
            >
              {value}
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            type="text"
            placeholder="Your name (optional)"
            className="w-full rounded-2xl border border-asphalt/10 bg-white/80 px-4 py-3 text-sm"
          />
          <button type="submit" className="btn-primary w-full sm:w-auto">
            Send Rating
          </button>
        </div>
        {submitted && (
          <p className="rounded-2xl border border-asphalt/20 bg-white/80 px-4 py-3 text-sm text-steel/80">
            Thanks{name ? `, ${name}` : ''}! You rated us {score}/10. We appreciate you.
          </p>
        )}
      </form>
    </div>
  );
}

export default RatingPanel;
