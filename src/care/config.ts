export const center = {
  name: 'Paw & Pine',
  phone: '',
  email: '',
  whatsappNumber: '',
  // International digits only. Leave blank until verified.
  whatsappMessage: "Hi Paw & Pine! I'd like to know more about your pet care services.",
  address: 'BMS Institute of Technology and Management, Avalahalli, Doddaballapur Main Road, Bengaluru, Karnataka, India',
  temporaryLocation: true,
  hours: 'Opening hours to be confirmed',
  instagramHandle: '@piyushuhh',
  instagramUrl: 'https://www.instagram.com/piyushuhh/',
  googleReviewsUrl: '',
  // A verified Google Business Profile review URL only.
  heroVideo: 'https://assets.mixkit.co/videos/preview/mixkit-a-dog-in-the-park-1556-large.mp4',
  heroPoster: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1600&q=80',
  videoSource: 'https://mixkit.co/free-stock-video/a-dog-in-the-park-1556/',
  videoLicense: 'https://mixkit.co/license/#videoFree'
};
export function whatsappUrl(number = center.whatsappNumber) {
  const digits = number.replace(/[\s+()-]/g, '');
  return /^\d{7,15}$/.test(digits) ? `https://wa.me/${digits}?text=${encodeURIComponent(center.whatsappMessage)}` : '';
}
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(center.address)}`;
export const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(center.address)}&output=embed`;
export const services = [{
  id: 'boarding',
  title: 'Pet Boarding',
  image: 'photo-1552053831-71594a27632d',
  description: 'A considered home-away-from-home concept for time spent apart.',
  benefits: ['Individual rest routines', 'Feeding preferences discussed', 'Care handover planning'],
  detail: 'Proposed service. Overnight arrangements, accommodation, supervision, eligibility and rates must be confirmed before a stay can be offered.'
}, {
  id: 'daycare',
  title: 'Daycare',
  image: 'photo-1548199973-03cce0bbc87b',
  description: 'A balanced day with opportunities to explore, play and unwind.',
  benefits: ['Activity and rest balance', 'Compatibility discussion', 'Individual needs considered'],
  detail: 'Proposed service. Group sizes, staffing, species accepted, assessment requirements and daily schedules are not yet confirmed.'
}, {
  id: 'walking',
  title: 'Dog Walking',
  image: 'photo-1551717743-49959800b1f6',
  description: 'Fresh air and unhurried outings, planned around your companion.',
  benefits: ['Routine preferences', 'Activity needs discussed', 'Route planning'],
  detail: 'Proposed service. Walk duration, service area, weather procedures and handler availability need confirmation.'
}, {
  id: 'grooming',
  title: 'Pet Grooming',
  image: 'photo-1516734212186-a967f81ad0d7',
  description: 'A gentle approach to clean coats, comfortable paws and everyday hygiene.',
  benefits: ['Coat-care discussion', 'Comfort-first approach', 'Individual appointment plan'],
  detail: 'Proposed service. Equipment, groomer availability, treatments, eligibility and prices need confirmation. No grooming facilities are claimed as verified.'
}, {
  id: 'training',
  title: 'Pet Training',
  image: 'photo-1543466835-00a7907e9de1',
  description: 'Thoughtful learning plans to support life together.',
  benefits: ['Goals discussed together', 'Everyday routines', 'Progress conversations'],
  detail: 'Proposed service. Trainer qualifications, methods, session structure and suitability must be verified before sessions are advertised as available.'
}, {
  id: 'sitting',
  title: 'Pet Sitting',
  image: 'photo-1514888286974-6c03e2ca1dba',
  description: 'A familiar rhythm of care when you need a little support.',
  benefits: ['Routine handover', 'Care preferences noted', 'Visit needs discussed'],
  detail: 'Proposed service. In-home or center arrangements, service area, staffing and visit frequency are not yet confirmed.'
}, {
  id: 'playtime',
  title: 'Pet Exercise and Playtime',
  image: 'photo-1535294435445-d7249524ef2e',
  description: 'Purposeful activity, curious noses and room to recharge.',
  benefits: ['Age-appropriate planning', 'Enrichment preferences', 'Rest between activities'],
  detail: 'Proposed service. Activities, spaces, equipment and supervision must be confirmed for each pet.'
}, {
  id: 'custom-care',
  title: 'Customized Pet Care',
  image: 'photo-1573865526739-10659fec78a5',
  description: 'A conversation about what makes your companion feel at home.',
  benefits: ['Personal care discussion', 'Routine preferences', 'Clear scope agreed together'],
  detail: 'Proposed service. Specific needs must be assessed by the team. Medical services, specialist care and any particular accommodation are not promised.'
}];
export const facilities = [{
  title: 'A quiet place to rest',
  image: 'photo-1541599540903-216a46ca1dc0',
  description: 'Resting areas with individual comfort in mind. Accommodation and layout to be confirmed.'
}, {
  title: 'Room for discovery',
  image: 'photo-1548199973-03cce0bbc87b',
  description: 'Play-area concept for suitable activities. Space, boundaries and equipment to be confirmed.'
}, {
  title: 'Care in the details',
  image: 'photo-1552053831-71594a27632d',
  description: 'Cleanliness and safety procedures will be documented before opening. No current facility inspection is implied.'
}, {
  title: 'Everyday nourishment',
  image: 'photo-1589924691995-400dc9ecc119',
  description: 'Feeding-area concept. Food handling, storage and individual feeding arrangements to be confirmed.'
}, {
  title: 'Time together, thoughtfully',
  image: 'photo-1551717743-49959800b1f6',
  description: 'Supervised activity concept. Staffing, schedules and suitability checks to be confirmed.'
}, {
  title: 'A gentler refresh',
  image: 'photo-1516734212186-a967f81ad0d7',
  description: 'Proposed grooming area, subject to equipment and service confirmation.'
}];
export const activities = [['Daily walking', 'Outdoor time at a pace that suits your pet. Ask about routes, duration and individual needs.', 'photo-1551717743-49959800b1f6'], ['Daycare routines', 'A considered balance of introductions, activity and quiet time. The actual daily schedule is to be confirmed.', 'photo-1548199973-03cce0bbc87b'], ['Play & socialization', 'Discuss temperament and compatibility before shared activities. Group participation is never assumed.', 'photo-1535294435445-d7249524ef2e'], ['Exercise & enrichment', 'Explore suitable movement and enrichment for your pet’s species, age and individual preferences.', 'photo-1543466835-00a7907e9de1'], ['Grooming & hygiene', 'Share familiar handling preferences and ask which hygiene services can be accommodated.', 'photo-1516734212186-a967f81ad0d7'], ['Rest & relaxation', 'Bring information about familiar sleep routines and what helps your companion settle.', 'photo-1514888286974-6c03e2ca1dba'], ['Feeding & hydration', 'Discuss food, portions, routines and any specific instructions with the team before a visit.', 'photo-1589924691995-400dc9ecc119'], ['Everyday wellbeing', 'Keep care records current and discuss individual concerns with your veterinarian. This page is general information, not individualized medical advice.', 'photo-1573865526739-10659fec78a5']];
export const faqs = [['What services do you offer?', 'The service catalogue shows proposed boarding, daycare, walking, grooming, training, sitting, exercise and customized care. Availability, scope and pricing are awaiting confirmation.'], ['How do I book a service?', 'Use the Book Now page to prepare a request. This frontend preview does not send, store or confirm a booking. A real booking channel will be added after business setup.'], ['What should I bring when dropping off my pet?', 'The center’s requirements are not confirmed. Ask about care records, food, familiar items and any individual instructions before planning a drop-off.'], ['Do you accept both dogs and cats?', 'Accepted species, ages and eligibility requirements are to be confirmed. Select your pet type in the request so the future team can assess suitability.'], ['How do you ensure pet safety?', 'Safety procedures, staffing arrangements, suitability checks and emergency protocols must be confirmed and published by the center. No specific operational policy is promised in this preview.'], ['Can I contact the team during my pet’s stay?', 'Contact channels and update schedules are to be confirmed. WhatsApp will become available once a verified business number is configured.'], ['What are your operating hours?', 'Opening hours are to be confirmed. The contact page will be updated with verified information.'], ['How can I cancel or reschedule?', 'Cancellation and rescheduling terms are to be confirmed. No fees, notice periods or refund policies are implied in this development preview.']];
