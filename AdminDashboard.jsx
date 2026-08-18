import { useState } from "react";
import { guards as initialGuards } from "../data/guards";

export default function AdminDashboard({ bookings, onUpdateBookingStatus }) {
  const [guards] = useState(initialGuards);
  const [tab, setTab] = useState("bookings");

  const guardById = Object.fromEntries(guards.map((g) => [g.id, g]));
  const pending = bookings.filter((b) => b.status === "pending");
  const confirmed = bookings.filter((b) => b.status === "confirmed");
  const totalRevenue = confirmed.reduce((sum, b) => sum + b.hours * (guardById[b.guardId]?.hourlyRate || 0), 0);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <p className="font-mono text-[11px] tracking-widest uppercase mb-1" style={{ color: "var(--brass)" }}>Internal</p>
      <h1 className="font-display font-semibold text-2xl mb-6" style={{ color: "var(--ink)" }}>Admin dashboard</h1>

      {/* Stat cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        {[
          { label: "Total guards", value: guards.length },
          { label: "Pending requests", value: pending.length },
          { label: "Confirmed bookings", value: confirmed.length },
          { label: "Confirmed revenue", value: `$${totalRevenue.toLocaleString()}` },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-lg border p-4" style={{ borderColor: "rgba(20,33,61,0.1)" }}>
            <div className="font-display font-semibold text-xl" style={{ color: "var(--ink)" }}>{s.value}</div>
            <div className="text-[12px] mt-1" style={{ color: "var(--slate)" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-4 border-b" style={{ borderColor: "rgba(20,33,61,0.1)" }}>
        {[["bookings", "Bookings"], ["guards", "Guard roster"]].map(([key, label]) => (
          <button key={key} onClick={() => setTab(key)}
            className="px-4 py-2.5 text-[13px] font-medium relative"
            style={{ color: tab === key ? "var(--ink)" : "var(--slate)" }}>
            {label}
            {tab === key && <div className="absolute bottom-0 left-0 right-0 h-0.5" style={{ background: "var(--brass)" }} />}
          </button>
        ))}
      </div>

      {tab === "bookings" && (
        <div className="bg-white rounded-lg border overflow-hidden" style={{ borderColor: "rgba(20,33,61,0.1)" }}>
          <table className="w-full text-[13px]">
            <thead>
              <tr style={{ background: "var(--fog)" }}>
                {["Client", "Guard", "Date", "Hours", "Location", "Status", ""].map((h) => (
                  <th key={h} className="text-left px-4 py-2.5 font-medium" style={{ color: "var(--slate)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {bookings.length === 0 && (
                <tr><td colSpan={7} className="text-center py-8" style={{ color: "var(--slate)" }}>No booking requests yet.</td></tr>
              )}
              {bookings.map((b) => (
                <tr key={b.id} className="border-t" style={{ borderColor: "rgba(20,33,61,0.08)" }}>
                  <td className="px-4 py-3">{b.client}</td>
                  <td className="px-4 py-3">{guardById[b.guardId]?.name || "—"}</td>
                  <td className="px-4 py-3">{b.date}</td>
                  <td className="px-4 py-3">{b.hours}h</td>
                  <td className="px-4 py-3" style={{ color: "var(--slate)" }}>{b.location}</td>
                  <td className="px-4 py-3">
                    <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded-full"
                      style={{
                        color: b.status === "confirmed" ? "var(--verified)" : "var(--brass)",
                        background: b.status === "confirmed" ? "rgba(58,125,92,0.1)" : "rgba(176,141,87,0.12)",
                      }}>
                      {b.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {b.status === "pending" && (
                      <div className="flex gap-1.5">
                        <button onClick={() => onUpdateBookingStatus(b.id, "confirmed")}
                          className="text-[11px] font-medium px-2.5 py-1 rounded text-white" style={{ background: "var(--verified)" }}>
                          Confirm
                        </button>
                        <button onClick={() => onUpdateBookingStatus(b.id, "declined")}
                          className="text-[11px] font-medium px-2.5 py-1 rounded border" style={{ borderColor: "rgba(20,33,61,0.15)", color: "var(--slate)" }}>
                          Decline
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "guards" && (
        <div className="bg-white rounded-lg border overflow-hidden" style={{ borderColor: "rgba(20,33,61,0.1)" }}>
          <table className="w-full text-[13px]">
            <thead>
              <tr style={{ background: "var(--fog)" }}>
                {["Name", "License #", "Expires", "Status", "Rate", "Rating"].map((h) => (
                  <th key={h} className="text-left px-4 py-2.5 font-medium" style={{ color: "var(--slate)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {guards.map((g) => (
                <tr key={g.id} className="border-t" style={{ borderColor: "rgba(20,33,61,0.08)" }}>
                  <td className="px-4 py-3 font-medium">{g.name}</td>
                  <td className="px-4 py-3 font-mono text-[12px]" style={{ color: "var(--slate)" }}>{g.licenseNumber}</td>
                  <td className="px-4 py-3" style={{ color: "var(--slate)" }}>{g.licenseExpires}</td>
                  <td className="px-4 py-3">
                    <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded-full"
                      style={{
                        color: g.verified ? "var(--verified)" : "var(--alert)",
                        background: g.verified ? "rgba(58,125,92,0.1)" : "rgba(193,68,46,0.08)",
                      }}>
                      {g.verified ? "VERIFIED" : "PENDING"}
                    </span>
                  </td>
                  <td className="px-4 py-3">${g.hourlyRate}/hr</td>
                  <td className="px-4 py-3">★ {g.rating}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
