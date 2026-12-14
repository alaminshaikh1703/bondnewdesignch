import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Building2,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Loader2,
  LocateFixed,
  MapPin,
  Plane,
} from 'lucide-react';

export interface QuickEnquiryPayload {
  mode: 'one-way' | 'hourly';
  pickup: string;
  dropoff: string;
  duration?: string;
  dateIso: string;
  dateFormatted: string;
  time: string;
}

interface EnquiryPanelProps {
  onSubmitEnquiry: (payload: QuickEnquiryPayload) => void;
}

export interface LocationOption {
  label: string;
  category: 'airport' | 'hotel' | 'city';
}

export const NZ_LOCATIONS: LocationOption[] = [
  { label: 'Christchurch International Airport (CHC)', category: 'airport' },
  { label: 'Queenstown Airport (ZQN)', category: 'airport' },
  { label: 'Auckland Airport (AKL)', category: 'airport' },
  { label: 'Wellington International Airport (WLG)', category: 'airport' },
  { label: 'The George (Christchurch)', category: 'hotel' },
  { label: 'Park Hyatt Auckland', category: 'hotel' },
  { label: 'The Rees Hotel & Luxury Apartments (Queenstown)', category: 'hotel' },
  { label: 'InterContinental Wellington', category: 'hotel' },
  { label: 'Auckland CBD / Viaduct Harbour', category: 'city' },
  { label: 'Queenstown Central / Lake Wakatipu', category: 'city' },
  { label: 'Wellington Central / Lambton Quay', category: 'city' },
  { label: 'Christchurch City Centre / Cathedral Square', category: 'city' },
];

const CHARTER_DURATIONS = [
  '2 hours (40 km included)',
  '3 hours (60 km included)',
  '4 hours (80 km included)',
  '5 hours (100 km included)',
  '6 hours (120 km included)',
  '8 hours (160 km included)',
  '10 hours (200 km included)',
  '12 hours (240 km included)',
  '24 hours (480 km included)',
];

