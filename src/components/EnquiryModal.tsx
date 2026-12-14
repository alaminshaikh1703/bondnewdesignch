import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Building2, Check, ChevronDown, Clock, MapPin, Plane, X } from 'lucide-react';
import {
  NZ_LOCATIONS,
  TIME_SLOTS,
  type LocationOption,
  type QuickEnquiryPayload,
} from './EnquiryPanel';

interface EnquiryModalProps {
  open: boolean;
  initialContext?: string;
  quickPayload?: QuickEnquiryPayload | null;
  onClose: () => void;
}

const COUNTRY_CODES = [
  { code: 'NZ', dial: '+64', label: 'New Zealand (+64)' },
  { code: 'AU', dial: '+61', label: 'Australia (+61)' },
  { code: 'GB', dial: '+44', label: 'United Kingdom (+44)' },
  { code: 'US', dial: '+1', label: 'United States (+1)' },
  { code: 'CA', dial: '+1', label: 'Canada (+1)' },
  { code: 'SG', dial: '+65', label: 'Singapore (+65)' },
  { code: 'HK', dial: '+852', label: 'Hong Kong (+852)' },
  { code: 'JP', dial: '+81', label: 'Japan (+81)' },
  { code: 'DE', dial: '+49', label: 'Germany (+49)' },
  { code: 'FR', dial: '+33', label: 'France (+33)' },
  { code: 'CH', dial: '+41', label: 'Switzerland (+41)' },
  { code: 'AE', dial: '+971', label: 'UAE (+971)' },
];

const SERVICE_OPTIONS = [
  'Private Arrival & Departure',
  'Executive & Corporate Mobility',
  'Chauffeur at Your Disposal',
  'Intercity & Private Journeys',
  'Private Excursions & Bespoke Journeys',
  'Private Lifestyle & Special Occasions',
  'Moments by Bond — Bespoke Delivery',
  'Bond Private Delivery',
  'Airport Transfer (Flight Tracked)',
  'Hourly & By-the-Hour Hire',
  'City-to-City Long Distance',
];

const GUEST_OPTIONS = [
  '1 Guest',
  '2 Guests',
  '3 Guests',
  '4 Guests',
  '5 Guests',
  '6 Guests',
  '7+ Guests',
];

const VEHICLE_CATEGORIES = [
  'First Class (Mercedes S-Class, Audi A8, BMW 7 Series)',
  'Business Class (Mercedes E-Class, Audi A6, BMW 5 Series)',
  'Business XL (Mercedes V-Class, VW Multivan)',
  'Ride (BMW 3 Series, Audi A3, VW Passat)',
  'Ride XL (VW Multivan, Mercedes Vito, Renault Trafic)',
  'Green (Toyota Corolla Hybrid, Tesla Model 3)',
  'Business Green (Mercedes-Benz EQS, BMW i7)',
];

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

type ModalDropdown = 'country' | 'pickup' | 'dropoff' | 'time' | 'returnTime' | null;

