import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { PawPrint, ArrowUpRight, ArrowRight, ChevronDown, Menu, X, ShoppingBag, Instagram, MessageCircle, Leaf } from 'lucide-react';
import { center, services, facilities, activities, faqs, whatsappUrl } from './config';
import { Photo } from '../components/Photo';
import { img } from '../catalog';
export function SectionHeading({
  eyebrow,
  title,
  text,
  children
}: {
  eyebrow: string;
  title: ReactNode;
  text?: string;
  children?: ReactNode;
}) {
  return <div className="section-head care-section-head"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>{children}</div>;
}
export function CarePageHero({
  eyebrow,
  title,
  text
}: {
  eyebrow: string;
  title: ReactNode;
  text: string;
}) {
  return <section className="page-hero care-page-hero"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{text}</p></section>;
}
export function Brand() {
  return <><span className="brand-mark"><PawPrint size={21} /></span><span>paw<span className="amp">&</span>pine<small>PET CARE, THOUGHTFULLY</small></span></>;
}
export function WhatsAppButton({
  floating = false
}: {
  floating?: boolean;
}) {
  const url = whatsappUrl();
  const className = floating ? 'whatsapp-floating' : 'button whatsapp-button';
  return url ? <a className={className} href={url} target="_blank" rel="noreferrer"><MessageCircle size={19} /><span>WhatsApp Now</span><ArrowUpRight size={15} /></a> : <button className={className} disabled title="Add a verified WhatsApp number in src/care/config.ts" aria-label="WhatsApp unavailable: business number not configured"><MessageCircle size={19} /><span>WhatsApp<small>Number to be added</small></span></button>;
}
export function Navbar({
  count,
  onBag
}: {
  count: number;
  onBag: () => void;
}) {
  const [mobile, setMobile] = useState(false),
    [dropdown, setDropdown] = useState(false);
  const location = useLocation();
  const ref = useRef<HTMLElement>(null),
    toggle = useRef<HTMLButtonElement>(null),
    serviceToggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    setMobile(false);
    setDropdown(false);
  }, [location.pathname, location.hash]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (dropdown) {
          setDropdown(false);
          serviceToggle.current?.focus();
        } else if (mobile) {
          setMobile(false);
          toggle.current?.focus();
        }
      }
    };
    const outside = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) {
        setMobile(false);
        setDropdown(false);
      }
    };
    document.addEventListener('keydown', key);
    document.addEventListener('pointerdown', outside);
    return () => {
      document.removeEventListener('keydown', key);
      document.removeEventListener('pointerdown', outside);
    };
  }, [mobile, dropdown]);
  return <><div className="announcement">Thoughtful care. Happy companions. A little closer to home. <Leaf size={12} /></div><header ref={ref} className="header care-navbar"><Link to="/" className="brand" aria-label="Paw and Pine home"><Brand /></Link><nav id="main-navigation" aria-label="Main navigation" className={'nav ' + (mobile ? 'nav-open' : '')}><NavLink end to="/">Home</NavLink><div className="nav-services"><div className="services-nav-row"><NavLink to="/services">Services</NavLink><button ref={serviceToggle} className="dropdown-toggle" aria-label="Show service menu" aria-expanded={dropdown} aria-controls="service-dropdown" onClick={() => setDropdown(v => !v)}><ChevronDown size={14} /></button></div>{dropdown && <div id="service-dropdown" className="service-dropdown"><small>SERVICE CONCEPTS · TO BE CONFIRMED</small>{services.map(s => <Link key={s.id} to={'/services#' + s.id}>{s.title}<ArrowUpRight size={13} /></Link>)}</div>}</div><NavLink to="/facilities">Facilities</NavLink><NavLink to="/pet-care">Pet Care</NavLink><NavLink to="/about">About Us</NavLink><NavLink to="/contact">Contact</NavLink><Link to="/pets" className="mobile-extra">Explore pets</Link><Link to="/shop" className="mobile-extra">Shop essentials</Link><Link to="/login" className="mobile-extra">Login / Sign Up · Demo</Link></nav><div className="head-actions"><button className="icon-btn bag-btn" aria-label={`Shopping bag, ${count} items`} onClick={onBag}><ShoppingBag size={20} />{count > 0 && <i>{count}</i>}</button><Link className="button button-dark nav-book" to="/book-now">Book Now <ArrowUpRight size={15} /></Link><button ref={toggle} className="icon-btn mobile-toggle" onClick={() => setMobile(v => !v)} aria-label="Toggle menu" aria-expanded={mobile} aria-controls="main-navigation">{mobile ? <X /> : <Menu />}</button></div></header></>;
}
export function CTASection() {
  return <section className="care-cta"><div><span className="eyebrow">LET'S PLAN THEIR NEXT HAPPY DAY</span><h2>A little care.<br /><em>A world of difference.</em></h2><p>Tell us about your companion and the care you have in mind.</p></div><div><Link to="/book-now" className="button button-light">Prepare a booking request <ArrowUpRight size={18} /></Link><span>Frontend preview. Availability is not confirmed.</span><WhatsAppButton /></div></section>;
}
export function ServiceCard({
  service: s
}: {
  service: typeof services[number];
}) {
  return <article id={s.id} className="care-service-card"><div className="care-card-photo"><Photo loading="lazy" src={img(s.image, 800)} alt={s.title + ' — illustrative pet photography'} /><span className="care-badge">Proposed service</span></div><div className="care-card-copy"><h2>{s.title}</h2><p>{s.description}</p><ul>{s.benefits.map(b => <li key={b}><Leaf size={13} />{b}</li>)}</ul><details><summary>Learn more <ChevronDown size={15} /></summary><p>{s.detail}</p></details><Link to={'/book-now?service=' + s.id} className="button button-dark">Book Now <ArrowUpRight size={16} /></Link><small>Enquiry preview · availability to be confirmed</small></div></article>;
}
export function FacilityGrid({
  preview = false
}: {
  preview?: boolean;
}) {
  return <div className={'facility-grid ' + (preview ? 'facility-preview' : '')}>{facilities.slice(0, preview ? 3 : 6).map((f, i) => <article key={f.title} className="facility-card"><div className="facility-photo"><Photo loading="lazy" src={img(f.image, 900)} alt={f.title + ' — illustrative image, not the actual center'} /><span>{String(i + 1).padStart(2, '0')}</span></div><h3>{f.title}</h3><p>{f.description}</p><small>ILLUSTRATIVE CONCEPT · NOT A VERIFIED FACILITY</small></article>)}</div>;
}
export function ActivityGrid({
  preview = false
}: {
  preview?: boolean;
}) {
  return <div className="activity-grid">{activities.slice(0, preview ? 3 : 8).map(([title, description, image], i) => <article className="activity-card" key={title}><div className="activity-photo"><Photo loading="lazy" src={img(image, 650)} alt={title + ' — illustrative pet photography'} /></div><div><span className="eyebrow">{String(i + 1).padStart(2, '0')} / A THOUGHTFUL ROUTINE</span><h3>{title}</h3><p>{description}</p></div></article>)}</div>;
}
export function Reviews() {
  return <section className="section-pad reviews-section"><SectionHeading eyebrow="ROOM FOR YOUR STORIES" title="What Pet Parents Say" text="Real experiences from our happy pet families." /><p className="content-disclaimer">Development preview: verified Google reviews have not been connected. The cards below are empty layout placeholders, not customer testimonials.</p><div className="review-grid">{[1, 2, 3].map(n => <article className="review-card" key={n}><span className="review-provider">Google reviews <span>NOT CONNECTED</span></span><div className="review-rating" aria-label="Rating awaiting verified review">— — — — —</div><p>A verified pet parent's review will appear here once an approved review source is connected.</p><div className="review-person"><span>{String(n).padStart(2, '0')}</span><div><b>Customer name placeholder</b><small>Pet name · awaiting verified content</small></div></div><span className="care-badge">Development placeholder</span></article>)}</div>{center.googleReviewsUrl && <a className="text-link" href={center.googleReviewsUrl} target="_blank" rel="noreferrer">View All Google Reviews <ArrowUpRight size={16} /></a>}</section>;
}
export function FAQAccordion() {
  return <section className="section-pad faq-section"><div><span className="eyebrow">A LITTLE CLARITY GOES A LONG WAY</span><h2>Good questions.<br /><em>Thoughtful answers.</em></h2><p>Planning a visit? Start here. Operational details will be updated once confirmed.</p><Link to="/contact" className="text-link">Ask us something else <ArrowUpRight size={16} /></Link></div><div className="faq-list">{faqs.map(([q, a]) => <details key={q}><summary>{q}<span className="faq-plus">+</span></summary><p>{a}</p></details>)}</div></section>;
}
export function InstagramSection() {
  return <section className="section-pad care-instagram"><SectionHeading eyebrow="LITTLE MOMENTS, LOTS OF LOVE" title={<>Life, a little <em>closer.</em></>} text="An editable inspiration gallery, ready for your real center stories."><a className="text-link" href={center.instagramUrl} target="_blank" rel="noreferrer"><Instagram size={17} />{center.instagramHandle} <ArrowUpRight size={16} /></a></SectionHeading><div className="instagram-grid">{['photo-1552053831-71594a27632d', 'photo-1514888286974-6c03e2ca1dba', 'photo-1548199973-03cce0bbc87b', 'photo-1516734212186-a967f81ad0d7'].map((photo, i) => <a href={center.instagramUrl} target="_blank" rel="noreferrer" key={photo} aria-label={'Visit ' + center.instagramHandle + ' on Instagram; inspiration image ' + (i + 1)}><Photo loading="lazy" src={img(photo, 600)} alt="Illustrative pet inspiration; not an Instagram post" /><Instagram size={19} /></a>)}</div><p className="section-footnote">Placeholder photography, not a live feed or posts from this account.</p><a href={center.instagramUrl} target="_blank" rel="noreferrer" className="button button-outline">Follow Us <ArrowUpRight size={16} /></a></section>;
}
export function Footer() {
  return <footer className="footer care-footer"><div className="footer-main"><div className="footer-brand"><Link to="/" className="brand"><Brand /></Link><p>Thoughtful care for the companions<br />who make life feel like home.</p><a className="social-link" href={center.instagramUrl} target="_blank" rel="noreferrer"><Instagram size={17} />{center.instagramHandle}</a></div><div className="footer-col"><b>FIND YOUR WAY</b>{[['/', 'Home'], ['/facilities', 'Facilities'], ['/pet-care', 'Pet Care'], ['/about', 'About Us'], ['/contact', 'Contact'], ['/pets', 'Explore Pets'], ['/shop', 'Shop'], ['/login', 'Login / Sign Up · Demo']].map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}</div><div className="footer-col"><b>CARE, YOUR WAY</b>{services.slice(0, 5).map(s => <Link key={s.id} to={'/services#' + s.id}>{s.title}</Link>)}<Link to="/services">All service concepts ↗</Link><Link to="/book-now">Book Now ↗</Link><small>Service availability to be confirmed</small></div><div className="footer-col"><b>COME SAY HELLO</b><span>{center.address}</span><small>Temporary development location</small><span>{center.hours}</span>{center.phone ? <a href={'tel:' + center.phone}>{center.phone}</a> : <span>Business phone to be added</span>}{center.email ? <a href={'mailto:' + center.email}>{center.email}</a> : <span>Business email to be added</span>}<WhatsAppButton /></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Paw & Pine. A little more care in every detail.</span><div><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link><Link to="/account">Demo account</Link></div></div></footer>;
}
