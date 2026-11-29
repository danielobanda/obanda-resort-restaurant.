"use client";

import { useMemo, useState } from "react";

const PHONE = "254706515865";
const baseMessage = "Hi Obanda, I want to check availability";

const ROOM_PRICES: Record<string, number> = {
  "Forest View Deluxe": 6500,
  "Family Suite": 9500,
  "Executive Cottage": 12000
};

type SavedBooking = {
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

function saveBooking(booking: SavedBooking) {
  try {
    const existing = JSON.parse(localStorage.getItem("obandaBookings") || "[]");
    const bookings = Array.isArray(existing) ? existing : [];
    localStorage.setItem("obandaBookings", JSON.stringify([booking, ...bookings]));
  } catch {
    // The guest can still continue to WhatsApp if browser storage is unavailable.
  }
}

function localDateString() {
  const date = new Date();
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 10);
}

function countNights(start: string, end: string) {
  return Math.round((Date.parse(end + "T00:00:00") - Date.parse(start + "T00:00:00")) / 86400000);
}


function whatsappUrl(message = baseMessage) {
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
}

function Photo({ src, alt, className = "", position = "center" }: {
  src: string; alt: string; className?: string; position?: string;
}) {
  return (
    <div role="img" aria-label={alt} className={`photo ${className}`}
      style={{ backgroundImage: `url("${src}")`, backgroundPosition: position }} />
  );
}

