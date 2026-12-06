import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
const metadata: Record<string, [string, string]> = {
  '/': ['Thoughtful pet care in Bengaluru', 'Discover Paw & Pine pet-care concepts, facilities and everyday activities. Prepare a booking request or start a care conversation.'],
  '/services': ['Pet-care services', 'Explore proposed boarding, daycare, walking, grooming, training, sitting and customized care. All availability is to be confirmed.'],
  '/facilities': ['Thoughtful spaces for pets', 'Explore illustrative facility concepts including quiet rest, activity and feeding spaces. Actual center arrangements are to be confirmed.'],
  '/pet-care': ['Everyday pet care & activities', 'Learn about thoughtful care routines, walking, play, grooming, rest and nourishment.'],
  '/about': ['Our approach to thoughtful care', 'Meet the Paw & Pine vision: individual care, honest conversations and clarity for pet parents.'],
  '/contact': ['Contact & temporary location', 'Prepare a demo contact message and find the configurable temporary Bengaluru development location.'],
  '/book-now': ['Prepare a booking request', 'Preview a pet-care request with your preferred service, date and time. No booking is sent or confirmed.'],
  '/pets': ['Explore companions', 'Discover illustrative pet profiles and search by breed, type, age and placement.'],
  '/shop': ['Thoughtful pet essentials', 'Browse demo pet essentials and keep your finds in a persistent shopping bag.'],
  '/login': ['Login preview', 'Explore the frontend login experience. No authentication backend is connected.'],
  '/signup': ['Join the community — preview', 'Preview registration with form validation. No real account is created.'],
  '/account': ['Your account — demo', 'A frontend preview of your profile, enquiries and preferences.'],
  '/transactions': ['Transaction history — demo', 'Browse clearly identified sample transaction records. No payments have been processed.'],
  '/privacy': ['Privacy notice', 'Understand the local preview state, external media and frontend-only services.'],
  '/terms': ['Preview terms', 'Read the boundaries of this frontend pet-care demonstration.']
};
export function PageMetadata() {
  const location = useLocation();
  useEffect(() => {
    const [title, description] = metadata[location.pathname] || [location.pathname.startsWith('/pets/') ? 'Meet a companion' : location.pathname.startsWith('/shop/') ? 'A thoughtful find' : 'Page not found', 'Explore Paw & Pine. Sample pet profiles and products are illustrative; confirm availability before making any decision.'];
    document.title = title + ' | Paw & Pine';
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    meta.content = description;
    const timer = setTimeout(() => {
      if (location.hash) {
        const element = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        element?.scrollIntoView({
          behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
          block: 'start'
        });
      } else {
        window.scrollTo({
          top: 0,
          behavior: 'instant'
        });
      }
    }, 60);
    return () => clearTimeout(timer);
  }, [location.pathname, location.hash]);
  return null;
}
