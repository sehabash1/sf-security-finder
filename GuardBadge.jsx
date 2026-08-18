export default function GuardBadge({ guard, onClick, compact = false }) {
  const initials = guard.photo;

  return (
    <div
      onClick={onClick}
      className={`badge-texture relative bg-white rounded-lg border border-[color:var(--slate)]/20 shadow-sm hover:shadow-md transition-shadow cursor-pointer overflow-hidden ${compact ? "p-4" : "p-5"}`}
      style={{ borderTop: "3px solid var(--brass)" }}
    >
      {/* Verified seal */}
      {guard.verified ? (
        <div className="absolute top-3 right-3 flex items-center gap-1 text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full" style={{ color: "var(--verified)", background: "rgba(58,125,92,0.1)" }}>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none"><path d="M9 12l2 2 4-4M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4z" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          VERIFIED
        </div>
      ) : (
        <div className="absolute top-3 right-3 text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full" style={{ color: "var(--alert)", background: "rgba(193,68,46,0.1)" }}>
          PENDING
        </div>
      )}

      <div className="flex items-start gap-3">
        <div
          className="flex items-center justify-center rounded-full font-display font-semibold text-white shrink-0"
          style={{ width: compact ? 44 : 56, height: compact ? 44 : 56, background: "var(--ink)", fontSize: compact ? 15 : 18 }}
        >
          {initials}
        </div>
        <div className="min-w-0">
          <h3 className="font-display font-semibold text-[15px] leading-tight" style={{ color: "var(--ink)" }}>
            {guard.name}
          </h3>
          <p className="font-mono text-[11px] mt-0.5" style={{ color: "var(--slate)" }}>
            {guard.licenseNumber}
          </p>
          <div className="flex items-center gap-1 mt-1 text-[13px]">
            <span style={{ color: "var(--brass)" }}>★</span>
            <span className="font-medium">{guard.rating}</span>
            <span style={{ color: "var(--slate)" }}>({guard.reviewCount})</span>
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {guard.specialties.slice(0, compact ? 1 : 2).map((s) => (
          <span key={s} className="text-[10px] font-medium px-2 py-1 rounded" style={{ background: "var(--fog)", color: "var(--ink)" }}>
            {s}
          </span>
        ))}
        {guard.armed && (
          <span className="text-[10px] font-mono font-semibold px-2 py-1 rounded" style={{ background: "rgba(193,68,46,0.08)", color: "var(--alert)" }}>
            ARMED
          </span>
        )}
      </div>

      <div className="mt-3 flex items-baseline justify-between border-t pt-2.5" style={{ borderColor: "rgba(20,33,61,0.08)" }}>
        <span className="text-[12px]" style={{ color: "var(--slate)" }}>{guard.neighborhood}</span>
        <span className="font-display font-semibold text-[16px]">
          ${guard.hourlyRate}<span className="text-[11px] font-normal" style={{ color: "var(--slate)" }}>/hr</span>
        </span>
      </div>
    </div>
  );
}
