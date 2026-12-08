const STORAGE_KEY = "calvins-tools-sales-enquiries";

/**
 * Save a complete sales quote enquiry to Firestore.
 * Uses the same Firebase compat connection and local fallback pattern
 * as the rental enquiry service.
 */
export async function saveSalesEnquiry(enquiry) {
  const payload = {
    ...enquiry,
    status: "new",
    source: "website-sales-quote",
    createdAt: new Date().toISOString(),
  };

  const firestore = globalThis.firebase?.firestore;

  if (typeof firestore === "function") {
    const result = await firestore().collection("salesEnquiries").add({
      ...payload,
      createdAt: firestore.FieldValue?.serverTimestamp?.() || payload.createdAt,
    });

    return { storage: "firestore", id: result.id };
  }

  const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  const id = `LOCAL-${Date.now()}`;
  localStorage.setItem(STORAGE_KEY, JSON.stringify([{ ...payload, id }, ...existing]));

  return { storage: "local-browser", id };
}
