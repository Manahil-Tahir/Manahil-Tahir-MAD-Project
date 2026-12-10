// ---------- phone ----------
// "+92 300 1234567" / "0300-1234567" -> "03001234567"
export function normalizePhone(input) {
  let d = String(input || '').replace(/[^\d+]/g, '').replace(/^\+/, '');
  if (d.startsWith('92')) d = '0' + d.slice(2);
  return d;
}

export function isValidPkPhone(input) {
  return /^03\d{9}$/.test(normalizePhone(input));
}

// ---------- customer details ----------
export function cleanCustomer(values) {
  const v = values || {};
  return {
    name: String(v.name || '').trim().replace(/\s+/g, ' '),
    phone: normalizePhone(v.phone),
    address: String(v.address || '').trim(),
    city: String(v.city || '').trim(),
    deliveryNotes: String(v.deliveryNotes || '').trim(),
  };
}

// Returns an object with a message per invalid field (empty object = valid).
export function validateCustomer(values) {
  const v = values || {};
  const name = String(v.name || '').trim();
  const phoneRaw = String(v.phone || '').trim();
  const address = String(v.address || '').trim();
  const city = String(v.city || '').trim();
  const notes = String(v.deliveryNotes || '').trim();
  const errors = {};

  if (!name) errors.name = 'Please enter your full name.';
  else if (name.length < 3) errors.name = 'Name is too short (at least 3 characters).';
  else if (/\d/.test(name)) errors.name = 'Name should not contain numbers.';

  if (!phoneRaw) errors.phone = 'Please enter your phone number.';
  else if (!isValidPkPhone(phoneRaw))
    errors.phone = 'Enter a valid Pakistani mobile number, e.g. 0300 1234567 or +92 300 1234567.';

  if (!address) errors.address = 'Please enter your delivery address.';
  else if (address.length < 10) errors.address = 'Please enter a fuller address (house, street, area) - at least 10 characters.';
  else if (address.length > 200) errors.address = 'Address is too long (maximum 200 characters).';

  if (!city) errors.city = 'Please enter your city.';
  else if (city.length < 2) errors.city = 'City name is too short.';
  else if (/\d/.test(city)) errors.city = 'City name should not contain numbers.';

  if (notes.length > 200) errors.deliveryNotes = 'Delivery instructions must be 200 characters or less.';

  return errors;
}

export function validatePayment(methodId, methods) {
  if (!methodId || !methods.some((m) => m.id === methodId)) return 'Please choose a payment method.';
  return null;
}

export function hasErrors(errors) {
  return Object.keys(errors || {}).length > 0;
}
