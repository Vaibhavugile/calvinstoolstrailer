const STORAGE_KEY = 'calvins-tools-rental-enquiries';

/**
 * Writes to Firestore when Firebase Hosting's configured compat SDK is present.
 * During local development, preserves submissions in this browser so they are
 * not silently lost. Configure Firebase Hosting/Firestore before accepting live leads.
 */
export async function saveRentalEnquiry(enquiry) {
  const payload = {
    ...enquiry,
    status: 'new',
    source: 'website-rental-quote',
    createdAt: new Date().toISOString()
  };

  const firestore = globalThis.firebase?.firestore;
  if (typeof firestore === 'function') {
    const result = await firestore().collection('rentalEnquiries').add({
      ...payload,
      createdAt: firestore.FieldValue?.serverTimestamp?.() || payload.createdAt
    });
    return { storage: 'firestore', id: result.id };
  }

  const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  const id = `LOCAL-${Date.now()}`;
  localStorage.setItem(STORAGE_KEY, JSON.stringify([{ ...payload, id }, ...existing]));
  return { storage: 'local-browser', id };
}
