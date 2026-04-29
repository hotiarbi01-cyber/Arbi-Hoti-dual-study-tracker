# Firestore Structure (Simple)

## 1) `users` collection
- `users/{uid}`
  - `fullName`: string
  - `email`: string
  - `role`: `student | instructor | coordinator`
  - `className`: string (for students)

## 2) `students` collection
- `students/{studentId}`
  - `userId`: uid reference to `users`
  - `companyId`: reference to `companies`
  - `requiredHours`: number
  - `requiredCredits`: number
  - `assignedInstructorId`: uid reference

## 3) `hours` collection
- `hours/{entryId}`
  - `studentId`: uid
  - `studentName`: string
  - `className`: string
  - `companyId`: string
  - `companyName`: string
  - `instructorId`: uid
  - `date`: `YYYY-MM-DD`
  - `hours`: number
  - `status`: `Pending | Approved | Rejected`
  - `approvedHours`: number
  - `rejectedHours`: number
  - `instructorComment`: string
  - `requiredHours`: number
  - `createdAt`: timestamp

## 4) `companies` collection
- `companies/{companyId}`
  - `name`: string
  - `mentorName`: string
  - `address`: string

## 5) `reports` collection
- `reports/{reportId}`
  - `generatedBy`: uid
  - `generatedAt`: timestamp
  - `type`: `pdf | excel`
  - `filters`: map
  - `rowCount`: number
