"use client";

import { useEffect, useState } from "react";

type Booking = {
  id: number;
  type: "stay" | "table";
  name: string;
  phone: string;
  room: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  specialRequest: string;
  nights: number;
  total: number;
  deposit: number;
  mpesaCode: string;
  status: string;
  createdAt: string;
};

export default function AdminBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [ready, setReady] = useState(false);

  function loadBookings() {
    try {
      const stored = JSON.parse(localStorage.getItem("obandaBookings") || "[]");
      setBookings(Array.isArray(stored) ? stored : []);
    } catch {
      setBookings([]);
    }
    setReady(true);
  }

  useEffect(() => {
    loadBookings();
    const onStorage = () => loadBookings();
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  function removeBooking(id: number) {
    if (!window.confirm("Delete this booking from this browser?")) return;
    const next = bookings.filter(booking => booking.id !== id);
    localStorage.setItem("obandaBookings", JSON.stringify(next));
    setBookings(next);
  }

  function clearBookings() {
    if (!window.confirm("Delete ALL bookings saved in this browser? This cannot be undone.")) return;
    localStorage.removeItem("obandaBookings");
    setBookings([]);
  }

  return (
    <main className="admin-page">
      <header className="admin-header">
        <a className="brand" href="/"><span className="brand-mark">O</span><span className="brand-word">OBANDA</span><span className="brand-sub">RESORT & RESTAURANT</span></a>
        <a className="admin-back" href="/">← Back to website</a>
      </header>
      <section className="admin-content">
        <p className="eyebrow">RESORT MANAGEMENT</p>
        <div className="admin-title-row"><div><h1>Booking requests</h1><p>Bookings saved on this browser</p></div><span className="admin-count">{bookings.length} total</span></div>
        <div className="admin-warning"><strong>Important:</strong> This is a localStorage demo. It only shows bookings saved in this same browser and device. It does not collect bookings made on guests’ other phones. This page has no password, so anyone with the URL can view or delete bookings stored here. M-PESA codes must be verified manually.</div>
        {!ready ? <p>Loading bookings…</p> : bookings.length === 0 ? <div className="admin-empty"><h2>No bookings saved yet</h2><p>New room and table booking requests will appear here when they are submitted from this browser.</p><a className="button button-dark" href="/#booking">Make a test booking</a></div> : <>
          <div className="admin-actions"><span>Newest bookings first</span><button type="button" onClick={loadBookings}>Refresh</button><button type="button" className="admin-clear" onClick={clearBookings}>Clear all</button></div>
          <div className="admin-booking-list">{bookings.map(booking => <article className="admin-booking-card" key={booking.id}>
            <div className="admin-booking-top"><span className={booking.type === "table" ? "admin-type table" : "admin-type"}>{booking.type === "table" ? "RESTAURANT TABLE" : "ROOM BOOKING"}</span><time>{new Date(booking.createdAt).toLocaleString()}</time></div>
            <h2>{booking.name}</h2>
            <div className="admin-booking-grid"><div><small>Phone / WhatsApp</small><strong>{booking.phone}</strong></div><div><small>{booking.type === "table" ? "Date & time" : "Room"}</small><strong>{booking.type === "table" ? `${booking.checkIn} · ${booking.checkOut}` : booking.room}</strong></div><div><small>{booking.type === "table" ? "Guests" : "Stay dates"}</small><strong>{booking.type === "table" ? booking.guests : `${booking.checkIn} to ${booking.checkOut}`}</strong></div>{booking.type === "stay" && <><div><small>Nights / Guests</small><strong>{booking.nights} / {booking.guests}</strong></div><div><small>Total / Deposit</small><strong>KSh {booking.total.toLocaleString("en-KE")} / KSh {booking.deposit.toLocaleString("en-KE")}</strong></div><div><small>M-PESA code</small><strong>{booking.mpesaCode || "Not submitted"}</strong></div></>}</div>
            {booking.specialRequest && <p className="admin-request"><strong>Special request:</strong> {booking.specialRequest}</p>}
            <div className="admin-booking-bottom"><span className="admin-status">{booking.status}</span><a href={`https://wa.me/254706515865?text=${encodeURIComponent(`Hi ${booking.name}, thank you for contacting Obanda Resort. We are following up on your booking request.`)}`} target="_blank" rel="noreferrer">Contact guest on WhatsApp ↗</a><button type="button" onClick={() => removeBooking(booking.id)}>Delete</button></div>
          </article>)}</div>
        </>}
      </section>
    </main>
  );
}
