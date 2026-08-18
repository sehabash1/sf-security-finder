import { useState } from "react";
import { guards, reviews } from "../data/guards";

export default function GuardProfile({ guardId, onBack, onBookingSubmit }) {
  const guard = guards.find((g) => g.id === guardId);
  const guardReviews = reviews[guardId] || [];
  const [showBooking, setShowBooking] = useState(false);
  const [form, setForm] = useState({ date: "", hours: 4, location: "", notes: "" });
  const [submitted, setSubmitted] = useState(false);

  if (!guard) return null;

  const estimate = (guard.hourlyRate * form.hours).toFixed(0);

  function handleSubmit(e) {
    e.preventDefault();
    onBookingSubmit({
      id: `b${Date.now()}`,
      guardId: guard.id,
      client: "You",
      date: form.date,
      hours: Number(form.hours),
      status: "pending",
      location: form.location,
    });
    setSubmitted(true);
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <button onClick={onBack} className="text-[13px] font-medium mb-6 flex items-center gap-1" style={{ color: "var(--slate)" }}>
        ← Back to search
      </button>

      <div className="badge-texture bg-white rounded-xl border shadow-sm p-8" style={{ borderTop: "4px solid var(--brass)", borderColor: "rgba(20,33,61,0.1)" }}>
        <div className="flex items-start gap-5">
          <div className="flex items-center justify-center rounded-full font-display font-semibold text-white shrink-0"
            style={{ width: 80, height: 80, background: "var(--ink)", fontSize: 26 }}>
            {guard.photo}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-display font-semibold text-2xl" style={{ color: "var(--ink)" }}>{guard.name}</h1>
              {guard.verified && (
                <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full flex items-center gap-1" style={{ color: "var(--verified)", background: "rgba(58,125,92,0.1)" }}>
                  ✓ VERIFIED
                </span>
              )}
              {guard.armed && (
                <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full" style={{ color: "var(--alert)", background: "rgba(193,68,46,0.08)" }}>
                  ARMED
                </span>
              )}
            </div>
            <p className="font-mono text-[12px] mt-1" style={{ color: "var(--slate)" }}>
              {guard.licenseNumber} &middot; expires {guard.licenseExpires}
            </p>
            <div className="flex items-center gap-1 mt-2 text-[14px]">
              <span style={{ color: "var(--brass)" }}>★</span>
              <span className="font-medium">{guard.rating}</span>
              <span style={{ color: "var(--slate)" }}>({guard.reviewCount} reviews)</span>
              <span className="mx-2" style={{ color: "var(--slate)" }}>&middot;</span>
              <span style={{ color: "var(--slate)" }}>{guard.yearsExperience} yrs experience</span>
              <span className="mx-2" style={{ color: "var(--slate)" }}>&middot;</span>
              <span style={{ color: "var(--slate)" }}>{guard.neighborhood}</span>
            </div>
          </div>
          <div className="text-right shrink-0">
            <div className="font-display font-semibold text-2xl">${guard.hourlyRate}<span className="text-sm font-normal" style={{ color: "var(--slate)" }}>/hr</span></div>
            <button
              onClick={() => setShowBooking(true)}
              className="mt-2 px-5 py-2.5 rounded-lg font-medium text-[14px] text-white"
              style={{ background: "var(--ink)" }}
            >
              Request booking
            </button>
          </div>
        </div>

        <p className="mt-6 text-[14px] leading-relaxed" style={{ color: "var(--ink)" }}>{guard.bio}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {guard.specialties.map((s) => (
            <span key={s} className="text-[11px] font-medium px-2.5 py-1 rounded" style={{ background: "var(--fog)", color: "var(--ink)" }}>{s}</span>
          ))}
        </div>
      </div>

      {/* Reviews */}
      <div className="mt-8">
        <h2 className="font-display font-semibold text-lg mb-4">Reviews</h2>
        {guardReviews.length === 0 ? (
          <p className="text-[13px]" style={{ color: "var(--slate)" }}>No reviews yet.</p>
        ) : (
          <div className="space-y-3">
            {guardReviews.map((r, i) => (
              <div key={i} className="bg-white rounded-lg border p-4" style={{ borderColor: "rgba(20,33,61,0.1)" }}>
                <div className="flex items-center justify-between">
                  <span className="font-medium text-[13px]">{r.author}</span>
                  <span className="text-[12px]" style={{ color: "var(--slate)" }}>{r.date}</span>
                </div>
                <div className="text-[13px] mt-1" style={{ color: "var(--brass)" }}>{"★".repeat(r.rating)}</div>
                <p className="text-[13px] mt-1.5" style={{ color: "var(--ink)" }}>{r.text}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Booking modal */}
      {showBooking && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50" onClick={() => !submitted && setShowBooking(false)}>
          <div className="bg-white rounded-xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
            {submitted ? (
              <div className="text-center py-6">
                <div className="text-3xl mb-2" style={{ color: "var(--verified)" }}>✓</div>
                <h3 className="font-display font-semibold text-lg">Request sent</h3>
                <p className="text-[13px] mt-2" style={{ color: "var(--slate)" }}>
                  {guard.name} will confirm within 24 hours. Check the admin dashboard to track status.
                </p>
                <button onClick={onBack} className="mt-4 px-4 py-2 rounded-lg text-white text-[13px] font-medium" style={{ background: "var(--ink)" }}>
                  Back to search
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 className="font-display font-semibold text-lg mb-1">Book {guard.name}</h3>
                <p className="text-[12px] mb-4" style={{ color: "var(--slate)" }}>${guard.hourlyRate}/hr &middot; {guard.neighborhood}</p>

                <label className="block text-[12px] font-medium mb-1">Date</label>
                <input required type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border text-[14px] mb-3" style={{ borderColor: "rgba(20,33,61,0.15)" }} />

                <label className="block text-[12px] font-medium mb-1">Hours needed</label>
                <input required type="number" min="1" value={form.hours} onChange={(e) => setForm({ ...form, hours: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border text-[14px] mb-3" style={{ borderColor: "rgba(20,33,61,0.15)" }} />

                <label className="block text-[12px] font-medium mb-1">Location</label>
                <input required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })}
                  placeholder="Address or venue name"
                  className="w-full px-3 py-2 rounded-lg border text-[14px] mb-3" style={{ borderColor: "rgba(20,33,61,0.15)" }} />

                <label className="block text-[12px] font-medium mb-1">Notes (optional)</label>
                <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  rows={2}
                  className="w-full px-3 py-2 rounded-lg border text-[14px] mb-4" style={{ borderColor: "rgba(20,33,61,0.15)" }} />

                <div className="flex items-baseline justify-between mb-4 pt-3 border-t" style={{ borderColor: "rgba(20,33,61,0.1)" }}>
                  <span className="text-[13px]" style={{ color: "var(--slate)" }}>Estimated total</span>
                  <span className="font-display font-semibold text-lg">${estimate}</span>
                </div>

                <div className="flex gap-2">
                  <button type="button" onClick={() => setShowBooking(false)}
                    className="flex-1 px-4 py-2.5 rounded-lg text-[13px] font-medium border" style={{ borderColor: "rgba(20,33,61,0.15)", color: "var(--ink)" }}>
                    Cancel
                  </button>
                  <button type="submit"
                    className="flex-1 px-4 py-2.5 rounded-lg text-[13px] font-medium text-white" style={{ background: "var(--ink)" }}>
                    Send request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
