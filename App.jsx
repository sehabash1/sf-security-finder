import { useState } from "react";
import SearchPage from "./components/SearchPage";
import GuardProfile from "./components/GuardProfile";
import AdminDashboard from "./components/AdminDashboard";
import { bookingRequests as initialBookings } from "./data/guards";

export default function App() {
  const [view, setView] = useState("search"); // search | profile | admin
  const [selectedGuardId, setSelectedGuardId] = useState(null);
  const [bookings, setBookings] = useState(initialBookings);

  function handleSelectGuard(id) {
    setSelectedGuardId(id);
    setView("profile");
  }

  function handleBookingSubmit(booking) {
    setBookings((prev) => [booking, ...prev]);
  }

  function handleUpdateBookingStatus(id, status) {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
  }

  return (
    <div className="min-h-screen" style={{ background: "var(--fog)" }}>
      <nav className="border-b sticky top-0 bg-[color:var(--fog)]/95 backdrop-blur z-40" style={{ borderColor: "rgba(20,33,61,0.1)" }}>
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <button onClick={() => setView("search")} className="flex items-center gap-2">
            <div className="w-7 h-7 rounded flex items-center justify-center font-display font-bold text-white text-[13px]" style={{ background: "var(--ink)" }}>
              SF
            </div>
            <span className="font-display font-semibold text-[15px]" style={{ color: "var(--ink)" }}>
              Guard Roster
            </span>
          </button>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setView("search")}
              className="px-3 py-1.5 rounded-lg text-[13px] font-medium"
              style={{ color: view === "search" || view === "profile" ? "var(--ink)" : "var(--slate)", background: view === "search" || view === "profile" ? "white" : "transparent" }}
            >
              Find a guard
            </button>
            <button
              onClick={() => setView("admin")}
              className="px-3 py-1.5 rounded-lg text-[13px] font-medium"
              style={{ color: view === "admin" ? "var(--ink)" : "var(--slate)", background: view === "admin" ? "white" : "transparent" }}
            >
              Admin
            </button>
          </div>
        </div>
      </nav>

      {view === "search" && <SearchPage onSelectGuard={handleSelectGuard} />}
      {view === "profile" && (
        <GuardProfile
          guardId={selectedGuardId}
          onBack={() => setView("search")}
          onBookingSubmit={handleBookingSubmit}
        />
      )}
      {view === "admin" && (
        <AdminDashboard bookings={bookings} onUpdateBookingStatus={handleUpdateBookingStatus} />
      )}

      <footer className="border-t mt-16 py-8 text-center text-[12px]" style={{ borderColor: "rgba(20,33,61,0.1)", color: "var(--slate)" }}>
        Demo project — all guard profiles, license numbers, and reviews are fictional.
      </footer>
    </div>
  );
}