const rooms = [
  { name: "Forest View Deluxe", price: "KSh 6,500", image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=82", alt: "Warm, elegant lodge bedroom", features: ["2 guests", "Breakfast included", "Forest-facing outlook"] },
  { name: "Family Suite", price: "KSh 9,500", image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=82", alt: "Comfortable spacious family suite", features: ["Up to 4 guests", "Breakfast + dinner", "Extra space to unwind"] },
  { name: "Executive Cottage", price: "KSh 12,000", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=82", alt: "Private cottage sitting area", features: ["2 guests", "Private balcony", "Quiet, tucked-away setting"] }
];

const dishes = [
  { name: "Ugali + Tilapia", description: "Lake-style tilapia, crisp greens and soft ugali.", price: "KSh 850", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=80" },
  { name: "Nyama Choma Platter", description: "Slow-grilled meat, kachumbari and a little fire.", price: "KSh 1,500", image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80" },
  { name: "Pilau + Kachumbari", description: "Fragrant Swahili-spiced rice with fresh kachumbari.", price: "KSh 650", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80" },
  { name: "Grilled Chicken + Chips", description: "Herb-marinated chicken, grilled and served golden.", price: "KSh 750", image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=900&q=80" },
  { name: "Forest Vegetable Curry", description: "A comforting seasonal vegetable curry, full of flavour.", price: "KSh 600", image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80" },
  { name: "Mandazi + Chai", description: "Freshly made mandazi with a hot cup of Kenyan tea.", price: "KSh 250", image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=900&q=80" }
];

const gallery = [
  { title: "The lodge", image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1000&q=82" },
  { title: "Food, made with care", image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=82" },
  { title: "The forest", image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=82" },
  { title: "Wedding moments", image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=82" },
  { title: "Time together", image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1000&q=82" },
  { title: "A place to pause", image: "https://images.unsplash.com/photo-1572331165267-854da2b10ccc?auto=format&fit=crop&w=1000&q=82" }
];

function WhatsAppLink({ children, className = "", message = baseMessage, arrow = false, ariaLabel }: {
  children: React.ReactNode; className?: string; message?: string; arrow?: boolean; ariaLabel?: string;
}) {
  return <a className={className} aria-label={ariaLabel} href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer">
    {children}{arrow && <span aria-hidden="true"> ↗</span>}
  </a>;
}

export default function Home() {
  const [bookingType, setBookingType] = useState<"stay" | "table">("stay");
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [room, setRoom] = useState("Forest View Deluxe");
  const [guests, setGuests] = useState("2");
  const [specialRequest, setSpecialRequest] = useState("");
  const [summary, setSummary] = useState<SavedBooking | null>(null);
  const [mpesaCode, setMpesaCode] = useState("");
  const [tableName, setTableName] = useState("");
  const [tablePhone, setTablePhone] = useState("");
  const [tableDate, setTableDate] = useState("");
  const [tableTime, setTableTime] = useState("19:00");
  const [tableGuests, setTableGuests] = useState("2");

  const bookingMessage = useMemo(() =>
    `Hi Obanda, I want to check availability. Check-in: ${checkIn || "Flexible"}. Check-out: ${checkOut || "Flexible"}. Guests: ${guests}.`,
    [checkIn, checkOut, guests]
  );

  function confirmStay(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nights = countNights(checkIn, checkOut);
    if (!guestName.trim() || !guestPhone.trim() || !checkIn || !checkOut || nights < 1) return;
    const total = (ROOM_PRICES[room] || 0) * nights;
    const booking: SavedBooking = {
      id: Date.now(), type: "stay", name: guestName.trim(), phone: guestPhone.trim(),
      room, checkIn, checkOut, guests, specialRequest: specialRequest.trim(),
      nights, total, deposit: Math.round(total * 0.3), mpesaCode: "",
      status: "Awaiting M-PESA deposit", createdAt: new Date().toISOString()
    };
    saveBooking(booking);
    setSummary(booking);
    setMpesaCode("");
  }

  function submitPaidBooking() {
    if (!summary || !/^[A-Z0-9]{8,12}$/i.test(mpesaCode.trim())) {
      alert("Please enter a valid M-PESA transaction code (8–12 letters/numbers).");
      return;
    }
    const updated = { ...summary, mpesaCode: mpesaCode.trim().toUpperCase(), status: "Payment code submitted — verify manually" };
    try {
      const all = JSON.parse(localStorage.getItem("obandaBookings") || "[]");
      localStorage.setItem("obandaBookings", JSON.stringify(Array.isArray(all) ? all.map((b: SavedBooking) => b.id === summary.id ? updated : b) : [updated]));
    } catch {}
    const message = `Hi Obanda, New Booking! Name: ${summary.name}, Phone: ${summary.phone}, Room: ${summary.room}, Dates: ${summary.checkIn} to ${summary.checkOut}, Guests: ${summary.guests}, Total: KSh ${summary.total.toLocaleString("en-KE")}, Deposit: KSh ${summary.deposit.toLocaleString("en-KE")}, M-PESA Code: ${updated.mpesaCode}. Please confirm.`;
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
    setSummary(updated);
  }

  function bookTable(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!tableName.trim() || !tablePhone.trim() || !tableDate || !tableTime) return;
    const booking: SavedBooking = {
      id: Date.now(), type: "table", name: tableName.trim(), phone: tablePhone.trim(),
      room: "Restaurant Table Only", checkIn: tableDate, checkOut: tableTime,
      guests: tableGuests, specialRequest: "", nights: 0, total: 0, deposit: 0,
      mpesaCode: "", status: "Table request sent — awaiting confirmation", createdAt: new Date().toISOString()
    };
    saveBooking(booking);
    const message = `Hi Obanda, I want to book a table. Name: ${booking.name}, Phone: ${booking.phone}, Date: ${tableDate}, Time: ${tableTime}, Guests: ${tableGuests}. Please confirm.`;
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  }

  return <main>
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Obanda Resort home"><span className="brand-mark">O</span><span className="brand-word">OBANDA</span><span className="brand-sub">RESORT & RESTAURANT</span></a>
      <nav className="desktop-nav" aria-label="Main navigation"><a href="#rooms">Rooms</a><a href="#restaurant">Restaurant</a><a href="#gallery">Gallery</a><a href="#reviews">Reviews</a><a href="#contact">Contact</a></nav>
      <WhatsAppLink className="header-cta"><span className="wa-dot" /> 0706 515 865 · WhatsApp</WhatsAppLink>
    </header>

    <section className="hero" id="home"><div className="hero-image" /><div className="hero-shade" /><div className="hero-content">
      <p className="eyebrow hero-eyebrow">KAKAMEGA TOWN · KENYA</p><h1>Where the Forest<br />Meets Good Food.</h1>
      <p className="hero-copy">Rooms, restaurant & events in the heart of Kakamega. Book in 2 minutes on WhatsApp.</p>
      <a className="button button-gold hero-button" href="#booking">Book a Room or Table <span aria-hidden="true">↓</span></a>
      <span className="hero-caption">A slower kind of getaway</span>
    </div><div className="hero-side-note">STAY · TASTE · GATHER</div></section>

    <section className="booking-wrap booking-system" id="booking" aria-label="Book a room or restaurant table">
      <div className="availability-badge">Available Now in Kakamega Town <span>•</span> Open 24/7 <span>•</span> Reply on WhatsApp in minutes</div>
      <div className="booking-panel">
        <div className="booking-panel-heading"><p className="eyebrow">RESERVE YOUR EXPERIENCE</p><h2>Make a booking.</h2><p>Choose a comfortable stay or reserve a table. We’ll confirm availability with you on WhatsApp.</p></div>
        <div className="booking-tabs" role="tablist" aria-label="Booking type">
          <button type="button" className={bookingType === "stay" ? "booking-tab active" : "booking-tab"} onClick={() => { setBookingType("stay"); setSummary(null); }}>Room booking</button>
          <button type="button" className={bookingType === "table" ? "booking-tab active" : "booking-tab"} onClick={() => { setBookingType("table"); setSummary(null); }}>Restaurant table</button>
        </div>
        {bookingType === "stay" ? <form className="booking-form" onSubmit={confirmStay}>
          <label><span>FULL NAME / JINA KAMILI</span><input required value={guestName} onChange={e => { setGuestName(e.target.value); setSummary(null); }} placeholder="Your name" autoComplete="name" /></label>
          <label><span>PHONE / WHATSAPP</span><input required type="tel" value={guestPhone} onChange={e => { setGuestPhone(e.target.value); setSummary(null); }} placeholder="07XX XXX XXX" autoComplete="tel" /></label>
          <label><span>CHECK-IN DATE / TAREHE YA KUINGIA</span><input required type="date" min={localDateString()} value={checkIn} onChange={e => { setCheckIn(e.target.value); setSummary(null); }} /></label>
          <label><span>CHECK-OUT DATE / TAREHE YA KUTOKA</span><input required type="date" min={checkIn ? new Date(Date.parse(checkIn + "T00:00:00") + 86400000).toISOString().slice(0, 10) : localDateString()} value={checkOut} onChange={e => { setCheckOut(e.target.value); setSummary(null); }} /></label>
          <label className="booking-wide"><span>CHOOSE ROOM / CHAGUA CHUMBA</span><select value={room} onChange={e => { setRoom(e.target.value); setSummary(null); }}><option value="Forest View Deluxe">Forest View Deluxe — KSh 6,500 / night</option><option value="Family Suite">Family Suite — KSh 9,500 / night</option><option value="Executive Cottage">Executive Cottage — KSh 12,000 / night</option><option value="Restaurant Table Only">Restaurant Table Only — No room payment</option></select></label>
          {room === "Restaurant Table Only" ? <div className="booking-wide table-redirect"><p>For a restaurant table, choose the Restaurant Table tab above. Table reservations do not require a deposit.</p><button type="button" className="button button-dark" onClick={() => setBookingType("table")}>Book a restaurant table</button></div> : <>
            <label><span>NUMBER OF GUESTS / IDADI YA WAGENI</span><select value={guests} onChange={e => { setGuests(e.target.value); setSummary(null); }}>{["1","2","3","4","5","6","7","8","9","10"].map(n => <option key={n} value={n}>{n} {n === "1" ? "guest" : "guests"}</option>)}</select></label>
            <label className="booking-wide"><span>SPECIAL REQUEST (OPTIONAL) / OMBI MAALUM</span><textarea rows={3} value={specialRequest} onChange={e => { setSpecialRequest(e.target.value); setSummary(null); }} placeholder="Tell us about any special requirements..." /></label>
            <div className="booking-wide booking-submit-row"><p>Deposit is 30% of the room total. Balance is settled at the resort.</p><button type="submit" className="button button-dark booking-button">Confirm Booking <span aria-hidden="true">→</span></button></div>
          </>}
        </form> : <form className="booking-form table-form" onSubmit={bookTable}>
          <label><span>FULL NAME / JINA KAMILI</span><input required value={tableName} onChange={e => setTableName(e.target.value)} placeholder="Your name" /></label>
          <label><span>PHONE / WHATSAPP</span><input required type="tel" value={tablePhone} onChange={e => setTablePhone(e.target.value)} placeholder="07XX XXX XXX" /></label>
          <label><span>DATE / TAREHE</span><input required type="date" min={localDateString()} value={tableDate} onChange={e => setTableDate(e.target.value)} /></label>
          <label><span>TIME / MUDA</span><input required type="time" value={tableTime} onChange={e => setTableTime(e.target.value)} /></label>
          <label><span>GUESTS / WAGENI</span><select value={tableGuests} onChange={e => setTableGuests(e.target.value)}>{["1","2","3","4","5","6","7","8","9","10","11","12"].map(n => <option key={n} value={n}>{n}</option>)}</select></label>
          <div className="booking-wide booking-submit-row"><p>No deposit required. Hakuna malipo ya awali kwa nafasi ya meza.</p><button type="submit" className="button button-dark booking-button">Book Table on WhatsApp <span aria-hidden="true">↗</span></button></div>
        </form>}
        {summary && <div className="booking-result" aria-live="polite">
          <div className="booking-summary"><p className="eyebrow">BOOKING SUMMARY / MUHTASARI WA BOOKING</p><h3>Your stay details</h3>
            <div><span>Guest</span><strong>{summary.name}</strong></div><div><span>Room</span><strong>{summary.room}</strong></div><div><span>Dates</span><strong>{summary.checkIn} to {summary.checkOut}</strong></div><div><span>Total nights / Jumla ya usiku</span><strong>{summary.nights}</strong></div><div><span>Room rate / Bei kwa usiku</span><strong>KSh {(ROOM_PRICES[summary.room] || 0).toLocaleString("en-KE")}</strong></div><div><span>Total price / Jumla</span><strong>KSh {summary.total.toLocaleString("en-KE")}</strong></div><div className="deposit-line"><span>Deposit to pay (30%) / Amana ya kulipa (30%)</span><strong>KSh {summary.deposit.toLocaleString("en-KE")}</strong></div>
          </div>
          <div className="mpesa-box"><p className="eyebrow">STEP 2 · PAYMENT / MALIPO</p><h3>Pay Deposit to Confirm</h3><p className="mpesa-amount">KSh {summary.deposit.toLocaleString("en-KE")}</p><p className="mpesa-payto">M-PESA Send Money to <strong>0706 515 865</strong><br />Account name: <strong>OBANDA</strong></p>
            <ol><li><strong>English:</strong> Open M-PESA → Send Money → enter <b>0706 515 865</b>.<br /><strong>Kiswahili:</strong> Fungua M-PESA → Tuma Pesa → weka <b>0706 515 865</b>.</li><li><strong>English:</strong> Enter the deposit amount shown above.<br /><strong>Kiswahili:</strong> Weka kiasi cha amana kilichoonyeshwa hapo juu.</li><li><strong>English:</strong> Confirm the name OBANDA, then enter your M-PESA PIN.<br /><strong>Kiswahili:</strong> Hakikisha jina ni OBANDA, kisha weka PIN yako ya M-PESA.</li><li><strong>English:</strong> Copy the M-PESA confirmation code from your SMS.<br /><strong>Kiswahili:</strong> Nakili nambari ya uthibitisho kutoka kwa SMS ya M-PESA.</li></ol>
            <label className="mpesa-code-field"><span>ENTER M-PESA CODE / WEKA NAMBA YA M-PESA</span><input value={mpesaCode} onChange={e => setMpesaCode(e.target.value.toUpperCase())} placeholder="e.g. QK12345678" maxLength={12} autoCapitalize="characters" /></label>
            <button type="button" className="button button-dark booking-button" onClick={submitPaidBooking}>I Have Paid — Send Booking on WhatsApp <span aria-hidden="true">↗</span></button>
            <p className="payment-note">Your payment code is sent to the resort for manual verification. Booking is confirmed only after the resort verifies payment. Malipo yatathibitishwa na usimamizi wa resort.</p>
          </div>
        </div>}
      </div>
    </section>

    <section className="story section-shell"><div className="story-image-wrap">
      <Photo src="https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1400&q=85" alt="Sunlight filtering through a lush green forest" className="story-image" /><span className="image-note">A LITTLE CLOSER TO NATURE</span>
    </div><div className="story-copy"><p className="eyebrow">THE OBANDA STORY</p><h2>Come as you are.<br /><em>Feel at home.</em></h2>
      <p>A family-run escape in Kakamega, made for unhurried mornings, generous plates and the kind of time together that stays with you. Located in Kakamega Town, 5 minutes from Kakamega Forest.</p>
      <div className="story-facts"><div><strong>12</strong><span>ROOMS</span></div><div><strong>01</strong><span>RESTAURANT</span></div><div><strong>100%</strong><span>KENYAN HOSPITALITY</span></div></div>
    </div></section>

    <section className="rooms-section section-pad" id="rooms"><div className="section-heading"><div><p className="eyebrow">REST, RECHARGE, REPEAT</p><h2>A room to call yours.</h2></div><p className="section-aside">Thoughtful comfort, with the forest never far away.</p></div>
      <div className="room-grid">{rooms.map((room, index) => <article className="room-card" key={room.name}>
        <div className="room-photo-wrap"><Photo src={room.image} alt={room.alt} className="room-photo" /><span className="photo-index">0{index + 1} / 03</span></div>
        <div className="room-info"><div className="room-title-row"><h3>{room.name}</h3><span className="room-price">{room.price}<small> / night</small></span></div>
          <ul className="feature-list">{room.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
          <WhatsAppLink className="text-link" message={`Hi Obanda, I want to book ${room.name} for [Dates]`} arrow>Book this room</WhatsAppLink>
        </div></article>)}</div>
    </section>

    <section className="restaurant-section" id="restaurant"><div className="restaurant-top section-pad"><div><p className="eyebrow">FRESH FROM OUR KITCHEN</p><h2>Eat Like Home,<br /><em>But Better.</em></h2></div>
      <div className="restaurant-intro"><p>Familiar Kenyan favourites, made with care and served generously. Pull up a chair — there is always room at the table.</p><span className="handwritten">Karibu sana.</span></div>
    </div><div className="dish-grid section-pad">{dishes.map(dish => <article className="dish-card" key={dish.name}>
      <Photo src={dish.image} alt={dish.name} className="dish-photo" /><div className="dish-details"><div className="dish-name-row"><h3>{dish.name}</h3><span>{dish.price}</span></div><p>{dish.description}</p></div>
    </article>)}</div><div className="menu-cta"><WhatsAppLink className="button button-outline-light" message="Hi Obanda, I want to book a table">View Full Menu on WhatsApp <span aria-hidden="true">↗</span></WhatsAppLink></div></section>

    <section className="gallery-section section-pad" id="gallery"><div className="section-heading"><div><p className="eyebrow">A GLIMPSE OF OBANDA</p><h2>Moments worth keeping.</h2></div><p className="section-aside">A place for little celebrations and big memories.</p></div>
      <div className="gallery-grid">{gallery.map((item, index) => <figure className={`gallery-item gallery-item-${index + 1}`} key={item.title}><Photo src={item.image} alt={item.title} className="gallery-photo" /><figcaption>{item.title}</figcaption></figure>)}</div>
    </section>

    <section className="reviews-section section-pad" id="reviews"><div className="reviews-heading"><p className="eyebrow">KIND WORDS, SHARED</p><h2>Stories from our guests.</h2><p>Good memories are even better when they are shared.</p></div>
      <div className="review-grid">
        <article className="review-card"><div className="stars" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“Best weekend we have had in years. Food was amazing.”</blockquote><p className="review-author">Mary <span>· Nairobi</span></p></article>
        <article className="review-card"><div className="stars" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“Booked on WhatsApp in 2 minutes. Very easy.”</blockquote><p className="review-author">Kevin <span>· Kisumu</span></p></article>
        <article className="review-card"><div className="stars" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“Perfect for our wedding. Team was so kind.”</blockquote><p className="review-author">Faith & John <span>· Kakamega</span></p></article>
      </div>
      <div className="trust-row"><div><strong>4.9</strong><span>ON GOOGLE</span></div><div><strong>12</strong><span>ROOMS</span></div><div><strong>2022</strong><span>ESTABLISHED</span></div></div>
      <p className="demo-disclaimer">Demo content: ratings, reviews, room count and establishment date are illustrative. Replace with verified resort details before publishing.</p>
    </section>

    <section className="events-section"><div className="events-image"><Photo src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=85" alt="Elegant outdoor wedding reception setup" className="events-photo" /></div>
      <div className="events-copy"><p className="eyebrow">GATHER A LITTLE CLOSER</p><h2>Good days are<br /><em>better together.</em></h2>
        <p>From a beautiful wedding day to a birthday lunch or a quiet church retreat, let us help you bring your people together.</p>
        <div className="event-types"><span>Weddings</span><span>Birthdays</span><span>Church retreats</span></div>
        <WhatsAppLink className="text-link" message="Hi Obanda, I want an event package" arrow>Ask for Event Package</WhatsAppLink>
      </div>
    </section>

    <section className="final-cta"><div className="final-ornament">✳</div><p className="eyebrow">YOUR KAKAMEGA ESCAPE AWAITS</p><h2>Have a Date in Mind?<br /><em>Let’s Talk Today.</em></h2>
      <p>Tell us what you have in mind. We’ll take it from there.</p><WhatsAppLink className="button button-gold">Chat on WhatsApp Now <span aria-hidden="true">↗</span></WhatsAppLink>
    </section>

    <footer className="footer" id="contact"><div className="footer-main">
      <div className="footer-brand"><a className="brand brand-footer" href="#home"><span className="brand-mark">O</span><span className="brand-word">OBANDA</span><span className="brand-sub">RESORT & RESTAURANT</span></a><p>Where the Forest Meets Good Food.</p><p>Location: Kakamega Town<br />Hours: Open 24/7</p></div>
      <div className="footer-column"><span className="footer-label">FIND US</span><p>Kakamega Town, Opposite Kakamega Forest Road, Kakamega</p><a href="https://www.google.com/maps/search/?api=1&query=Kakamega+Town%2C+Kakamega+County%2C+Kenya" target="_blank" rel="noreferrer">Open map ↗</a></div>
      <div className="footer-column"><span className="footer-label">CONTACT</span><a href="tel:+254706515865">Phone / WhatsApp: 0706 515 865</a><a href={whatsappUrl()} target="_blank" rel="noreferrer">WhatsApp us ↗</a><p>Location: Kakamega Town</p></div>
      <div className="footer-column"><span className="footer-label">OPEN 24/7</span><p>Restaurant: Open 24/7<br />Reception / Check-in: Open 24/7<br />WhatsApp Booking: Available 24/7 - We reply fast</p></div>
    </div>
    <div className="map-placeholder"><span className="map-pin">⌖</span><span>KAKAMEGA TOWN · KAKAMEGA COUNTY · KENYA</span><a href="https://www.google.com/maps/search/?api=1&query=Kakamega+Town%2C+Kakamega+County%2C+Kenya" target="_blank" rel="noreferrer">VIEW DIRECTIONS ↗</a></div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} OBANDA RESORT & RESTAURANT</span><span>MADE WITH CARE IN KENYA</span></div>
    </footer>

    <WhatsAppLink className="floating-whatsapp" ariaLabel="Chat with Obanda Resort on WhatsApp"><span className="wa-icon">◔</span><span className="floating-label">Chat with us</span></WhatsAppLink>
  </main>;
}
