import { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
export function ContactForm({
  submitLabel = 'Send us a note'
}: {
  submitLabel?: string;
}) {
  const [sent, setSent] = useState(false),
    [topic, setTopic] = useState('');
  return sent ? <div className="success-box"><Check /><span><b>Demo message prepared.</b><small>This is a demo form. Connect an inbox or backend to receive real messages.</small></span></div> : <form className="contact-form" onSubmit={e => {
    e.preventDefault();
    setSent(true);
  }}><div className="form-row"><label>Your name<input required placeholder="Your name" /></label><label>Email address<input required type="email" placeholder="you@example.com" /></label></div><div className="form-row"><label>What can we help with?<select value={topic} onChange={e => setTopic(e.target.value)} required><option value="" disabled>Choose a topic</option><option>Plan a visit</option><option>Meeting a pet</option><option>Shop order</option><option>Grooming</option><option>Day stay</option><option>Something else</option></select></label><label>Phone (optional)<input type="tel" placeholder="Your phone number" /></label></div>{topic === 'Plan a visit' && <div className="form-row"><label>Preferred date<input type="date" /></label><label>Preferred time<select defaultValue=""><option value="" disabled>Choose a time</option><option>Morning</option><option>Afternoon</option><option>Early evening</option></select></label></div>}<label>Your message<textarea required rows={4} placeholder="Tell us a little more…" /></label><button className="button button-dark">{submitLabel} <ArrowRight size={15} /></button></form>;
}
