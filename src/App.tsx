import { useState, useMemo } from 'react';
import {
  Scissors,
  ArrowRight,
  BadgeCheck,
  Leaf,
  Compass,
  Star,
  MessageCircle,
} from 'lucide-react';
import {
  SALON_INFO,
  SALON_SERVICES,
  SERVICE_CATEGORIES,
  SANCTUARY_PILLARS,
  TRANSFORMATIONS,
  TESTIMONIALS,
  SEASONAL_OFFER,
  buildWhatsAppUrl,
  type ServiceCategory,
  type SanctuaryPillar,
} from './data/salonData';
import { Navbar } from './components/Navbar';
import { SalonImage } from './components/SalonImage';
import { TransformationCard } from './components/TransformationCard';
import { BookingSection } from './components/BookingSection';

function PillarIcon({ icon }: { icon: SanctuaryPillar['icon'] }) {
  if (icon === 'verified') return <BadgeCheck className="w-5 h-5" aria-hidden="true" />;
  if (icon === 'spa') return <Leaf className="w-5 h-5" aria-hidden="true" />;
  return <Compass className="w-5 h-5" aria-hidden="true" />;
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('Featured');
  const [selectedServiceName, setSelectedServiceName] = useState<string>(SALON_SERVICES[0].name);
  const [appliedOffer, setAppliedOffer] = useState<string | null>(null);

  const visibleServices = useMemo(() => {
    if (activeCategory === 'Featured') {
      return SALON_SERVICES.filter((service) => service.featured);
    }
    return SALON_SERVICES.filter((service) => service.category === activeCategory);
  }, [activeCategory]);

  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleReserveService = (serviceId: string) => {
    const match = SALON_SERVICES.find((s) => s.id === serviceId);
    if (match) {
      setSelectedServiceName(match.name);
    }
    scrollToBooking();
  };

  const handleClaimOffer = () => {
    setAppliedOffer(SEASONAL_OFFER.title);
    setSelectedServiceName(SEASONAL_OFFER.defaultServiceName);
    scrollToBooking();
  };

  const floatingWhatsAppUrl = buildWhatsAppUrl(
    'Hello SALON Dharmapuri, I would like to inquire about your hair and beauty services.'
  );

  return (
    <div id="top" className="min-h-screen bg-[#141313] text-[#e5e2e1] flex flex-col">
      <Navbar onBookClick={scrollToBooking} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative min-h-[82vh] md:min-h-[88vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <SalonImage
              src={SALON_INFO.heroImage}
              alt="Luxury minimalist hair and beauty salon interior with backlit oval mirrors and warm champagne gold lighting"
              className="w-full h-full"
              imgClassName="object-center"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#141313]/75 via-[#141313]/65 to-[#141313] z-10"
          />

          <div className="relative z-20 max-w-4xl mx-auto px-6 md:px-8 text-center py-24 md:py-32">
            <p className="text-xs font-medium text-[#ebc168] tracking-[0.18em] uppercase mb-6">
              {SALON_INFO.tagline}
            </p>
            <h1 className="font-display text-[clamp(2.5rem,5vw,3.75rem)] leading-[1.1] tracking-[-0.02em] font-bold text-[#e5e2e1] mb-6 [text-wrap:balance]">
              Look Good, Feel Great
            </h1>
            <p className="text-base md:text-lg text-[#c4c7c7] leading-relaxed max-w-2xl mx-auto mb-10">
              Experience uncompromising luxury and elite craftsmanship at our avant-garde hair and
              beauty sanctuary. Where artistic vision meets meticulous personal care.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <button
                type="button"
                onClick={scrollToBooking}
                className="w-full sm:w-auto bg-[#ebc168] text-[#402d00] px-8 py-4 font-bold text-xs uppercase tracking-[0.12em] hover:bg-[#c8c6c5] hover:text-[#313030] transition-colors duration-200 whitespace-nowrap cursor-pointer"
              >
                Book Your Session
              </button>
              <a
                href="#services"
                className="w-full sm:w-auto border border-[#8e9192] text-[#e5e2e1] px-8 py-4 font-bold text-xs uppercase tracking-[0.12em] hover:border-[#e5e2e1] transition-colors duration-200 whitespace-nowrap text-center"
              >
                Explore Services
              </a>
            </div>
          </div>
        </section>

        {/* Featured Services Section */}
        <section
          className="py-24 md:py-32 max-w-7xl mx-auto px-6 md:px-8 scroll-mt-20"
          id="services"
        >
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-10">
            <div>
              <span className="text-xs font-medium text-[#ebc168] uppercase tracking-[0.12em] block mb-2.5">
                Curated Treatments
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#e5e2e1] tracking-tight">
                Featured Services
              </h2>
            </div>
            <p className="text-[#c4c7c7] max-w-md text-[15px] leading-relaxed">
              Meticulously crafted styling and restorative procedures tailored to your distinctive
              personality.
            </p>
          </div>

          {/* Interactive Category Filter */}
          <div
            className="flex items-center gap-2 overflow-x-auto pb-2 mb-10 border-b border-[#444748]"
            role="tablist"
            aria-label="Filter salon services"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 -mb-[1px] ${
                    isActive
                      ? 'text-[#ebc168] border-[#ebc168]'
                      : 'text-[#c4c7c7] border-transparent hover:text-[#e5e2e1]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div
            className={`grid grid-cols-1 gap-8 ${
              visibleServices.length === 1
                ? 'md:grid-cols-2'
                : visibleServices.length === 2
                  ? 'md:grid-cols-2'
                  : 'md:grid-cols-3'
            }`}
          >
            {visibleServices.map((service, index) => (
              <article
                key={service.id}
                className="bg-[#201f1f] border border-[#444748] p-7 sm:p-8 flex flex-col justify-between group hover:border-[#ebc168] transition-colors duration-200"
              >
                <div>
                  {service.image ? (
                    <SalonImage
                      src={service.image}
                      alt={service.imageAlt || service.name}
                      fallbackLabel={service.name}
                      className="aspect-[4/3] w-full mb-6 border border-[#444748]/60"
                      imgClassName="group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  ) : (
                    <div className="aspect-[4/3] w-full mb-6 border border-[#444748]/70 bg-gradient-to-br from-[#2b2a2a] via-[#1c1b1b] to-[#141313] p-6 flex flex-col justify-between">
                      <span className="font-display text-3xl font-semibold text-[#ebc168] tabular-nums">
                        {String(index + 1).padStart(2, '0')}.
                      </span>
                      <div>
                        <p className="text-xs text-[#c4c7c7] uppercase tracking-[0.12em]">
                          Signature Treatment
                        </p>
                        <p className="font-display text-xl text-[#e5e2e1] mt-1">{service.name}</p>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-2 text-xs text-[#c4c7c7] mb-3 tabular-nums">
                    <span>{service.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{service.duration}</span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-[#e5e2e1] mb-3 leading-snug">
                    {service.name}
                  </h3>
                  <p className="text-[#c4c7c7] text-[15px] leading-relaxed mb-7">
                    {service.description}
                  </p>
                </div>

                <div className="flex justify-between items-center pt-5 border-t border-[#444748] gap-4">
                  <span className="font-display text-lg font-semibold text-[#ebc168] tabular-nums">
                    {service.priceLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleReserveService(service.id)}
                    className="text-xs font-bold uppercase tracking-[0.08em] text-[#e5e2e1] group-hover:text-[#ebc168] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Reserve
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Why Choose Our Sanctuary */}
        <section
          className="py-24 md:py-32 bg-[#1c1b1b] border-y border-[#444748] scroll-mt-20"
          id="about"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-stretch">
              <div className="flex flex-col justify-center">
                <span className="text-xs font-medium text-[#ebc168] uppercase tracking-[0.12em] block mb-2.5">
                  Uncompromising Standards
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#e5e2e1] tracking-tight mb-6 [text-wrap:balance]">
                  Why Choose Our Sanctuary
                </h2>
                <p className="text-[#c4c7c7] text-[15px] leading-relaxed mb-9 max-w-xl">
                  We reject conventional salon tropes in favor of an elite, contemporary art
                  gallery atmosphere. Every detail is engineered for your absolute comfort and
                  stylistic elevation.
                </p>

                <div className="space-y-6">
                  {SANCTUARY_PILLARS.map((pillar) => (
                    <div key={pillar.id} className="flex items-start gap-4">
                      <div className="p-3 bg-[#353434] border border-[#444748] text-[#ebc168] shrink-0">
                        <PillarIcon icon={pillar.icon} />
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-semibold text-[#e5e2e1] mb-1">
                          {pillar.title}
                        </h3>
                        <p className="text-[#c4c7c7] text-sm leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative min-h-[420px] lg:min-h-[500px] pb-6 sm:pb-0">
                <SalonImage
                  src={SALON_INFO.aboutImage}
                  alt="Sculptural black styling chairs beside backlit oval brass mirrors inside our Dharmapuri sanctuary"
                  fallbackLabel="SALON Dharmapuri Interior"
                  className="w-full h-full min-h-[420px] lg:min-h-[500px] border border-[#444748]"
                  imgClassName="object-right"
                />
                <div className="sm:absolute sm:-bottom-7 sm:-left-7 mt-4 sm:mt-0 bg-[#201f1f] border border-[#444748] p-6 max-w-xs">
                  <p className="font-display text-4xl font-bold text-[#ebc168] mb-1 tabular-nums">
                    100%
                  </p>
                  <p className="text-[#c4c7c7] text-xs leading-relaxed">
                    Dedicated client satisfaction with tailored consultations before every single
                    service.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Before & After Gallery */}
        <section
          className="py-24 md:py-32 max-w-7xl mx-auto px-6 md:px-8 scroll-mt-20"
          id="gallery"
        >
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-medium text-[#ebc168] uppercase tracking-[0.12em] block mb-2.5">
              Transformations
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#e5e2e1] tracking-tight mb-4 [text-wrap:balance]">
              Before &amp; After Gallery
            </h2>
            <p className="text-[#c4c7c7] text-[15px] leading-relaxed">
              Witness the remarkable artistry of our master stylists through these striking visual
              transformations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {TRANSFORMATIONS.map((item) => (
              <TransformationCard
                key={item.id}
                item={item}
                onReserve={handleReserveService}
              />
            ))}
          </div>
        </section>

        {/* Seasonal Glow Package Offer Banner */}
        <section className="py-8 md:py-12 max-w-7xl mx-auto px-6 md:px-8">
          <div className="bg-[#2b2a2a] border border-[#ebc168] p-8 md:p-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#ebc168] block mb-3">
                {SEASONAL_OFFER.kicker}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#e5e2e1] tracking-tight mb-3 [text-wrap:balance]">
                {SEASONAL_OFFER.title}
              </h2>
              <p className="text-[#c4c7c7] text-[15px] leading-relaxed">
                {SEASONAL_OFFER.description}
              </p>
            </div>
            <button
              type="button"
              onClick={handleClaimOffer}
              className="w-full md:w-auto bg-[#ebc168] text-[#402d00] px-8 py-4 font-bold text-xs uppercase tracking-[0.12em] hover:bg-[#c8c6c5] hover:text-[#313030] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Claim Offer Now
            </button>
          </div>
        </section>

        {/* Testimonials */}
        <section
          className="py-24 md:py-32 mt-12 bg-[#1c1b1b] border-y border-[#444748] scroll-mt-20"
          id="testimonials"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-xs font-medium text-[#ebc168] uppercase tracking-[0.12em] block mb-2.5">
                Client Experiences
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#e5e2e1] tracking-tight mb-4 [text-wrap:balance]">
                Words From Our Patrons
              </h2>
              <p className="text-[#c4c7c7] text-[15px] leading-relaxed">
                Read genuine feedback from clients who have experienced our luxury treatments in
                Dharmapuri.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {TESTIMONIALS.map((testimonial) => (
                <figure
                  key={testimonial.id}
                  className="bg-[#201f1f] border border-[#444748] p-8 flex flex-col justify-between"
                >
                  <div>
                    <div
                      className="flex items-center gap-1 text-[#ebc168] mb-5"
                      aria-label={`${testimonial.rating} out of 5 stars`}
                    >
                      {Array.from({ length: testimonial.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-4 h-4 fill-[#ebc168] text-[#ebc168]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <blockquote className="text-[#e5e2e1] text-[15px] italic leading-relaxed mb-7">
                      “{testimonial.quote}”
                    </blockquote>
                  </div>

                  <figcaption className="flex items-center gap-4 pt-5 border-t border-[#444748]">
                    <div
                      aria-hidden="true"
                      className="w-12 h-12 bg-[#2b2a2a] border border-[#444748] flex items-center justify-center font-display text-sm font-semibold text-[#ebc168] shrink-0"
                    >
                      {testimonial.initials}
                    </div>
                    <div className="min-w-0">
                      <p className="font-display text-lg font-semibold text-[#e5e2e1] leading-snug truncate">
                        {testimonial.name}
                      </p>
                      <p className="text-[#c4c7c7] text-xs mt-0.5 truncate">
                        {testimonial.role} · {testimonial.serviceTaken}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Booking & Contact Section */}
        <BookingSection
          selectedServiceName={selectedServiceName}
          onServiceChange={setSelectedServiceName}
          appliedOffer={appliedOffer}
          onClearOffer={() => setAppliedOffer(null)}
        />
      </main>

      {/* Floating WhatsApp Chat Button */}
      <a
        href={floatingWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with SALON on WhatsApp"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-[#25d366] text-[#0c2414] flex items-center justify-center shadow-xl hover:scale-105 transition-transform duration-200"
      >
        <MessageCircle className="w-6 h-6" aria-hidden="true" />
      </a>

      {/* Quiet Footer */}
      <footer className="w-full bg-[#0e0e0e] border-t border-[#444748]">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 px-6 md:px-8 py-8 max-w-7xl mx-auto">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-[#e5e2e1] whitespace-nowrap shrink-0"
          >
            <Scissors className="w-4 h-4 text-[#c8c6c5]" aria-hidden="true" />
            <span className="font-display text-lg font-semibold tracking-tight">
              {SALON_INFO.brand}
            </span>
          </a>

          <nav className="flex flex-wrap justify-center gap-6" aria-label="Footer">
            <a
              className="text-[#c4c7c7] text-xs hover:text-[#e5e2e1] transition-colors"
              href="#services"
            >
              Services
            </a>
            <a
              className="text-[#c4c7c7] text-xs hover:text-[#e5e2e1] transition-colors"
              href="#gallery"
            >
              Gallery
            </a>
            <a
              className="text-[#c4c7c7] text-xs hover:text-[#e5e2e1] transition-colors"
              href="#booking"
            >
              Booking
            </a>
            <a
              className="text-[#c4c7c7] text-xs hover:text-[#e5e2e1] transition-colors"
              href="#contact"
            >
              Contact
            </a>
          </nav>

          <p className="text-[#c4c7c7] text-xs">
            © 2026 {SALON_INFO.brand}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
