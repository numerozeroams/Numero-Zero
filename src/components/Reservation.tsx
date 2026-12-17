import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Reservation, Language } from '../types';
import { Calendar, User, Phone, Mail, Clock, MessageSquare, Check, Server, Trash, RefreshCw, Sparkles, SlidersHorizontal } from 'lucide-react';
import { GENERAL_INFO } from '../data';

interface ReservationProps {
  language: Language;
}

export default function ReservationComponent({ language }: ReservationProps) {
  // Booking Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('19:00');
  const [dietaryRequests, setDietaryRequests] = useState('');
  const [notes, setNotes] = useState('');

  // UI Flow Control State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedReservation, setConfirmedReservation] = useState<Reservation | null>(null);
  const [showMaitreDList, setShowMaitreDList] = useState(false);
  const [allReservations, setAllReservations] = useState<Reservation[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Available Time Slots
  const timeSlots = ['18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'];

  // Calculate default dates for selectors
  const DateOptions = (() => {
    const dates = [];
    const today = new Date();
    const daysNameEn = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const daysNameNl = ['Zondag', 'Maandag', 'Dinsdag', 'Woensdag', 'Donderdag', 'Vrijdag', 'Zaterdag'];
    const monthsNameEn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthsNameNl = ['Jan', 'Feb', 'Mrt', 'Apr', 'Mei', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dec'];

    for (let i = 0; i < 7; i++) {
      const current = new Date();
      current.setDate(today.getDate() + i);
      const isToday = i === 0;
      const isTomorrow = i === 1;

      const dateStr = current.toISOString().slice(0, 10); // "YYYY-MM-DD"
      
      let labelEn = `${daysNameEn[current.getDay()]}, ${current.getDate()} ${monthsNameEn[current.getMonth()]}`;
      let labelNl = `${daysNameNl[current.getDay()]}, ${current.getDate()} ${monthsNameNl[current.getMonth()]}`;

      if (isToday) {
        labelEn = `${language === 'en' ? 'Today' : 'Vandaag'} (${language === 'en' ? 'Today' : 'Vandaag'})`;
        labelNl = `Vandaag`;
      } else if (isTomorrow) {
        labelEn = `${language === 'en' ? 'Tomorrow' : 'Morgen'} (${language === 'en' ? 'Tomorrow' : 'Morgen'})`;
        labelNl = `Morgen`;
      }

      dates.push({ value: dateStr, labelEn, labelNl });
    }
    return dates;
  })();

  // Initialize date selector to first option
  useEffect(() => {
    if (DateOptions.length > 0) {
      setDate(DateOptions[0].value);
    }
  }, []);

  // Fetch local reservations on Mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('numero_zero_reservations');
      if (stored) {
        setAllReservations(JSON.parse(stored));
      } else {
        // Hydrate with some beautiful simulated historical logs for Maitre D ledge
        const mockLogs: Reservation[] = [
          {
            id: 'NZ-9024',
            name: 'Sophie de Vries',
            email: 'sophie.dv@gmail.com',
            phone: '+31 6 1234 5678',
            guests: 4,
            date: DateOptions[1]?.value || '2026-06-17',
            time: '19:30',
            dietaryRequests: 'Gluten-free / Coeliac',
            notes: 'Celebrating a 30th birthday!',
            status: 'confirmed',
            createdAt: new Date().toISOString()
          },
          {
            id: 'NZ-8812',
            name: 'Giovanni Rossi',
            email: 'g.rossi@outlook.it',
            phone: '+39 345 6789',
            guests: 2,
            date: DateOptions[0]?.value || '2026-06-16',
            time: '20:30',
            dietaryRequests: 'No uncooked seafood',
            notes: 'Requested a corner table under grandmother song lyrics.',
            status: 'confirmed',
            createdAt: new Date().toISOString()
          }
        ];
        localStorage.setItem('numero_zero_reservations', JSON.stringify(mockLogs));
        setAllReservations(mockLogs);
      }
    } catch (e) {
      console.warn("Could not read reservations from localStorage", e);
    }
  }, []);

  // Sync back to local storage on changes
  const saveReservations = (updated: Reservation[]) => {
    setAllReservations(updated);
    try {
      localStorage.setItem('numero_zero_reservations', JSON.stringify(updated));
    } catch (e) {
      console.warn("Could not write reservations to localStorage", e);
    }
  };

  const handleValidate = () => {
    const currentErrors: Record<string, string> = {};
    if (!name.trim()) currentErrors.name = language === 'en' ? 'Full name is required' : 'Volledige naam is verplicht';
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) currentErrors.email = language === 'en' ? 'A valid email is required' : 'Een geldig e-mailadres is verplicht';
    if (!phone.trim()) currentErrors.phone = language === 'en' ? 'Phone number is required' : 'Telefoonnummer is verplicht';
    if (!date) currentErrors.date = language === 'en' ? 'Date is required' : 'Datum is verplicht';
    
    setErrors(currentErrors);
    return Object.keys(currentErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!handleValidate()) return;

    setIsSubmitting(true);

    // Simulate cooking request delay
    setTimeout(() => {
      const ticketId = `NZ-${Math.floor(1000 + Math.random() * 9000)}`;
      const newReservation: Reservation = {
        id: ticketId,
        name,
        email,
        phone,
        guests,
        date,
        time,
        dietaryRequests,
        notes,
        status: 'confirmed',
        createdAt: new Date().toISOString()
      };

      const newList = [newReservation, ...allReservations];
      saveReservations(newList);
      setConfirmedReservation(newReservation);
      setIsSubmitting(false);

      // Trigger automatic scroll lock release or reset form
      setName('');
      setEmail('');
      setPhone('');
      setDietaryRequests('');
      setNotes('');
    }, 1200);
  };

  const handleClearAll = () => {
    if (confirm(language === 'en' ? 'Are you sure you want to clear all guest logs?' : 'Weet u zeker dat u alle gasten logs wilt wissen?')) {
      saveReservations([]);
    }
  };

  const handleDeleteBooking = (id: string) => {
    const filtered = allReservations.filter((r) => r.id !== id);
    saveReservations(filtered);
  };

  return (
    <section className="py-24 bg-amber-50/20 text-stone-900 border-t border-stone-200 relative scroll-mt-10" id="booking">
      <div className="max-w-6xl mx-auto px-6" id="booking_wrapper">
        
        {/* Toggle Head / Controls section */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-4" id="booking_top_panel">
          <div className="text-center md:text-left" id="booking_header">
            <span className="text-xs font-mono tracking-widest text-emerald-800 uppercase block font-bold">
              {language === 'en' ? 'SECURE A SEAT' : 'RESERVEER EEN TAFEL'}
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-stone-900 mt-1 tracking-tight">
              {language === 'en' ? 'Bespoke Reservations' : 'Tafel Reserveren'}
            </h2>
          </div>

          <div className="flex items-center gap-2" id="booking_interface_toggles">
            <button
              onClick={() => {
                setShowMaitreDList(false);
                setConfirmedReservation(null);
              }}
              className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-all duration-300 ${
                !showMaitreDList
                  ? 'bg-rose-800 text-white border-rose-800 shadow-sm'
                  : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'
              }`}
              id="switch_to_book_form_btn"
            >
              {language === 'en' ? 'Reservation Form' : 'Reserveringsformulier'}
            </button>
            <button
              onClick={() => setShowMaitreDList(true)}
              className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-all duration-300 flex items-center gap-1.5 ${
                showMaitreDList
                  ? 'bg-emerald-800 text-white border-emerald-800 shadow-sm'
                  : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'
              }`}
              id="switch_to_maitred_btn"
            >
              <Server className="w-3.5 h-3.5" />
              <span>{language === 'en' ? "Maitre D' Ledger" : "Maitre D' Register"}</span>
            </button>
          </div>
        </div>

        {/* Content Body Pane (Reservation Form vs Maitre D list) */}
        <div className="min-h-[500px]" id="booking_content_pane">
          <AnimatePresence mode="wait">
            
            {/* 1. CONFIRMED RESERVATION PLYWOOD CARD */}
            {confirmedReservation && !showMaitreDList && (
              <motion.div
                key="confirmed_ticket"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="max-w-xl mx-auto bg-stone-900 text-white border border-stone-850 rounded-3xl overflow-hidden shadow-2xl relative"
                id="ticket_outer_card"
              >
                {/* Physical ticket look scalloped sides */}
                <div className="absolute top-1/2 -left-4 w-8 h-8 rounded-full bg-amber-50/20 shadow-inner z-10 hidden md:block" />
                <div className="absolute top-1/2 -right-4 w-8 h-8 rounded-full bg-amber-50/20 shadow-inner z-10 hidden md:block" />

                {/* Decorative golden stamp */}
                <div className="bg-amber-500 text-stone-950 p-6 text-center space-y-1 relative" id="ticket_stamp">
                  <span className="text-[10px] font-mono tracking-widest uppercase block font-bold">
                    {language === 'en' ? 'BISTROT NUMERO ZERO' : 'BISTROT NUMERO ZERO'}
                  </span>
                  <h3 className="text-xl font-serif font-bold">
                    {language === 'en' ? 'Reservation Confirmed' : 'Reservering Bevestigd'}
                  </h3>
                  <p className="text-xs font-sans text-stone-900/80">
                    {language === 'en' 
                      ? '"From zero, step by step, we craft memories together"' 
                      : '"Vanaf nul, stap voor stap, bouwen we aan herinneringen"'}
                  </p>
                  <div className="absolute top-4 right-4 bg-emerald-700 text-white shrink-0 px-2.5 py-1 text-[10px] font-mono font-bold uppercase rounded-md tracking-wider shadow" id="ticket_ok_badge">
                    Active
                  </div>
                </div>

                <div className="p-8 space-y-6" id="ticket_vitals">
                  <div className="grid grid-cols-2 gap-y-4 gap-x-6 border-b border-stone-800 pb-6 text-sm" id="ticket_meta_grid">
                    <div id="tk_id">
                      <span className="text-xs font-mono text-stone-500 block">TICKET ID</span>
                      <strong className="font-mono text-amber-400 text-lg font-bold">{confirmedReservation.id}</strong>
                    </div>
                    <div id="tk_guests">
                      <span className="text-xs font-mono text-stone-500 block">{language === 'en' ? 'GUESTS' : 'AANTAL PERSONEN'}</span>
                      <strong className="font-serif text-lg font-bold">{confirmedReservation.guests} {language === 'en' ? 'Guests' : 'Personen'}</strong>
                    </div>
                    <div id="tk_date">
                      <span className="text-xs font-mono text-stone-500 block">{language === 'en' ? 'DATE' : 'DATUM'}</span>
                      <strong className="font-serif text-base">{confirmedReservation.date}</strong>
                    </div>
                    <div id="tk_time">
                      <span className="text-xs font-mono text-stone-500 block">{language === 'en' ? 'TIME' : 'TIJDSTE_SLOT'}</span>
                      <strong className="font-serif text-base">{confirmedReservation.time}</strong>
                    </div>
                  </div>

                  <div className="space-y-4 text-sm" id="ticket_gues_details">
                    <div id="tk_guest_name">
                      <span className="text-xs font-mono text-stone-500 block">{language === 'en' ? 'GUEST OF HONOR' : 'HOOFDGAST'}</span>
                      <strong className="font-sans text-stone-200">{confirmedReservation.name}</strong>
                    </div>
                    <div id="tk_contact">
                      <span className="text-xs font-mono text-stone-500 block">{language === 'en' ? 'CONTACT SECURE' : 'CONTACTGEGEVENS'}</span>
                      <p className="font-sans text-xs text-stone-400">
                        {confirmedReservation.email} • {confirmedReservation.phone}
                      </p>
                    </div>
                    
                    {confirmedReservation.dietaryRequests && (
                      <div id="tk_diet">
                        <span className="text-xs font-mono text-amber-400 block">{language === 'en' ? 'DIETARY WARNING' : 'ALLERGIEËN'}</span>
                        <p className="font-sans text-stone-300 text-xs py-1 px-3 bg-stone-900 rounded border border-stone-800">
                          {confirmedReservation.dietaryRequests}
                        </p>
                      </div>
                    )}

                    {confirmedReservation.notes && (
                      <div id="tk_notes">
                        <span className="text-xs font-mono text-stone-500 block">{language === 'en' ? 'SPECIAL INSTRUCTIONS' : 'OPMERKINGEN'}</span>
                        <p className="font-sans text-stone-400 text-xs italic">"{confirmedReservation.notes}"</p>
                      </div>
                    )}
                  </div>

                  <div className="pt-6 border-t border-stone-800 text-center space-y-4" id="ticket_footer">
                    <p className="text-xs text-stone-400 leading-normal font-sans">
                      {language === 'en' 
                        ? 'A confirmation has been compiled and logged. Please arrive 10 minutes early. We look forward to welcoming you!' 
                        : 'Een bevestiging is opgeslagen in ons register. Graag 10 minuten voor aanvang aanwezig zijn. We verwelkomen u spoedig!'}
                    </p>
                    <div className="flex gap-3 justify-center" id="ticket_btn_row">
                      <button
                        onClick={() => setConfirmedReservation(null)}
                        className="px-6 py-2.5 bg-stone-800 hover:bg-stone-750 text-white rounded-xl text-xs font-sans font-bold border border-stone-700 cursor-pointer"
                        id="ticket_close_btn"
                      >
                        {language === 'en' ? 'Book Another Table' : 'Nieuwe Reservering'}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* 2. CORE BOOKING FORM PANELS */}
            {!confirmedReservation && !showMaitreDList && (
              <motion.div
                key="booking_form_panel"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="max-w-4xl mx-auto bg-white border border-stone-200 rounded-3xl p-8 shadow-sm grid md:grid-cols-12 gap-8"
                id="booking_form_grid"
              >
                {/* Left Help Desk Infopanel */}
                <div className="md:col-span-4 space-y-6 md:border-r md:border-stone-100 md:pr-8" id="booking_form_side">
                  <div className="space-y-2" id="booking_hours">
                    <h4 className="font-serif font-bold text-stone-900 text-base">
                      {language === 'en' ? 'Bistrot Hours' : 'Openingstijden'}
                    </h4>
                    {GENERAL_INFO.openingHours.map((oh, index) => (
                      <div key={index} className="text-xs md:text-sm text-stone-600 font-sans leading-relaxed" id={`oh_card_${index}`}>
                        <strong>{language === 'en' ? oh.daysEn : oh.daysNl}</strong>
                        <p className="text-stone-500 font-mono mt-0.5">{oh.hours}</p>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200/60 text-xs leading-relaxed text-stone-600 space-y-2" id="booking_cutlery_notice">
                    <span className="font-serif font-bold text-stone-900 block">
                      {language === 'en' ? 'Wabi-Sabi Table Settings' : 'Wabi-Sabi Tafelindeling'}
                    </span>
                    <p className="font-sans">
                      {language === 'en' 
                        ? 'We cherish the beauty of lived histories. Expect mismatched porcelain, candle-lit conversations, and organic spacing designed to soothe you.' 
                        : 'We houden van doorleefde geschiedenissen. Verwacht uniek vintage servies, kaarslicht en een ontspannen, informele huiskamersfeer.'}
                    </p>
                  </div>

                  <div className="space-y-1.5 text-xs text-stone-500 font-sans" id="booking_directs">
                    <span className="block font-semibold text-stone-900">
                      {language === 'en' ? 'Direct Contact' : 'Direct Contact'}
                    </span>
                    <p>Email: <a href={`mailto:${GENERAL_INFO.email}`} className="text-rose-800 hover:underline">{GENERAL_INFO.email}</a></p>
                    <p>Instagram: <a href={GENERAL_INFO.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-rose-800 hover:underline">@{GENERAL_INFO.instagram}</a></p>
                    <p className="mt-4 text-[10px] text-stone-400 leading-normal">
                      {language === 'en' 
                        ? 'For tables larger than 6 guests, please send an inquiry request directly to our email above.' 
                        : 'Voor gezelschappen groter dan 6 personen verzoeken wij u vriendelijk een e-mail te sturen.'}
                    </p>
                  </div>
                </div>

                {/* Right Interactive Form Workspace */}
                <form onSubmit={handleSubmit} className="md:col-span-8 space-y-6" id="reservation_form_element">
                  
                  {/* Two Column Grid Vitals */}
                  <div className="grid sm:grid-cols-2 gap-6" id="form_twocol_vitals">
                    
                    {/* Guest Name input */}
                    <div className="inline-block" id="form_input_group_name">
                      <label className="text-xs font-mono text-stone-500 block mb-1.5 uppercase font-semibold">
                        {language === 'en' ? 'Guest Full Name *' : 'Volledige Naam *'}
                      </label>
                      <div className="relative" id="form_name_wrap">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-stone-400" />
                        <input
                          type="text"
                          required
                          placeholder="e.g. Marie van den Berg"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className={`w-full bg-stone-50 border rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none transition-colors ${
                            errors.name ? 'border-amber-500 focus:border-amber-600 bg-amber-50/10' : 'border-stone-200 focus:border-rose-300 focus:bg-white'
                          }`}
                          id="i_name"
                        />
                      </div>
                      {errors.name && <span className="text-[11px] text-amber-700 block mt-1 font-mono">{errors.name}</span>}
                    </div>

                    {/* Email address */}
                    <div className="inline-block" id="form_input_group_email">
                      <label className="text-xs font-mono text-stone-500 block mb-1.5 uppercase font-semibold">
                        {language === 'en' ? 'Email Address *' : 'E-mailadres *'}
                      </label>
                      <div className="relative" id="form_email_wrap">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-stone-400" />
                        <input
                          type="email"
                          required
                          placeholder="marie@outlook.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className={`w-full bg-stone-50 border rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none transition-colors ${
                            errors.email ? 'border-amber-500 focus:border-amber-600 bg-amber-50/10' : 'border-stone-200 focus:border-rose-300 focus:bg-white'
                          }`}
                          id="i_email"
                        />
                      </div>
                      {errors.email && <span className="text-[11px] text-amber-700 block mt-1 font-mono">{errors.email}</span>}
                    </div>

                    {/* Phone Number */}
                    <div className="inline-block" id="form_input_group_phone">
                      <label className="text-xs font-mono text-stone-500 block mb-1.5 uppercase font-semibold">
                        {language === 'en' ? 'Mobile Phone *' : 'Telefoonnummer *'}
                      </label>
                      <div className="relative" id="form_phone_wrap">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-stone-400" />
                        <input
                          type="tel"
                          required
                          placeholder="+31 6 1234 5678"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className={`w-full bg-stone-50 border rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none transition-colors ${
                            errors.phone ? 'border-amber-500 focus:border-amber-600 bg-amber-50/10' : 'border-stone-200 focus:border-rose-300 focus:bg-white'
                          }`}
                          id="i_phone"
                        />
                      </div>
                      {errors.phone && <span className="text-[11px] text-amber-700 block mt-1 font-mono">{errors.phone}</span>}
                    </div>

                    {/* Guests Count Selector */}
                    <div className="inline-block" id="form_input_group_guests">
                      <label className="text-xs font-mono text-stone-500 block mb-1.5 uppercase font-semibold">
                        {language === 'en' ? 'Party Size' : 'Aantal Personen'}
                      </label>
                      <select
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-rose-300 focus:bg-white transition-colors"
                        id="i_guests"
                      >
                        {[1, 2, 3, 4, 5, 6].map((num) => (
                          <option key={num} value={num}>
                            {num} {num === 1 ? (language === 'en' ? 'Guest' : 'Persoon') : (language === 'en' ? 'Guests' : 'Personen')}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Date Selector Options */}
                    <div className="inline-block" id="form_input_group_date">
                      <label className="text-xs font-mono text-stone-500 block mb-1.5 uppercase font-semibold">
                        {language === 'en' ? 'Select Date *' : 'Kies Datum *'}
                      </label>
                      <select
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-rose-300 focus:bg-white transition-colors"
                        id="i_date"
                      >
                        {DateOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {language === 'en' ? opt.labelEn : opt.labelNl}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Time Slot Selector */}
                    <div className="inline-block" id="form_input_group_time">
                      <label className="text-xs font-mono text-stone-500 block mb-1.5 uppercase font-semibold">
                        {language === 'en' ? 'Select Booking Time' : 'Tijdstip'}
                      </label>
                      <select
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-rose-300 focus:bg-white transition-colors"
                        id="i_time"
                      >
                        {timeSlots.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>

                  </div>

                  {/* Dietary Requirements */}
                  <div className="inline-block w-full" id="form_input_group_diets">
                    <label className="text-xs font-mono text-stone-500 block mb-1.5 uppercase font-semibold">
                      {language === 'en' ? 'Dietary Restrictions (e.g. Coeliac, Vegan)' : 'Allergieën of Dieetwensen'}
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Vegetarian, Nut allergies, Pregnant friendly"
                      value={dietaryRequests}
                      onChange={(e) => setDietaryRequests(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-rose-300 focus:bg-white transition-colors"
                      id="i_diet"
                    />
                  </div>

                  {/* Special notes */}
                  <div className="inline-block w-full" id="form_input_group_notes">
                    <label className="text-xs font-mono text-stone-500 block mb-1.5 uppercase font-semibold">
                      {language === 'en' ? 'Special Notes or Celebrations' : 'Opmerkingen (b.v. Verjaardag)'}
                    </label>
                    <div className="relative" id="form_notes_wrap">
                      <MessageSquare className="absolute left-3 top-3 w-4.5 h-4.5 text-stone-400" />
                      <textarea
                        rows={3}
                        placeholder="Celebrating an anniversary? Requesting a table close to the windows?"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-rose-300 focus:bg-white transition-colors"
                        id="i_notes"
                      />
                    </div>
                  </div>

                  {/* Form Submission actions */}
                  <div className="flex justify-end pt-4" id="form_action_area">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-8 py-4 bg-rose-800 hover:bg-rose-950 text-white rounded-xl font-serif text-base font-bold transition-all duration-300 shadow-lg shadow-rose-900/10 flex items-center gap-2 cursor-pointer"
                      id="form_submit_btn"
                    >
                      {isSubmitting ? (
                        <>
                          <RefreshCw className="w-5 h-5 animate-spin" />
                          <span>{language === 'en' ? 'Recording Table...' : 'Tafel Vastleggen...'}</span>
                        </>
                      ) : (
                        <>
                          <Check className="w-5 h-5" />
                          <span>{language === 'en' ? 'Confirm Reservation' : 'Reservering Bevestigen'}</span>
                        </>
                      )}
                    </button>
                  </div>

                </form>
              </motion.div>
            )}

            {/* 3. SECRET MAITRE D LEDGER FOR TESTING AND ADMINS */}
            {showMaitreDList && (
              <motion.div
                key="maitred_panel"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="bg-white border border-stone-200 rounded-3xl p-6 md:p-8 shadow-sm space-y-6"
                id="maitred_outer"
              >
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-stone-100 pb-4" id="maitred_hdr">
                  <div id="maitred_lbl">
                    <h3 className="text-xl font-serif font-bold text-stone-900 flex items-center gap-2">
                      <Server className="w-5 h-5 text-emerald-800" />
                      <span>{language === 'en' ? "Maitre D' Booking Ledger" : "Maitre D' Gastenboek Ledger"}</span>
                    </h3>
                    <p className="text-xs text-stone-500 font-sans mt-0.5">
                      {language === 'en' ? 'Administrate the local reservation database logs below.' : 'Beheer de lokale database-reserveringslogs van Numero Zero.'}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2" id="maitred_hdr_acts">
                    <button
                      onClick={handleClearAll}
                      disabled={allReservations.length === 0}
                      className="px-3.5 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-700 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
                      id="maitred_clear_all_btn"
                    >
                      <Trash className="w-3.5 h-3.5" />
                      <span>{language === 'en' ? 'Clear List' : 'Leegmaken'}</span>
                    </button>
                    <button
                      onClick={() => {
                        localStorage.removeItem('numero_zero_reservations');
                        window.location.reload();
                      }}
                      className="px-3.5 py-1.5 bg-amber-500 text-stone-950 rounded-lg text-xs font-mono flex items-center gap-1.5 font-bold hover:bg-amber-400 transition-colors cursor-pointer"
                      id="maitred_reset_btn"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>{language === 'en' ? 'Reset Defaults' : 'Reset Defaults'}</span>
                    </button>
                  </div>
                </div>

                {allReservations.length === 0 ? (
                  <div className="text-center py-20 bg-stone-50 border border-dashed border-stone-200 rounded-2xl" id="maitred_no_logs">
                    <Server className="w-10 h-10 text-stone-400 mx-auto mb-2.5 stroke-[1.5]" />
                    <h4 className="font-serif font-semibold text-stone-800 text-base">{language === 'en' ? 'Ledger is completely empty' : 'Register is leeg'}</h4>
                    <p className="text-stone-500 text-xs font-sans mt-1">
                      {language === 'en' ? 'Submit new reservations or reset defaults to hydrate the register.' : 'Plaats nieuwe boekingen om het register te vullen.'}
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto rounded-xl border border-stone-100 shadow-inner" id="ledger_table_scroller">
                    <table className="w-full text-left text-xs bg-stone-50" id="ledger_table">
                      <thead className="bg-stone-100 text-stone-600 uppercase font-mono tracking-wider border-b border-stone-200 text-[10px]" id="ledger_table_head">
                        <tr>
                          <th className="py-3 px-4">ID</th>
                          <th className="py-3 px-4">{language === 'en' ? 'Guest' : 'Naam'}</th>
                          <th className="py-3 px-4">{language === 'en' ? 'Party' : 'Personen'}</th>
                          <th className="py-3 px-4">{language === 'en' ? 'Date & Time' : 'Datum & Tijd'}</th>
                          <th className="py-3 px-4">{language === 'en' ? 'Diet / Notes' : 'Opmerkingen'}</th>
                          <th className="py-3 px-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-200/60 font-sans" id="ledger_table_body">
                        {allReservations.map((res) => (
                          <tr key={res.id} className="hover:bg-stone-100/40 bg-white transition-colors" id={`row_${res.id}`}>
                            <td className="py-3.5 px-4 font-mono font-bold text-rose-800">{res.id}</td>
                            <td className="py-3.5 px-4">
                              <div className="font-bold text-stone-900">{res.name}</div>
                              <div className="text-[10px] text-stone-400 font-mono mt-0.5">{res.email} • {res.phone}</div>
                            </td>
                            <td className="py-3.5 px-4 font-bold text-stone-800">{res.guests} pax</td>
                            <td className="py-3.5 px-4">
                              <span className="font-serif font-semibold block">{res.date}</span>
                              <span className="font-mono text-[10px] text-emerald-800 font-semibold bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-150 block mt-1 w-fit">{res.time}</span>
                            </td>
                            <td className="py-3.5 px-4 max-w-xs space-y-1">
                              {res.dietaryRequests && (
                                <div className="text-[10px] font-semibold text-amber-800 bg-amber-50 border border-amber-100/50 px-1.5 py-0.5 rounded leading-normal">
                                  Diet: {res.dietaryRequests}
                                </div>
                              )}
                              {res.notes && (
                                <div className="text-[10px] text-stone-500 italic line-clamp-2">
                                  "{res.notes}"
                                </div>
                              )}
                              {!res.dietaryRequests && !res.notes && <span className="text-stone-400 font-mono">-</span>}
                            </td>
                            <td className="py-3.5 px-4 text-right">
                              <button
                                onClick={() => handleDeleteBooking(res.id)}
                                className="p-1 px-2.5 bg-rose-50 border border-rose-100 text-rose-800 hover:bg-rose-100 hover:text-rose-950 rounded-md transition-colors font-mono font-bold text-[10px] cursor-pointer"
                                id={`del_btn_${res.id}`}
                              >
                                {language === 'en' ? 'Seat' : 'Verwijderen'}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