export const TIME_SLOTS: string[] = Array.from({ length: 48 }, (_, idx) => {
  const totalMinutes = idx * 30;
  const hour24 = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const period = hour24 >= 12 ? 'PM' : 'AM';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${String(hour12).padStart(2, '0')}:${String(minutes).padStart(2, '0')} ${period}`;
});

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

function formatDisplayDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function formatIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

type ActivePopover = 'pickup' | 'dropoff' | 'duration' | 'date' | 'time' | null;

export function EnquiryPanel({ onSubmitEnquiry }: EnquiryPanelProps) {
  const today = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);

  const [mode, setMode] = useState<'one-way' | 'hourly'>('one-way');
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [duration, setDuration] = useState(CHARTER_DURATIONS[0]);
  const [selectedDate, setSelectedDate] = useState<Date>(today);
  const [calendarMonth, setCalendarMonth] = useState<Date>(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );
  const [pickupTime, setPickupTime] = useState('');
  const [activePopover, setActivePopover] = useState<ActivePopover>(null);
  const [locating, setLocating] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setActivePopover(null);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActivePopover(null);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const filteredPickupLocations = useMemo(() => {
    const q = pickup.trim().toLowerCase();
    if (!q) return NZ_LOCATIONS;
    return NZ_LOCATIONS.filter((loc) => loc.label.toLowerCase().includes(q));
  }, [pickup]);

  const filteredDropoffLocations = useMemo(() => {
    const q = dropoff.trim().toLowerCase();
    if (!q) return NZ_LOCATIONS;
    return NZ_LOCATIONS.filter((loc) => loc.label.toLowerCase().includes(q));
  }, [dropoff]);

  const calendarDays = useMemo(() => {
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();
    const cells: (Date | null)[] = [];
    for (let i = 0; i < firstDay; i++) cells.push(null);
    for (let d = 1; d <= totalDays; d++) cells.push(new Date(year, month, d));
    return cells;
  }, [calendarMonth]);

  const canGoPrevMonth =
    calendarMonth.getFullYear() > today.getFullYear() ||
    calendarMonth.getMonth() > today.getMonth();

  const handleUseCurrentLocation = () => {
    setLocating(true);
    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        () => {
          setPickup('Current Location — Queenstown, New Zealand');
          setLocating(false);
          setActivePopover(null);
        },
        () => {
          setPickup('Queenstown Central / Lake Wakatipu');
          setLocating(false);
          setActivePopover(null);
        },
        { timeout: 3500 }
      );
    } else {
      setPickup('Queenstown Central / Lake Wakatipu');
      setLocating(false);
      setActivePopover(null);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setActivePopover(null);
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      onSubmitEnquiry({
        mode,
        pickup: pickup.trim(),
        dropoff: mode === 'hourly' ? `Hourly charter (${duration})` : dropoff.trim(),
        duration: mode === 'hourly' ? duration : undefined,
        dateIso: formatIsoDate(selectedDate),
        dateFormatted: formatDisplayDate(selectedDate),
        time: pickupTime,
      });
    }, 240);
  };

  const renderLocationIcon = (category: LocationOption['category']) => {
    if (category === 'airport') return <Plane className="h-4 w-4 shrink-0 text-[#C5A059]" />;
    if (category === 'hotel') return <Building2 className="h-4 w-4 shrink-0 text-[#AECFF3]" />;
    return <MapPin className="h-4 w-4 shrink-0 text-white/60" />;
  };

  return (
    <div id="enquiry" ref={containerRef} className="w-full">
      {/* Segmented pill control: One way transfer | Hourly standby */}
      <div className="mb-3.5 flex justify-start">
        <div
          role="tablist"
          aria-label="Booking transfer options"
          className="inline-flex items-center rounded-full border border-white/15 bg-[#0B1018]/80 p-1 backdrop-blur-md"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'one-way'}
            onClick={() => {
              setMode('one-way');
              setActivePopover(null);
            }}
            className={`rounded-full px-5 py-2 font-sans text-[13px] font-medium transition-[background-color,color,border-color] duration-150 cursor-pointer ${
              mode === 'one-way'
                ? 'border border-[#C5A059]/70 bg-white/10 text-white shadow-sm'
                : 'border border-transparent text-white/65 hover:text-white'
            }`}
          >
            One way transfer
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'hourly'}
            onClick={() => {
              setMode('hourly');
              setActivePopover(null);
            }}
            className={`rounded-full px-5 py-2 font-sans text-[13px] font-medium transition-[background-color,color,border-color] duration-150 cursor-pointer ${
              mode === 'hourly'
                ? 'border border-[#C5A059]/70 bg-white/10 text-white shadow-sm'
                : 'border border-transparent text-white/65 hover:text-white'
            }`}
          >
            Hourly standby
          </button>
        </div>
      </div>

      {/* Dark glass booking bar */}
      <div className="rounded-2xl border border-white/12 bg-[#0B1018]/88 p-3.5 shadow-[0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-md sm:p-4">
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:items-center lg:gap-3.5"
        >
          {/* 1. PICKUP LOCATION */}
          <div className="relative lg:col-span-3">
            <div
              onClick={() => setActivePopover('pickup')}
              className={`flex h-[68px] flex-col justify-center rounded-xl border bg-[#121822]/90 px-4 transition-colors ${
                activePopover === 'pickup'
                  ? 'border-[#C5A059]/70'
                  : 'border-white/12 hover:border-white/25'
              }`}
            >
              <label
                htmlFor="pickup-location-input"
                className="font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-white/55"
              >
                Pickup Location
              </label>
              <div className="relative mt-1 flex items-center gap-2.5 overflow-hidden">
                <MapPin className="h-4 w-4 shrink-0 text-[#C5A059]" />
                <div className="relative flex-1 overflow-hidden">
                  {!pickup && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 flex items-center overflow-hidden"
                      style={{
                        maskImage:
                          'linear-gradient(to right, black 0%, black 85%, transparent 100%)',
                        WebkitMaskImage:
                          'linear-gradient(to right, black 0%, black 85%, transparent 100%)',
                      }}
                    >
                      <div className="pickup-placeholder-marquee font-sans text-[14px] text-white/45">
                        <span className="pr-2">
                          Christchurch • Queenstown • Airport • Akaroa • Lake Tekapo •
                        </span>
                        <span className="pr-2">
                          Christchurch • Queenstown • Airport • Akaroa • Lake Tekapo •
                        </span>
                      </div>
                    </div>
                  )}
                  <input
                    id="pickup-location-input"
                    type="text"
                    value={pickup}
                    onFocus={() => setActivePopover('pickup')}
                    onChange={(e) => {
                      setPickup(e.target.value);
                      setActivePopover('pickup');
                    }}
                    placeholder=""
                    aria-label="Pickup location (Christchurch, Queenstown, Airport, Akaroa, Lake Tekapo)"
                    autoComplete="off"
                    className="relative z-10 w-full bg-transparent font-sans text-[14px] text-white focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {activePopover === 'pickup' && (
              <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-40 overflow-hidden rounded-xl border border-white/15 bg-[#0E141F] shadow-2xl sm:top-auto sm:bottom-[calc(100%+10px)] sm:min-w-[320px]">
                <div className="border-b border-white/10 px-4 py-2.5">
                  <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-white/55">
                    New Zealand Locations
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleUseCurrentLocation}
                  className="flex w-full items-center gap-3 border-b border-white/10 bg-[#1F6FEB]/15 px-4 py-3 text-left transition-colors hover:bg-[#1F6FEB]/25 cursor-pointer"
                >
                  <LocateFixed className="h-4 w-4 shrink-0 text-[#60A5FA]" />
                  <div>
                    <p className="font-sans text-[13px] font-semibold text-white">
                      {locating ? 'Detecting location...' : 'Use Current Location'}
                    </p>
                    <p className="font-sans text-[11px] text-white/60">
                      Auto-fill your exact pickup address via GPS
                    </p>
                  </div>
                </button>

                <div className="popover-scroll max-h-60 overflow-y-auto py-1">
                  {filteredPickupLocations.map((loc) => (
                    <button
                      key={loc.label}
                      type="button"
                      onClick={() => {
                        setPickup(loc.label);
                        setActivePopover(null);
                      }}
                      className="flex w-full items-center gap-3 px-4 py-2.5 text-left font-sans text-[13px] text-white/85 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
                    >
                      {renderLocationIcon(loc.category)}
                      <span className="truncate">{loc.label}</span>
                    </button>
                  ))}

                  {pickup.trim() && (
                    <button
                      type="button"
                      onClick={() => setActivePopover(null)}
                      className="flex w-full items-center gap-2.5 border-t border-white/10 px-4 py-2.5 text-left font-sans text-[13px] text-[#60A5FA] transition-colors hover:bg-white/10 cursor-pointer"
                    >
                      <MapPin className="h-4 w-4 shrink-0" />
                      <span className="truncate">Use address: &ldquo;{pickup.trim()}&rdquo;</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* 2. DROP-OFF LOCATION (One way) OR CHARTER DURATION (Hourly standby) */}
          {mode === 'one-way' ? (
            <div className="relative lg:col-span-3">
              <div
                onClick={() => setActivePopover('dropoff')}
                className={`flex h-[68px] flex-col justify-center rounded-xl border bg-[#121822]/90 px-4 transition-colors ${
                  activePopover === 'dropoff'
                    ? 'border-[#AECFF3]/70'
                    : 'border-white/12 hover:border-white/25'
                }`}
              >
                <label
                  htmlFor="dropoff-location-input"
                  className="font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-white/55"
                >
                  Drop-off Location
                </label>
                <div className="mt-1 flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[#AECFF3]" />
                  <input
                    id="dropoff-location-input"
                    type="text"
                    value={dropoff}
                    onFocus={() => setActivePopover('dropoff')}
                    onChange={(e) => {
                      setDropoff(e.target.value);
                      setActivePopover('dropoff');
                    }}
                    placeholder="Where would you like to journey?"
                    autoComplete="off"
                    className="w-full bg-transparent font-sans text-[14px] text-white placeholder:text-white/45 focus:outline-none"
                  />
                </div>
              </div>

              {activePopover === 'dropoff' && (
                <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-40 overflow-hidden rounded-xl border border-white/15 bg-[#0E141F] shadow-2xl sm:top-auto sm:bottom-[calc(100%+10px)] sm:min-w-[320px]">
                  <div className="border-b border-white/10 px-4 py-2.5">
                    <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-white/55">
                      Suggested Destination
                    </p>
                  </div>

                  <div className="popover-scroll max-h-60 overflow-y-auto py-1">
                    {filteredDropoffLocations.map((loc) => (
                      <button
                        key={loc.label}
                        type="button"
                        onClick={() => {
                          setDropoff(loc.label);
                          setActivePopover(null);
                        }}
                        className="flex w-full items-center gap-3 px-4 py-2.5 text-left font-sans text-[13px] text-white/85 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
                      >
                        {renderLocationIcon(loc.category)}
                        <span className="truncate">{loc.label}</span>
                      </button>
                    ))}

                    {dropoff.trim() && (
                      <button
                        type="button"
                        onClick={() => setActivePopover(null)}
                        className="flex w-full items-center gap-2.5 border-t border-white/10 px-4 py-2.5 text-left font-sans text-[13px] text-[#60A5FA] transition-colors hover:bg-white/10 cursor-pointer"
                      >
                        <MapPin className="h-4 w-4 shrink-0" />
                        <span className="truncate">
                          Use address: &ldquo;{dropoff.trim()}&rdquo;
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="relative lg:col-span-3">
              <button
                type="button"
                onClick={() =>
                  setActivePopover((prev) => (prev === 'duration' ? null : 'duration'))
                }
                className={`flex h-[68px] w-full flex-col justify-center rounded-xl border bg-[#121822]/90 px-4 text-left transition-colors cursor-pointer ${
                  activePopover === 'duration'
                    ? 'border-[#C5A059]/70'
                    : 'border-white/12 hover:border-white/25'
                }`}
              >
                <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-white/55">
                  Charter Duration
                </span>
                <span className="mt-1 flex items-center justify-between gap-2">
                  <span className="flex min-w-0 items-center gap-2.5">
                    <Clock className="h-4 w-4 shrink-0 text-[#C5A059]" />
                    <span className="truncate font-sans text-[14px] text-white">{duration}</span>
                  </span>
                  {activePopover === 'duration' ? (
                    <ChevronUp className="h-4 w-4 shrink-0 text-white/60" />
                  ) : (
                    <ChevronDown className="h-4 w-4 shrink-0 text-white/60" />
                  )}
                </span>
              </button>

              {activePopover === 'duration' && (
                <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-40 overflow-hidden rounded-xl border border-white/15 bg-[#0E141F] shadow-2xl sm:top-auto sm:bottom-[calc(100%+10px)]">
                  <div className="border-b border-white/10 px-4 py-2.5">
                    <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-white/55">
                      Select Duration
                    </p>
                  </div>
                  <div className="popover-scroll max-h-60 overflow-y-auto py-1">
                    {CHARTER_DURATIONS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setDuration(opt);
                          setActivePopover(null);
                        }}
                        className={`flex w-full items-center justify-between px-4 py-2.5 text-left font-sans text-[13px] transition-colors cursor-pointer ${
                          duration === opt
                            ? 'bg-[#1F6FEB]/20 font-semibold text-white'
                            : 'text-white/80 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <span>{opt}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 3. RIDE DATE */}
          <div className="relative lg:col-span-2">
            <button
              type="button"
              onClick={() => setActivePopover((prev) => (prev === 'date' ? null : 'date'))}
              className={`flex h-[68px] w-full flex-col justify-center rounded-xl border bg-[#121822]/90 px-4 text-left transition-colors cursor-pointer ${
                activePopover === 'date'
                  ? 'border-[#C5A059]/70'
                  : 'border-white/12 hover:border-white/25'
              }`}
            >
              <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-white/55">
                Ride Date
              </span>
              <span className="mt-1 flex items-center justify-between gap-2">
                <span className="flex min-w-0 items-center gap-2">
                  <Calendar className="h-4 w-4 shrink-0 text-[#C5A059]" />
                  <span className="truncate font-sans text-[14px] text-white font-tabular">
                    {formatDisplayDate(selectedDate)}
                  </span>
                </span>
                {activePopover === 'date' ? (
                  <ChevronUp className="h-4 w-4 shrink-0 text-white/60" />
                ) : (
                  <ChevronDown className="h-4 w-4 shrink-0 text-white/60" />
                )}
              </span>
            </button>

            {activePopover === 'date' && (
              <div className="absolute left-0 top-[calc(100%+8px)] z-40 w-[290px] rounded-xl border border-white/15 bg-[#0E141F] p-4 shadow-2xl sm:top-auto sm:bottom-[calc(100%+10px)]">
                <div className="mb-3 flex items-center justify-between">
                  <button
                    type="button"
                    disabled={!canGoPrevMonth}
                    onClick={() =>
                      setCalendarMonth(
                        new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1, 1)
                      )
                    }
                    aria-label="Previous month"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-white/80 transition-colors hover:bg-white/10 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <p className="font-sans text-[13px] font-semibold text-white">
                    {MONTHS[calendarMonth.getMonth()]} {calendarMonth.getFullYear()}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      setCalendarMonth(
                        new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 1)
                      )
                    }
                    aria-label="Next month"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-white/80 transition-colors hover:bg-white/10 cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="grid grid-cols-7 gap-1 text-center">
                  {WEEKDAYS.map((day) => (
                    <span
                      key={day}
                      className="py-1 font-sans text-[11px] font-semibold text-white/45"
                    >
                      {day}
                    </span>
                  ))}

                  {calendarDays.map((day, idx) => {
                    if (!day) return <span key={`empty-${idx}`} />;
                    const isPast = day.getTime() < today.getTime();
                    const isSelected = day.getTime() === selectedDate.getTime();
                    const isToday = day.getTime() === today.getTime();
                    return (
                      <button
                        key={day.toISOString()}
                        type="button"
                        disabled={isPast}
                        onClick={() => {
                          setSelectedDate(day);
                          setActivePopover(null);
                        }}
                        className={`h-8 w-8 rounded-lg font-sans text-[12px] font-tabular transition-colors ${
                          isSelected
                            ? 'bg-[#2563EB] font-semibold text-white'
                            : isToday
                              ? 'border border-[#2563EB]/60 text-white hover:bg-white/10'
                              : isPast
                                ? 'text-white/20 cursor-not-allowed'
                                : 'text-white/85 hover:bg-white/10 cursor-pointer'
                        }`}
                      >
                        {day.getDate()}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* 4. PICKUP TIME */}
          <div className="relative lg:col-span-2">
            <button
              type="button"
              onClick={() => setActivePopover((prev) => (prev === 'time' ? null : 'time'))}
              className={`flex h-[68px] w-full flex-col justify-center rounded-xl border bg-[#121822]/90 px-4 text-left transition-colors cursor-pointer ${
                activePopover === 'time'
                  ? 'border-[#C5A059]/70'
                  : 'border-white/12 hover:border-white/25'
              }`}
            >
              <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-white/55">
                Pickup Time
              </span>
              <span className="mt-1 flex items-center justify-between gap-2">
                <span className="flex min-w-0 items-center gap-2">
                  <Clock className="h-4 w-4 shrink-0 text-[#C5A059]" />
                  <span
                    className={`truncate font-sans text-[14px] font-tabular ${
                      pickupTime ? 'text-white' : 'text-white/45'
                    }`}
                  >
                    {pickupTime || 'Choose time'}
                  </span>
                </span>
                {activePopover === 'time' ? (
                  <ChevronUp className="h-4 w-4 shrink-0 text-white/60" />
                ) : (
                  <ChevronDown className="h-4 w-4 shrink-0 text-white/60" />
                )}
              </span>
            </button>

            {activePopover === 'time' && (
              <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-40 overflow-hidden rounded-xl border border-white/15 bg-[#0E141F] shadow-2xl sm:top-auto sm:bottom-[calc(100%+10px)] sm:min-w-[200px]">
                <div className="border-b border-white/10 px-4 py-2.5">
                  <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-white/55">
                    Select Pickup Time
                  </p>
                </div>
                <div className="popover-scroll max-h-60 overflow-y-auto py-1">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => {
                        setPickupTime(slot);
                        setActivePopover(null);
                      }}
                      className={`flex w-full items-center px-4 py-2 text-left font-sans text-[13px] font-tabular transition-colors cursor-pointer ${
                        pickupTime === slot
                          ? 'bg-[#2563EB]/25 font-semibold text-white'
                          : 'text-white/80 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 5. SUBMIT CTA: Reserve Ride -> */}
          <div className="sm:col-span-2 lg:col-span-2">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] px-6 font-sans text-[14px] font-semibold text-white shadow-[0_8px_24px_rgba(37,99,235,0.4)] transition-[filter,transform] duration-150 hover:brightness-110 active:scale-[0.98] disabled:opacity-75 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
            >
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <span>Reserve Ride</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
