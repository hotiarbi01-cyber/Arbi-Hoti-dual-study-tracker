# Dual Study Tracker (Coordinator Module)

## File placement
- `src/pages/CoordinatorDashboard.jsx` → coordinator dashboard screen with table, filters, approved summary and progress.
- `src/components/CoordinatorFilters.jsx` → reusable filters UI.
- `src/utils/reportExport.js` → PDF + Excel export helpers.
- `src/routes/RoleProtectedRoute.jsx` → role-based route guard.
- `src/context/AuthContext.jsx` → reads Firebase Auth user and role from Firestore.
- `src/services/firebase.js` → Firebase initialization.
- `src/pages/StudentView.jsx` and `src/pages/InstructorView.jsx` → role-scoped screens.
- `firestore.rules` → backend security rules.
- `FIRESTORE_STRUCTURE.md` → suggested Firestore schema.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create `.env` file in project root:
   ```env
   VITE_FIREBASE_API_KEY=...
   VITE_FIREBASE_AUTH_DOMAIN=...
   VITE_FIREBASE_PROJECT_ID=...
   VITE_FIREBASE_STORAGE_BUCKET=...
   VITE_FIREBASE_MESSAGING_SENDER_ID=...
   VITE_FIREBASE_APP_ID=...
   ```
3. Start app:
   ```bash
   npm run dev
   ```

## Presentation notes
- Coordinator sees all students' hour entries and can filter by student/class/date/status.
- Export actions generate report-ready PDF and Excel.
- Dashboard calculates approved total hours and % progress against required hours.
- Roles are enforced in frontend routes and Firestore backend rules.