export function EnquiryModal({
  open,
  initialContext,
  quickPayload,
  onClose,
}: EnquiryModalProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [countryCode, setCountryCode] = useState(COUNTRY_CODES[0]);
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('');
  const [guests, setGuests] = useState('');
  const [vehicleCategory, setVehicleCategory] = useState('');
  const [pickupAddress, setPickupAddress] = useState('');
  const [dropoffAddress, setDropoffAddress] = useState('');
  const [rideDate, setRideDate] = useState(getTodayIso());
  const [rideTime, setRideTime] = useState('');
  const [returnTrip, setReturnTrip] = useState<'yes' | 'no'>('no');
  const [returnDate, setReturnDate] = useState('');
  const [returnTime, setReturnTime] = useState('');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [babySeat, setBabySeat] = useState<'no' | 'yes'>('no');
  const [bookingIntent, setBookingIntent] = useState<'quotation' | 'booking'>('quotation');
  const [openDropdown, setOpenDropdown] = useState<ModalDropdown>(null);
  const [submitted, setSubmitted] = useState(false);

  const modalCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    setSubmitted(false);
    setOpenDropdown(null);

    if (quickPayload) {
      setPickupAddress(quickPayload.pickup);
      setDropoffAddress(quickPayload.dropoff);
      setRideDate(quickPayload.dateIso || getTodayIso());
      setRideTime(quickPayload.time || '');

      if (quickPayload.mode === 'hourly') {
        setService('Hourly & By-the-Hour Hire');
        setSpecialInstructions(
          quickPayload.duration ? `Hourly charter duration: ${quickPayload.duration}` : ''
        );
      } else {
        const combined = `${quickPayload.pickup} ${quickPayload.dropoff}`.toLowerCase();
        setService(
          combined.includes('airport')
            ? 'Airport Transfer (Flight Tracked)'
            : 'City-to-City Long Distance'
        );
        setSpecialInstructions('');
      }
    } else if (initialContext) {
      const lower = initialContext.toLowerCase();
      if (lower.includes('airport')) setService('Airport Transfer (Flight Tracked)');
      else if (lower.includes('disposal')) setService('Chauffeur at Your Disposal');
      else if (lower.includes('south island')) setService('Intercity & Private Journeys');
      else if (lower.includes('corporate')) setService('Executive & Corporate Mobility');
      else if (lower.includes('escape')) setService('Private Excursions & Bespoke Journeys');
      else setService('');

      if (lower.includes('sedan')) setVehicleCategory(VEHICLE_CATEGORIES[0]);
      else if (lower.includes('van')) setVehicleCategory(VEHICLE_CATEGORIES[2]);
      else setVehicleCategory('');

      setSpecialInstructions(`Enquiry regarding: ${initialContext}`);
    }
  }, [open, initialContext, quickPayload]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (openDropdown) setOpenDropdown(null);
        else onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, openDropdown, onClose]);

  const filteredPickup = useMemo(() => {
    const q = pickupAddress.trim().toLowerCase();
    if (!q) return NZ_LOCATIONS;
    return NZ_LOCATIONS.filter((loc) => loc.label.toLowerCase().includes(q));
  }, [pickupAddress]);

  const filteredDropoff = useMemo(() => {
    const q = dropoffAddress.trim().toLowerCase();
    if (!q) return NZ_LOCATIONS;
    return NZ_LOCATIONS.filter((loc) => loc.label.toLowerCase().includes(q));
  }, [dropoffAddress]);

  if (!open) return null;

  const renderLocationIcon = (category: LocationOption['category']) => {
    if (category === 'airport') return <Plane className="h-3.5 w-3.5 shrink-0 text-[#1F4D3F]" />;
    if (category === 'hotel') return <Building2 className="h-3.5 w-3.5 shrink-0 text-[#1F4D3F]/75" />;
    return <MapPin className="h-3.5 w-3.5 shrink-0 text-neutral-400" />;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setOpenDropdown(null);
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Outer rounded shell with overflow-hidden so custom scrollbar never clips corners */}
      <div
        ref={modalCardRef}
        className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white text-[#141C1A] shadow-2xl"
        onClick={(e) => {
          const target = e.target as HTMLElement;
          if (!target.closest('[data-dropdown-root]')) {
            setOpenDropdown(null);
          }
        }}
      >
        {/* Clean fixed header inside modal */}
        <div className="relative flex shrink-0 items-center justify-center border-b border-neutral-100 px-6 py-5 sm:px-9">
          <h2
            id="booking-modal-title"
            className="font-sans text-[24px] font-bold tracking-tight text-[#111827] sm:text-[26px]"
          >
            {submitted
              ? bookingIntent === 'booking'
                ? 'Booking Request Received!'
                : 'Quotation Request Received!'
              : 'Book Your Ride Now!'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute right-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Sleek scrollable body */}
        <div className="modal-scroll flex-1 overflow-y-auto px-6 py-6 sm:px-9 sm:py-7">
          {submitted ? (
            <div className="py-8 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#1F4D3F] text-white">
                <Check className="h-6 w-6" />
              </div>
              <p className="mx-auto mt-4 max-w-md font-sans text-[14px] leading-relaxed text-neutral-600">
                Thank you, <span className="font-semibold text-[#141C1A]">{firstName} {lastName}</span>. Our New
                Zealand concierge team has received your details for{' '}
                <span className="font-semibold text-[#141C1A]">
                  {service || 'Private Chauffeur'}
                </span>{' '}
                and will contact you shortly at{' '}
                <span className="font-semibold text-[#141C1A]">{email}</span>.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-7 inline-flex h-11 items-center justify-center rounded-lg bg-[#1F4D3F] px-8 font-sans text-[13px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#173B30] cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Row 1: First Name | Last Name */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="First Name"
                  aria-label="First Name"
                  className="h-12 w-full rounded-lg border border-neutral-200 bg-neutral-50/70 px-4 font-sans text-[14px] text-neutral-900 placeholder:text-neutral-400 transition-colors focus:border-[#1F4D3F] focus:bg-white focus:outline-none"
                />
                <input
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Last Name"
                  aria-label="Last Name"
                  className="h-12 w-full rounded-lg border border-neutral-200 bg-neutral-50/70 px-4 font-sans text-[14px] text-neutral-900 placeholder:text-neutral-400 transition-colors focus:border-[#1F4D3F] focus:bg-white focus:outline-none"
                />
              </div>

              {/* Row 2: Phone No. with Country Code | Email */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div
                  data-dropdown-root
                  className="relative flex h-12 w-full rounded-lg border border-neutral-200 bg-neutral-50/70 transition-colors focus-within:border-[#1F4D3F] focus-within:bg-white"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDropdown((prev) => (prev === 'country' ? null : 'country'))
                    }
                    aria-label="Select country dialing code"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-l-lg border-r border-neutral-200 px-3 font-sans text-[13px] font-semibold text-neutral-800 hover:bg-neutral-100 cursor-pointer"
                  >
                    <span>{countryCode.code}</span>
                    <span className="font-tabular">{countryCode.dial}</span>
                    <ChevronDown className="h-3.5 w-3.5 text-neutral-400" />
                  </button>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone No."
                    aria-label="Phone No."
                    className="w-full bg-transparent px-3.5 font-sans text-[14px] text-neutral-900 placeholder:text-neutral-400 focus:outline-none"
                  />

                  {openDropdown === 'country' && (
                    <div className="modal-scroll absolute left-0 top-[calc(100%+4px)] z-30 max-h-52 w-60 overflow-y-auto rounded-xl border border-neutral-200 bg-white py-1 shadow-xl">
                      {COUNTRY_CODES.map((c) => (
                        <button
                          key={`${c.code}-${c.dial}`}
                          type="button"
                          onClick={() => {
                            setCountryCode(c);
                            setOpenDropdown(null);
                          }}
                          className="flex w-full items-center justify-between px-3.5 py-2 text-left font-sans text-[13px] text-neutral-800 hover:bg-[#F6F9F8] cursor-pointer"
                        >
                          <span>{c.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  aria-label="Email"
                  className="h-12 w-full rounded-lg border border-neutral-200 bg-neutral-50/70 px-4 font-sans text-[14px] text-neutral-900 placeholder:text-neutral-400 transition-colors focus:border-[#1F4D3F] focus:bg-white focus:outline-none"
                />
              </div>

              {/* Row 3: Service select */}
              <div>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  aria-label="Service"
                  className="h-12 w-full rounded-lg border border-neutral-200 bg-neutral-50/70 px-4 font-sans text-[14px] text-neutral-900 transition-colors focus:border-[#1F4D3F] focus:bg-white focus:outline-none"
                >
                  <option value="">Select a Service</option>
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {/* Row 4: Number of Guests | Preferred Vehicle Category */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  aria-label="Number of Guests"
                  className="h-12 w-full rounded-lg border border-neutral-200 bg-neutral-50/70 px-4 font-sans text-[14px] text-neutral-900 transition-colors focus:border-[#1F4D3F] focus:bg-white focus:outline-none"
                >
                  <option value="">Number of Guests</option>
                  {GUEST_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>

                <select
                  value={vehicleCategory}
                  onChange={(e) => setVehicleCategory(e.target.value)}
                  aria-label="Preferred Vehicle Category"
                  className="h-12 w-full rounded-lg border border-neutral-200 bg-neutral-50/70 px-4 font-sans text-[14px] text-neutral-900 transition-colors focus:border-[#1F4D3F] focus:bg-white focus:outline-none"
                >
                  <option value="">Preferred Vehicle Category</option>
                  {VEHICLE_CATEGORIES.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {/* Row 5: Pickup Address | Drop Off Address (with icons & clean suggestion popovers) */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div data-dropdown-root className="relative">
                  <div className="flex h-12 w-full items-center gap-2.5 rounded-lg border border-neutral-200 bg-neutral-50/70 px-3.5 transition-colors focus-within:border-[#1F4D3F] focus-within:bg-white">
                    <MapPin className="h-4 w-4 shrink-0 text-[#1F4D3F]" />
                    <input
                      type="text"
                      required
                      value={pickupAddress}
                      onFocus={() => setOpenDropdown('pickup')}
                      onChange={(e) => {
                        setPickupAddress(e.target.value);
                        setOpenDropdown('pickup');
                      }}
                      placeholder="Pickup address or airport"
                      aria-label="Pickup Address"
                      autoComplete="off"
                      className="w-full truncate bg-transparent font-sans text-[14px] text-neutral-900 placeholder:text-neutral-400 focus:outline-none"
                    />
                  </div>

                  {openDropdown === 'pickup' && (
                    <div className="modal-scroll absolute left-0 right-0 top-[calc(100%+4px)] z-30 max-h-52 overflow-y-auto rounded-xl border border-neutral-200 bg-white py-1 shadow-xl">
                      <p className="border-b border-neutral-100 px-3.5 py-2 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
                        Pickup Locations
                      </p>
                      {filteredPickup.map((loc) => (
                        <button
                          key={loc.label}
                          type="button"
                          onClick={() => {
                            setPickupAddress(loc.label);
                            setOpenDropdown(null);
                          }}
                          className="flex w-full items-center gap-2.5 px-3.5 py-2 text-left font-sans text-[13px] text-neutral-800 hover:bg-[#F6F9F8] cursor-pointer"
                        >
                          {renderLocationIcon(loc.category)}
                          <span className="truncate">{loc.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div data-dropdown-root className="relative">
                  <div className="flex h-12 w-full items-center gap-2.5 rounded-lg border border-neutral-200 bg-neutral-50/70 px-3.5 transition-colors focus-within:border-[#1F4D3F] focus-within:bg-white">
                    <MapPin className="h-4 w-4 shrink-0 text-[#1F4D3F]/65" />
                    <input
                      type="text"
                      required
                      value={dropoffAddress}
                      onFocus={() => setOpenDropdown('dropoff')}
                      onChange={(e) => {
                        setDropoffAddress(e.target.value);
                        setOpenDropdown('dropoff');
                      }}
                      placeholder="Drop-off address or destination"
                      aria-label="Drop Off Address"
                      autoComplete="off"
                      className="w-full truncate bg-transparent font-sans text-[14px] text-neutral-900 placeholder:text-neutral-400 focus:outline-none"
                    />
                  </div>

                  {openDropdown === 'dropoff' && (
                    <div className="modal-scroll absolute left-0 right-0 top-[calc(100%+4px)] z-30 max-h-52 overflow-y-auto rounded-xl border border-neutral-200 bg-white py-1 shadow-xl">
                      <p className="border-b border-neutral-100 px-3.5 py-2 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
                        Suggested Destinations
                      </p>
                      {filteredDropoff.map((loc) => (
                        <button
                          key={loc.label}
                          type="button"
                          onClick={() => {
                            setDropoffAddress(loc.label);
                            setOpenDropdown(null);
                          }}
                          className="flex w-full items-center gap-2.5 px-3.5 py-2 text-left font-sans text-[13px] text-neutral-800 hover:bg-[#F6F9F8] cursor-pointer"
                        >
                          {renderLocationIcon(loc.category)}
                          <span className="truncate">{loc.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Row 6: Ride Date | Pickup Time (with Clock icon & sleek time picker dropdown) */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="date"
                  required
                  value={rideDate}
                  onChange={(e) => setRideDate(e.target.value)}
                  aria-label="Ride Date"
                  className="h-12 w-full rounded-lg border border-neutral-200 bg-neutral-50/70 px-4 font-sans text-[14px] text-neutral-900 font-tabular transition-colors focus:border-[#1F4D3F] focus:bg-white focus:outline-none"
                />

                <div data-dropdown-root className="relative">
                  <div className="flex h-12 w-full items-center gap-2.5 rounded-lg border border-neutral-200 bg-neutral-50/70 px-3.5 transition-colors focus-within:border-[#1F4D3F] focus-within:bg-white">
                    <Clock className="h-4 w-4 shrink-0 text-[#1F4D3F]" />
                    <input
                      type="text"
                      required
                      value={rideTime}
                      onFocus={() => setOpenDropdown('time')}
                      onChange={(e) => setRideTime(e.target.value)}
                      placeholder="Choose your time"
                      aria-label="Choose your time"
                      autoComplete="off"
                      className="w-full bg-transparent font-sans text-[14px] text-neutral-900 font-tabular placeholder:text-neutral-400 focus:outline-none"
                    />
                    <button
                      type="button"
                      tabIndex={-1}
                      onClick={() => setOpenDropdown((prev) => (prev === 'time' ? null : 'time'))}
                      aria-label="Toggle time options"
                      className="text-neutral-400 hover:text-neutral-700 cursor-pointer"
                    >
                      <ChevronDown className="h-4 w-4" />
                    </button>
                  </div>

                  {openDropdown === 'time' && (
                    <div className="modal-scroll absolute left-0 right-0 top-[calc(100%+4px)] z-30 max-h-52 overflow-y-auto rounded-xl border border-neutral-200 bg-white py-1 shadow-xl">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => {
                            setRideTime(slot);
                            setOpenDropdown(null);
                          }}
                          className={`flex w-full items-center px-4 py-2 text-left font-sans text-[13px] font-tabular cursor-pointer ${
                            rideTime === slot
                              ? 'bg-[#E4EEEC] font-semibold text-[#1F4D3F]'
                              : 'text-neutral-700 hover:bg-[#F6F9F8]'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Row 7: Return Trip * */}
              <div className="pt-1">
                <p className="mb-2 font-sans text-[13px] font-semibold text-neutral-800">
                  Return Trip <span className="text-red-500">*</span>
                </p>
                <div className="flex items-center gap-4">
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="returnTrip"
                      value="yes"
                      checked={returnTrip === 'yes'}
                      onChange={() => setReturnTrip('yes')}
                      className="h-4 w-4 accent-[#1F4D3F]"
                    />
                    <span className="rounded-md border border-neutral-200 px-3.5 py-1.5 font-sans text-[13px] text-neutral-800">
                      Yes
                    </span>
                  </label>
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="returnTrip"
                      value="no"
                      checked={returnTrip === 'no'}
                      onChange={() => setReturnTrip('no')}
                      className="h-4 w-4 accent-[#1F4D3F]"
                    />
                    <span className="rounded-md border border-neutral-200 px-3.5 py-1.5 font-sans text-[13px] text-neutral-800">
                      No
                    </span>
                  </label>
                </div>

                {returnTrip === 'yes' && (
                  <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      type="date"
                      value={returnDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                      aria-label="Return Date"
                      className="h-12 w-full rounded-lg border border-neutral-200 bg-neutral-50/70 px-4 font-sans text-[14px] text-neutral-900 font-tabular focus:border-[#1F4D3F] focus:bg-white focus:outline-none"
                    />
                    <div data-dropdown-root className="relative">
                      <div className="flex h-12 w-full items-center gap-2.5 rounded-lg border border-neutral-200 bg-neutral-50/70 px-3.5 focus-within:border-[#1F4D3F] focus-within:bg-white">
                        <Clock className="h-4 w-4 shrink-0 text-[#1F4D3F]" />
                        <input
                          type="text"
                          value={returnTime}
                          onFocus={() => setOpenDropdown('returnTime')}
                          onChange={(e) => setReturnTime(e.target.value)}
                          placeholder="Return Time (e.g. 06:00 PM)"
                          aria-label="Return Time"
                          autoComplete="off"
                          className="w-full bg-transparent font-sans text-[14px] text-neutral-900 font-tabular placeholder:text-neutral-400 focus:outline-none"
                        />
                      </div>

                      {openDropdown === 'returnTime' && (
                        <div className="modal-scroll absolute left-0 right-0 top-[calc(100%+4px)] z-30 max-h-48 overflow-y-auto rounded-xl border border-neutral-200 bg-white py-1 shadow-xl">
                          {TIME_SLOTS.map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => {
                                setReturnTime(slot);
                                setOpenDropdown(null);
                              }}
                              className={`flex w-full items-center px-4 py-2 text-left font-sans text-[13px] font-tabular cursor-pointer ${
                                returnTime === slot
                                  ? 'bg-[#E4EEEC] font-semibold text-[#1F4D3F]'
                                  : 'text-neutral-700 hover:bg-[#F6F9F8]'
                              }`}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Row 8: Special Instructions (Optional) */}
              <div>
                <textarea
                  rows={3}
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  placeholder="Special Instructions (Optional)"
                  aria-label="Special Instructions (Optional)"
                  className="w-full rounded-lg border border-neutral-200 bg-neutral-50/70 px-4 py-3 font-sans text-[14px] text-neutral-900 placeholder:text-neutral-400 transition-colors focus:border-[#1F4D3F] focus:bg-white focus:outline-none"
                />
              </div>

              {/* Row 9: Baby Seat Required */}
              <div className="pt-1">
                <p className="mb-2 font-sans text-[13px] font-semibold text-neutral-800">
                  Baby Seat Required
                </p>
                <div className="flex items-center gap-4">
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="babySeat"
                      value="no"
                      checked={babySeat === 'no'}
                      onChange={() => setBabySeat('no')}
                      className="h-4 w-4 accent-[#1F4D3F]"
                    />
                    <span className="rounded-md border border-neutral-200 px-3.5 py-1.5 font-sans text-[13px] text-neutral-800">
                      No
                    </span>
                  </label>
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="babySeat"
                      value="yes"
                      checked={babySeat === 'yes'}
                      onChange={() => setBabySeat('yes')}
                      className="h-4 w-4 accent-[#1F4D3F]"
                    />
                    <span className="rounded-md border border-neutral-200 px-3.5 py-1.5 font-sans text-[13px] text-neutral-800">
                      Yes
                    </span>
                  </label>
                </div>
              </div>

              {/* Row 10: Booking Intent */}
              <div className="pt-1">
                <p className="mb-2 font-sans text-[13px] font-semibold text-neutral-800">
                  Booking Intent
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="bookingIntent"
                      value="quotation"
                      checked={bookingIntent === 'quotation'}
                      onChange={() => setBookingIntent('quotation')}
                      className="h-4 w-4 accent-[#1F4D3F]"
                    />
                    <span className="rounded-md border border-neutral-200 px-3.5 py-1.5 font-sans text-[13px] text-neutral-800">
                      I want quotation
                    </span>
                  </label>
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="bookingIntent"
                      value="booking"
                      checked={bookingIntent === 'booking'}
                      onChange={() => setBookingIntent('booking')}
                      className="h-4 w-4 accent-[#1F4D3F]"
                    />
                    <span className="rounded-md border border-neutral-200 px-3.5 py-1.5 font-sans text-[13px] text-neutral-800">
                      I want to make a booking
                    </span>
                  </label>
                </div>
              </div>

              {/* Row 11: SUBMIT button */}
              <div className="pt-3">
                <button
                  type="submit"
                  className="inline-flex h-12 items-center justify-center rounded-lg bg-[#1F4D3F] px-10 font-sans text-[13px] font-semibold uppercase tracking-[0.14em] text-white transition-[background-color,transform] duration-150 hover:bg-[#173B30] active:scale-[0.98] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4D3F] focus-visible:ring-offset-2"
                >
                  Submit
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
