# BETU Tech & Innovation Club Portal

A university club portal web application built with **React**, **Vite**, and **Firebase Firestore** for exploring club activities, registering for events, applying to join committees, and sending contact messages.

## Features
- **Event Registration (`Register.jsx`):** Saves registrations to the `eventRegistrations` Firestore collection with input trimming, validation, and duplicate check by `studentId` and `eventName`.
- **Club Applications (`JoinClub.jsx`):** Stores committee applications in the `clubApplications` collection.
- **Contact Form (`Contact.jsx`):** Stores inquiries and messages in the `contactMessages` collection.
- **Club Pages:** Includes Home, Events, Event Details, Committees, Members, News, About, Register, Join Club, and Contact views.

## Tech Stack
- React & React Router
- Vite
- Firebase Firestore

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```