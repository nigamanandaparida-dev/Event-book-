# EventBook — MERN Event Management Platform

EventBook is a medium-complexity full-stack event management application built with MongoDB, Express.js, React.js, and Node.js. It supports event discovery, organizer tools, attendee registration, a gallery, feedback, and a personal inbox.

## Main features

- JWT-based registration and login with attendee and organizer roles.
- Organizers can create, edit, delete, and manage their events.
- Attendees can discover events, view details, register, and cancel registrations.
- Event cards include a direct **Register** action for attendees.
- Organizer dashboard shows a circular ticket registration ratio for every event: registered attendees divided by event capacity.
- Gallery displays the cover images attached to events.
- Feedback form stores ratings and comments in MongoDB.
- Inbox lets signed-in users send and view their messages.
- Responsive interface with orange, purple, and black branding.
- Server-side validation, protected routes, and duplicate/full-event registration checks.

> **Ticket ratio note:** The circular chart currently represents registrations against event capacity. It is not a payment gateway or a record of paid ticket transactions. Payment processing can be added separately if required.

## Requirements

- Node.js 20 or newer
- MongoDB Community Server running locally, or MongoDB Atlas
- npm

## 1. Configure MongoDB and backend

Open a terminal in the `server` folder and create `.env` from `.env.example`.

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Set the values in `server/.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/eventbook
JWT_SECRET=replace_this_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
```

Install and start the backend:

```powershell
npm install
npm run dev
```

The API runs at `http://localhost:5000`.

## 2. Configure and start frontend

Open a second terminal in the `client` folder. Create `.env` from `.env.example`:

```powershell
Copy-Item .env.example .env
```

Install and start the frontend:

```powershell
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## First use

Register an account and choose **Organizer** to create/manage events, or **Attendee** to browse and register. This demo allows self-selected roles; production applications should grant organizer permissions through an administrator.

## API overview

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/events`
- `GET /api/events/:id`
- `POST /api/events` (organizer)
- `PUT /api/events/:id` (organizer/owner)
- `DELETE /api/events/:id` (organizer/owner)
- `POST /api/events/:id/register` (attendee)
- `DELETE /api/events/:id/register` (attendee)
- `GET /api/events/my-registrations` (attendee)
- `GET /api/events/:id/attendees` (organizer/owner)
- `GET /api/dashboard/stats` (organizer)
- `POST /api/feedback` (signed-in user)
- `GET /api/inbox` (signed-in user)
- `POST /api/inbox` (signed-in user)

MongoDB creates the `eventbook` database and collections automatically when the application first stores data.
