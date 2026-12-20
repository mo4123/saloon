import { useState, useEffect, type FormEvent } from 'react';
import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  Check,
  X,
  Calendar,
  Trash2,
} from 'lucide-react';
import {
  SALON_INFO,
  SALON_SERVICES,
  SEASONAL_OFFER,
  buildWhatsAppUrl,
} from '../data/salonData';

export interface SavedBooking {
  id: string;
  reference: string;
  fullName: string;
  phone: string;
  serviceName: string;
  dateTime: string;
  offerApplied: string | null;
  createdAt: string;
}

const STORAGE_KEY = 'salon_dharmapuri_bookings_v1';

interface BookingSectionProps {
  selectedServiceName: string;
  onServiceChange: (serviceName: string) => void;
  appliedOffer: string | null;
  onClearOffer: () => void;
}

function getDefaultDateTime(): string {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  date.setHours(11, 0, 0, 0);
  const offset = date.getTimezoneOffset();
  const local = new Date(date.getTime() - offset * 60000);
  return local.toISOString().slice(0, 16);
}

function formatReadableDateTime(value: string): string {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

function loadBookings(): SavedBooking[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function BookingSection({
  selectedServiceName,
  onServiceChange,
  appliedOffer,
  onClearOffer,
}: BookingSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [dateTime, setDateTime] = useState<string>(getDefaultDateTime);
  const [formError, setFormError] = useState<string | null>(null);
  const [latestConfirmation, setLatestConfirmation] = useState<SavedBooking | null>(null);
  const [savedBookings, setSavedBookings] = useState<SavedBooking[]>(() => loadBookings());
  const [showSavedList, setShowSavedList] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedBookings));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [savedBookings]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);

    const trimmedName = fullName.trim();
    const cleanedPhone = phone.replace(/[^\d+]/g, '');

    if (trimmedName.length < 2) {
      setFormError('Please enter your full name.');
      return;
    }

    if (cleanedPhone.replace(/\D/g, '').length < 10) {
      setFormError('Please enter a valid 10-digit phone number.');
      return;
    }

    if (!dateTime) {
      setFormError('Please choose your preferred date and time.');
      return;
    }

    const reference = `SLN-${Math.floor(1000 + Math.random() * 9000)}`;
    const newBooking: SavedBooking = {
      id: `${Date.now()}`,
      reference,
      fullName: trimmedName,
      phone: phone.trim(),
      serviceName: selectedServiceName,
      dateTime,
      offerApplied: appliedOffer,
      createdAt: new Date().toISOString(),
    };

    setSavedBookings((prev) => [newBooking, ...prev].slice(0, 10));
    setLatestConfirmation(newBooking);
    setFullName('');
    setPhone('');
  };

  const handleCancelBooking = (id: string) => {
    setSavedBookings((prev) => prev.filter((item) => item.id !== id));
    if (latestConfirmation?.id === id) {
      setLatestConfirmation(null);
    }
  };

  const generalWhatsAppUrl = buildWhatsAppUrl(
    `Hello SALON Dharmapuri, I would like to book an appointment for ${selectedServiceName}.`
  );

  return (
    <section
      className="py-24 md:py-32 max-w-7xl mx-auto px-6 md:px-8 scroll-mt-20"
      id="booking"
    >
      <div
        id="contact"
        className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-[#201f1f] border border-[#444748] p-6 sm:p-8 md:p-12 scroll-mt-24"
      >
        {/* Left Column: Direct Sanctuary Contact */}
        <div className="flex flex-col justify-between">
          <div>
            <span className="text-xs font-medium text-[#ebc168] uppercase tracking-[0.12em] block mb-2.5">
              Get In Touch
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#e5e2e1] tracking-tight mb-4 [text-wrap:balance]">
              Book Your Appointment
            </h2>
            <p className="text-[15px] text-[#c4c7c7] leading-relaxed mb-8 max-w-lg">
              Ready to transform your look? Reach out directly via phone or WhatsApp, or fill out
              the booking request form.
            </p>

            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#141313] border border-[#444748] text-[#ebc168] shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#e5e2e1]">Location</h3>
                  <p className="text-sm text-[#c4c7c7] mt-0.5">{SALON_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#141313] border border-[#444748] text-[#ebc168] shrink-0">
                  <Clock className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#e5e2e1]">
                    Working Hours
                  </h3>
                  <p className="text-sm text-[#c4c7c7] mt-0.5 tabular-nums">{SALON_INFO.hours}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                className="flex-1 bg-[#c8c6c5] text-[#313030] px-5 py-4 font-bold text-xs uppercase tracking-[0.1em] flex items-center justify-center gap-2 hover:bg-[#ebc168] hover:text-[#402d00] transition-colors duration-200 whitespace-nowrap"
                href={SALON_INFO.phoneHref}
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">Call {SALON_INFO.phoneDisplay}</span>
              </a>
              <a
                className="flex-1 bg-[#25d366] text-[#0c2414] px-5 py-4 font-bold text-xs uppercase tracking-[0.1em] flex items-center justify-center gap-2 hover:bg-[#22c05c] transition-colors duration-200 whitespace-nowrap"
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
            </div>

            {savedBookings.length > 0 && (
              <div className="pt-4 border-t border-[#444748]">
                <button
                  type="button"
                  onClick={() => setShowSavedList((prev) => !prev)}
                  className="text-xs font-medium text-[#c4c7c7] hover:text-[#ebc168] transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#ebc168]" aria-hidden="true" />
                  <span className="tabular-nums">
                    {showSavedList ? 'Hide' : 'View'} your booking requests ({savedBookings.length})
                  </span>
                </button>

                {showSavedList && (
                  <ul className="mt-4 space-y-2.5 max-h-56 overflow-y-auto pr-1">
                    {savedBookings.map((booking) => (
                      <li
                        key={booking.id}
                        className="bg-[#141313] border border-[#444748] px-4 py-3 flex items-start justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-xs text-[#ebc168] font-medium tabular-nums">
                            <span>{booking.reference}</span>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#e5e2e1] truncate">{booking.serviceName}</span>
                          </div>
                          <p className="text-xs text-[#c4c7c7] mt-1 tabular-nums">
                            {booking.fullName} · {formatReadableDateTime(booking.dateTime)}
                          </p>
                          {booking.offerApplied && (
                            <p className="text-[11px] text-[#ebc168] mt-1">
                              {booking.offerApplied}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCancelBooking(booking.id)}
                          className="text-[#c4c7c7] hover:text-[#ffb4ab] p-1 transition-colors cursor-pointer shrink-0"
                          aria-label={`Remove booking request ${booking.reference}`}
                          title="Remove request"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Consultation Request Form */}
        <div className="bg-[#141313] p-6 sm:p-8 border border-[#444748]">
          {latestConfirmation ? (
            <div className="h-full flex flex-col justify-between py-2">
              <div>
                <div className="inline-flex items-center justify-center w-12 h-12 bg-[#2b2a2a] border border-[#ebc168] text-[#ebc168] mb-5">
                  <Check className="w-6 h-6" aria-hidden="true" />
                </div>
                <span className="block text-xs font-medium uppercase tracking-[0.12em] text-[#ebc168] mb-2 tabular-nums">
                  Request Received · {latestConfirmation.reference}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#e5e2e1] mb-3">
                  We will confirm shortly
                </h3>
                <p className="text-sm text-[#c4c7c7] leading-relaxed mb-6">
                  Thank you, {latestConfirmation.fullName}. Our Dharmapuri front desk will reach out
                  to confirm your appointment slot within 30 minutes.
                </p>

                <dl className="space-y-3 border-y border-[#444748] py-5 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#c4c7c7]">Service</dt>
                    <dd className="text-[#e5e2e1] font-medium text-right">
                      {latestConfirmation.serviceName}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#c4c7c7]">Preferred Time</dt>
                    <dd className="text-[#e5e2e1] font-medium text-right tabular-nums">
                      {formatReadableDateTime(latestConfirmation.dateTime)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#c4c7c7]">Contact Number</dt>
                    <dd className="text-[#e5e2e1] font-medium text-right tabular-nums">
                      {latestConfirmation.phone}
                    </dd>
                  </div>
                  {latestConfirmation.offerApplied && (
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#c4c7c7]">Applied Offer</dt>
                      <dd className="text-[#ebc168] font-medium text-right">
                        {latestConfirmation.offerApplied}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a
                  href={buildWhatsAppUrl(
                    `Hello SALON, confirming my booking request ${latestConfirmation.reference} for ${latestConfirmation.serviceName} on ${formatReadableDateTime(
                      latestConfirmation.dateTime
                    )}.${
                      latestConfirmation.offerApplied
                        ? ` Offer: ${latestConfirmation.offerApplied}.`
                        : ''
                    }`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-[#25d366] text-[#0c2414] py-3.5 px-4 text-xs font-bold uppercase tracking-[0.1em] flex items-center justify-center gap-2 hover:bg-[#22c05c] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Confirm on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setLatestConfirmation(null)}
                  className="sm:w-auto border border-[#8e9192] text-[#e5e2e1] py-3.5 px-5 text-xs font-bold uppercase tracking-[0.1em] hover:border-[#ebc168] hover:text-[#ebc168] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Book Another
                </button>
              </div>
            </div>
          ) : (
            <form className="space-y-5" onSubmit={handleSubmit} noValidate>
              <div>
                <h3 className="font-display text-2xl sm:text-[28px] font-semibold text-[#e5e2e1] leading-tight mb-1.5">
                  Request Consultation
                </h3>
                <p className="text-sm text-[#c4c7c7]">
                  Fill in your details and our front desk will confirm your slot within 30 minutes.
                </p>
              </div>

              {appliedOffer && (
                <div className="bg-[#2b2a2a] border border-[#ebc168] px-4 py-3 flex items-center justify-between gap-3">
                  <div className="text-xs">
                    <span className="text-[#ebc168] font-semibold">{appliedOffer}</span>
                    <span className="text-[#c4c7c7] block mt-0.5">{SEASONAL_OFFER.perks}</span>
                  </div>
                  <button
                    type="button"
                    onClick={onClearOffer}
                    className="text-[#c4c7c7] hover:text-[#e5e2e1] p-1 cursor-pointer shrink-0"
                    aria-label="Remove applied offer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div>
                <label
                  htmlFor="booking-full-name"
                  className="block text-xs font-medium text-[#e5e2e1] uppercase tracking-[0.08em] mb-2"
                >
                  Full Name
                </label>
                <input
                  id="booking-full-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full bg-[#201f1f] border border-[#444748] px-4 py-3 text-sm text-[#e5e2e1] placeholder:text-[#8e9192] focus:border-[#ebc168] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-phone"
                  className="block text-xs font-medium text-[#e5e2e1] uppercase tracking-[0.08em] mb-2"
                >
                  Phone Number
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full bg-[#201f1f] border border-[#444748] px-4 py-3 text-sm text-[#e5e2e1] placeholder:text-[#8e9192] focus:border-[#ebc168] focus:outline-none transition-colors tabular-nums"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-service"
                  className="block text-xs font-medium text-[#e5e2e1] uppercase tracking-[0.08em] mb-2"
                >
                  Select Service
                </label>
                <select
                  id="booking-service"
                  value={selectedServiceName}
                  onChange={(e) => onServiceChange(e.target.value)}
                  className="w-full bg-[#201f1f] border border-[#444748] px-4 py-3 text-sm text-[#e5e2e1] focus:border-[#ebc168] focus:outline-none transition-colors cursor-pointer"
                >
                  {SALON_SERVICES.map((service) => (
                    <option key={service.id} value={service.name} className="bg-[#201f1f]">
                      {service.name} ({service.priceLabel})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="booking-datetime"
                  className="block text-xs font-medium text-[#e5e2e1] uppercase tracking-[0.08em] mb-2"
                >
                  Preferred Date &amp; Time
                </label>
                <input
                  id="booking-datetime"
                  type="datetime-local"
                  required
                  value={dateTime}
                  onChange={(e) => setDateTime(e.target.value)}
                  className="w-full bg-[#201f1f] border border-[#444748] px-4 py-3 text-sm text-[#e5e2e1] focus:border-[#ebc168] focus:outline-none transition-colors tabular-nums"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs text-[#ffb4ab]">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="w-full bg-[#ebc168] text-[#402d00] py-4 font-bold text-xs uppercase tracking-[0.12em] hover:bg-[#c8c6c5] hover:text-[#313030] transition-colors duration-200 cursor-pointer"
              >
                Submit Request
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
