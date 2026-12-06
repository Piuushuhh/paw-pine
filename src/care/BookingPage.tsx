import { useState, useRef, type ReactNode, type ChangeEvent } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowUpRight, Check, Leaf } from 'lucide-react';
import { services, center } from './config';
import { CarePageHero, WhatsAppButton } from './Shared';
import { localDate, validateBooking, type BookingValues } from './booking';
export function BookingPage() {
  const [query] = useSearchParams();
  const [values, setValues] = useState<BookingValues>({
    parentName: '',
    phone: '',
    email: '',
    petName: '',
    petType: '',
    breed: '',
    service: services.some(s => s.id === query.get('service')) ? query.get('service')! : '',
    date: '',
    time: '',
    notes: ''
  });
  const [errors, setErrors] = useState<Partial<Record<keyof BookingValues, string>>>({}),
    [prepared, setPrepared] = useState(false);
  const summary = useRef<HTMLDivElement>(null);
  const set = (key: keyof BookingValues, value: string) => {
    setValues(v => ({
      ...v,
      [key]: value
    }));
    setErrors(e => ({
      ...e,
      [key]: undefined
    }));
  };
  const field = (key: keyof BookingValues, label: string, children: ReactNode) => <label className="booking-field"><span>{label}</span>{children}{errors[key] && <small id={key + '-error'} className="field-error">{errors[key]}</small>}</label>;
  const props = (key: keyof BookingValues) => ({
    name: key,
    id: 'booking-' + key,
    value: values[key],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => set(key, e.target.value),
    'aria-invalid': Boolean(errors[key]),
    'aria-describedby': errors[key] ? key + '-error' : undefined
  });
  return <><CarePageHero eyebrow="A LITTLE PLANNING, A LOT OF CARE" title={<>Their next happy day<br /><em>starts with you.</em></>} text="Share a little about your companion and the care you have in mind. This is a booking request preview, not a confirmed reservation." /><section className="booking-layout section-pad"><aside className="booking-aside"><Leaf size={30} /><h2>Good care begins<br /><em>with a conversation.</em></h2><p>Tell us about their routine, their personality and the little things that make them feel at home.</p><ol><li><span>01</span>Choose the care you have in mind.</li><li><span>02</span>Share your preferred date and time.</li><li><span>03</span>Preview your request details.</li></ol><div className="content-disclaimer"><b>Before you begin</b><p>All listed services are proposed and subject to confirmation. No request is sent, stored or reserved by this frontend preview.</p></div><WhatsAppButton /></aside><div className="booking-form-card">{prepared ? <div className="booking-success" role="status" tabIndex={-1} ref={el => el?.focus()}><span className="success-icon"><Check size={30} /></span><span className="eyebrow">YOUR REQUEST PREVIEW</span><h2>A thoughtful start.</h2><p>Your request preview is ready. <b>Nothing has been sent or booked.</b> No payment was taken and availability has not been confirmed.</p><dl><div><dt>Companion</dt><dd>{values.petName} · {values.petType}</dd></div><div><dt>Proposed service</dt><dd>{services.find(s => s.id === values.service)?.title}</dd></div><div><dt>Preference</dt><dd>{values.date} at {values.time} (center local time)</dd></div></dl><button className="button button-dark" onClick={() => setPrepared(false)}>Edit request</button><Link to="/services" className="text-link">Explore services <ArrowUpRight size={16} /></Link></div> : <form className="booking-form" noValidate onSubmit={e => {
          e.preventDefault();
          const next = validateBooking(values, services.map(s => s.id));
          setErrors(next);
          if (Object.keys(next).length) {
            setTimeout(() => summary.current?.focus(), 0);
            return;
          }
          setPrepared(true);
        }}><span className="eyebrow">TELL US A LITTLE ABOUT YOU</span><h2>Prepare a booking request</h2><p className="form-intro">Required fields are marked *. Your details stay on this page and are cleared when you leave.</p>{Object.values(errors).some(Boolean) && <div className="form-error" role="alert" tabIndex={-1} ref={summary}>Please review the highlighted fields before continuing.</div>}<fieldset><legend>Your details</legend><div className="booking-fields">{field('parentName', "Pet parent's name *", <input {...props('parentName')} autoComplete="name" required minLength={2} maxLength={100} placeholder="Full name" />)}{field('phone', 'Phone number *', <input {...props('phone')} type="tel" autoComplete="tel" required placeholder="Include country code" />)}{field('email', 'Email address *', <input {...props('email')} type="email" autoComplete="email" required placeholder="you@example.com" />)}</div></fieldset><fieldset><legend>Your companion</legend><div className="booking-fields">{field('petName', "Pet's name *", <input {...props('petName')} required maxLength={80} placeholder="Their lovely name" />)}{field('petType', 'Pet type *', <select {...props('petType')} required><option value="">Choose a pet type</option>{['Dog', 'Cat', 'Rabbit', 'Bird', 'Other'].map(t => <option key={t}>{t}</option>)}</select>)}{field('breed', 'Breed *', <input {...props('breed')} required maxLength={100} placeholder="Breed, mixed breed, or unknown" />)}</div></fieldset><fieldset><legend>The care you have in mind</legend><div className="booking-fields">{field('service', 'Proposed service *', <select {...props('service')} required><option value="">Choose a service</option>{services.map(s => <option value={s.id} key={s.id}>{s.title} · to be confirmed</option>)}</select>)}{field('date', 'Preferred date *', <input {...props('date')} type="date" required min={localDate()} />)}{field('time', 'Preferred time *', <input {...props('time')} type="time" required />)}</div><small>Center local time (Bengaluru). {center.hours}. Preferences are not appointment slots.</small></fieldset>{field('notes', 'Additional notes (optional)', <textarea {...props('notes')} maxLength={2000} rows={4} placeholder="Routines, preferences, or anything you would like us to know. Please avoid sensitive medical information." />)}<p className="booking-note">This is a frontend preview. No booking is stored, sent or confirmed. Real booking arrangements and policies will be added later.</p><button className="button button-dark">Preview booking request <ArrowUpRight size={17} /></button></form>}</div></section></>;
}
