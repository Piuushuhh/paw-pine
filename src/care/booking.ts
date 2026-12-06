export function localDate(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}
export type BookingValues = {
  parentName: string;
  phone: string;
  email: string;
  petName: string;
  petType: string;
  breed: string;
  service: string;
  date: string;
  time: string;
  notes: string;
};
export function validateBooking(values: BookingValues, serviceIds: string[], today = localDate()): Partial<Record<keyof BookingValues, string>> {
  const errors: Partial<Record<keyof BookingValues, string>> = {};
  if (values.parentName.trim().length < 2) errors.parentName = 'Enter the pet parent’s full name.';
  if (!/^\+?[\d\s()-]+$/.test(values.phone) || !/^\d{7,15}$/.test(values.phone.replace(/\D/g, ''))) errors.phone = 'Enter a phone number with 7–15 digits.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Enter a valid email address.';
  if (!values.petName.trim()) errors.petName = 'Enter your pet’s name.';
  if (!['Dog', 'Cat', 'Rabbit', 'Bird', 'Other'].includes(values.petType)) errors.petType = 'Choose a pet type.';
  if (!values.breed.trim()) errors.breed = 'Enter the breed, mixed breed, or unknown.';
  if (!serviceIds.includes(values.service)) errors.service = 'Choose a proposed service.';
  const parsed = new Date(values.date + 'T12:00:00');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(values.date) || Number.isNaN(parsed.getTime()) || localDate(parsed) !== values.date || values.date < today) errors.date = 'Choose today or a future date.';
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(values.time)) errors.time = 'Choose a preferred time. Opening hours are not yet confirmed.';
  if (values.notes.length > 2000) errors.notes = 'Keep notes under 2,000 characters.';
  return errors;
}
