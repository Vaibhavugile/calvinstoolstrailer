# Rental quote enquiries (Firebase Firestore)

The rental quote form writes one document to the `rentalEnquiries` Firestore collection when the site is served from the configured Firebase Hosting project. The customer receives a reference number after Firestore confirms the write.

## Team workflow

1. Open Firebase Console for the project configured in `.firebaserc` (`calvinstools-e2df5`).
2. Open Firestore Database → `rentalEnquiries`.
3. New quote requests have `status: "new"`; review customer contact details, selected trailer, rental period/dates, selected add-ons/upgrades, deposit estimate, delivery details and notes.
4. Contact the customer using the submitted mobile number or email and update the status internally if desired (the public website cannot read or modify these documents).

## Before production

- Ensure Firestore Database is enabled in the Firebase project.
- Deploy the Firestore rules with `firebase deploy --only firestore:rules`.
- Deploy the website with `firebase deploy --only hosting`.
- Test a quote request on the live HTTPS Firebase Hosting domain and verify the document appears in `rentalEnquiries`.
- The local Vite development server has no Firebase Hosting `/__/firebase/init.js` configuration. In local development, submissions are kept in that browser's localStorage only; they are not visible to the team. Do not treat local-only submissions as production leads.

The current rules intentionally allow public lead creation but deny public reads, updates and deletes. Add authenticated staff access through a secure admin application before building a public enquiries dashboard.
