# GearVault

**Your gear. Your collection. Your story.**

GearVault is a full-stack web application for musicians and gear enthusiasts to catalog guitars, amplifiers, and effects pedals, explore other collections, and check marketplace price references.

Built with React, TypeScript, Express, and MongoDB, GearVault brings instrument collections and market information together in one place.

## Live Application

- **Frontend:** https://gearvault-olive.vercel.app
- **Backend API:** https://gearvault-api.vercel.app
- **API health check:** https://gearvault-api.vercel.app/health

## Features

### Explore

- Browse guitars, amplifiers, and effects pedals in a public catalog.
- Search by brand, model, and other instrument details.
- Filter instruments by category.
- Open instrument details without signing in.
- Discover instruments from different collectors.

### My Collection

- Create, view, edit, and delete instruments in a personal collection.
- Record brand, model, category, year, finish, serial number, image URL, and availability.
- Mark instruments as **Not for sale**, **For sale**, or **Open to trade**.
- View collection statistics by instrument category.
- Receive confirmation messages after creating, updating, or deleting an instrument.
- Access the same collection across sessions and devices.

### Authentication and Authorization

- Create an account and sign in with an email and password.
- Protect personal collection routes with JWT authentication.
- Restore sessions using a token saved in localStorage.
- Validate sessions against the API and clear invalid credentials.
- Restrict private instrument operations to their owner.

### Instrument Details and Market Information

- View instrument specifications, images, and availability.
- Retrieve active Reverb listings using the instrument's brand, model, and category.
- Display comparable asking prices and market references when sufficient data is available.
- Open marketplace listings through their external links.
- Handle loading, empty results, and API errors without interrupting the rest of the application.

### User Experience

- Responsive layouts for desktop, tablet, and mobile.
- React Router navigation and protected pages.
- Form validation, loading states, error messages, and success notifications.
- Reusable TypeScript components with a customized Material UI interface.

## Tech Stack

### Frontend

- React 19
- TypeScript
- Vite
- Material UI
- Emotion
- React Router
- Fetch API

### Backend

- Node.js
- Express 5
- TypeScript
- Mongoose
- bcrypt
- JSON Web Tokens
- express-rate-limit
- CORS

### Services

- MongoDB Atlas
- Reverb API
- Vercel

## Architecture

GearVault uses a client-server architecture within a single repository.

### Frontend

The `client/` directory contains the React application, routing, authentication context, forms, instrument pages, and API clients.

React Router handles navigation, while `CurrentUserContext` manages authentication state.

### Backend

The `server/` directory contains the Express REST API, organized into routes, controllers, Mongoose models, authentication middleware, configuration, and error handling.

The backend handles authentication, authorization, request validation, and instrument management.

### Database

MongoDB stores user accounts and instruments. Each instrument is associated with an owner, and the backend enforces ownership checks for private operations.

Instrument records are stored in MongoDB. Browser localStorage is used to persist the authentication token.

### API Integration

The frontend connects to the GearVault API using the `VITE_API_URL` environment variable.

Authenticated requests include a JWT in the `Authorization` header. The token is read from localStorage when an API request is made.

The Reverb integration retrieves marketplace listings separately.

## API Endpoints

### System

- `GET /health` — Check API status.

### Authentication

- `POST /signup` — Register a new user.
- `POST /signin` — Authenticate a user and return a JWT.
- `GET /users/me` — Retrieve the authenticated user's profile.

### Public Catalog

- `GET /api/explore` — Retrieve public instruments.
- `GET /api/explore/:id` — Retrieve a public instrument by ID.

### Instrument Collection

- `GET /api/instruments` — Retrieve the authenticated user's instruments.
- `POST /api/instruments` — Add an instrument.
- `GET /api/instruments/:id` — Retrieve an owned instrument.
- `PATCH /api/instruments/:id` — Update an instrument.
- `DELETE /api/instruments/:id` — Delete an instrument.

The API validates request data, hashes passwords with bcrypt, applies rate limiting to authentication routes, and checks instrument ownership before protected operations.

## Getting Started

### Requirements

- Node.js 24 and npm
- A MongoDB Atlas cluster
- A MongoDB database user
- A MongoDB connection string

### 1. Clone the Repository

```bash
git clone https://github.com/sergioflorean/project-gearvault.git && cd project-gearvault
```

### 2. Install Dependencies

From the project root:

```bash
npm run install:all
```

The frontend and backend maintain separate `package-lock.json` files.

### 3. Configure Environment Variables

Create local environment files from the provided examples:

```bash
cp client/.env.example client/.env && cp server/.env.example server/.env
```

Configure the frontend environment in `client/.env`:

```env
VITE_API_URL=http://localhost:3001
VITE_REVERB_API_URL=https://api.reverb.com/api
```

Configure the backend environment in `server/.env`:

```env
PORT=3001
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secure_jwt_secret
CLIENT_URL=http://localhost:5173
```

Replace the placeholder values with your own MongoDB connection string and a strong, randomly generated JWT secret.

The backend validates `MONGO_URI`, `JWT_SECRET`, and `CLIENT_URL` at startup. If any of these variables is missing or empty, the server stops and displays the name of the missing variable without exposing its value.

Configure MongoDB Atlas Network Access to permit the environment running the server to connect to your cluster.

**Never commit real credentials, tokens, or local environment files to GitHub.**

The `.env.example` files are provided as configuration templates.

### 4. Run Locally

Start the backend from the project root:

```bash
npm run dev:server
```

Open a second terminal in the project root and start the frontend:

```bash
npm run dev:client
```

The application will be available at:

- Frontend: http://localhost:5173
- Backend API: http://localhost:3001
- API health check: http://localhost:3001/health

To verify that the API is running:

```bash
curl http://localhost:3001/health
```

## Available Commands

The following commands are available from the project root:

- `npm run install:all` — Install frontend and backend dependencies.
- `npm run dev:client` — Start the Vite development server.
- `npm run dev:server` — Start Express in development mode.
- `npm run lint` — Run ESLint for frontend and backend.
- `npm run build` — Build frontend and backend.
- `npm run start:server` — Start the compiled Express backend.

Run `npm run build` before `npm run start:server` if the compiled backend is not already available.

## Project Structure

### client/

Contains the React frontend.

- `public/` — Static assets.
- `src/components/` — Reusable interface components.
- `src/context/` — Authentication context and provider.
- `src/pages/` — Application pages and routes.
- `src/types/` — TypeScript interfaces and types.
- `src/utils/` — API clients, utilities, and market calculations.
- `.env.example` — Frontend environment configuration template.
- `package.json` — Frontend dependencies and scripts.
- `vercel.json` — Frontend deployment configuration.

### server/

Contains the Express backend.

- `src/config/` — Shared constants and environment configuration.
- `src/controllers/` — Authentication and instrument controllers.
- `src/middleware/` — Authentication and error-handling middleware.
- `src/models/` — MongoDB models.
- `src/routes/` — API route definitions.
- `src/app.ts` — Express application and database connection.
- `.env.example` — Backend environment configuration template.
- `package.json` — Backend dependencies and scripts.

### docs/

Contains additional project documentation, including Reverb API integration notes.

### Root Files

- `package.json` — Shared installation, development, lint, and build scripts.
- `README.md` — Main project documentation.

## Instrument Images

Users can add or update an instrument's image URL. Instruments without an image display a placeholder.

Image handling includes:

- Optional image URLs for instruments.
- Image replacement and removal.
- A placeholder when no photograph is available.
- Backend validation for image URLs and entries in `photoUrls`.

Uploading images directly from a device and managing cloud image storage are not included in the current release.

## Reverb API Integration

GearVault integrates with Reverb to retrieve third-party marketplace listings.

The integration uses an instrument's brand, model, and category to search for comparable gear.

Features include:

- Live marketplace listings.
- Listing prices and external links.
- Loading indicators.
- Error handling.
- Empty-result messages.
- Expandable listing results.
- Market price references based on comparable listings.

Marketplace prices are informational references and do not represent guaranteed instrument values.

## Market Price References

GearVault calculates a median asking price using comparable Reverb listings when sufficient data is available.

The calculations follow several rules:

- At least three comparable listings are required.
- Prices from different currencies are not combined.
- Reference prices are based on active marketplace listings.
- Asking prices are distinguished from confirmed sales or professional appraisals.

These values help users understand current marketplace asking prices; they are not official appraisals.

For more information, see `docs/reverb-api.md`.

## Current Limitations

- Instrument images are provided through URLs rather than direct uploads.
- Automatic serial-number decoding is not yet supported.
- Wantlists, trading, and public user profiles are reserved for future development.
- Tone Hunter remains a planned feature.
- Market price references are based on active listings rather than completed sales.
- The authentication rate limiter uses an in-memory store, so enforcement may vary across server instances.

## Future Improvements

- Direct instrument image uploads and galleries.
- Serial-number identification.
- Wantlists and trading.
- Public user profiles.
- Tone Hunter.
- Performance and bundle optimization.

## About the Project

GearVault is a full-stack application built for musicians and gear enthusiasts who want to organize their equipment and discover other collections.

The project combines a responsive React frontend with an Express API, MongoDB persistence, JWT authentication, and Reverb marketplace integration.

The long-term goal is to give musicians a place to document their gear, explore the community, and understand marketplace asking prices.

## Documentation

- Frontend documentation: `client/README.md`
- Backend documentation: `server/README.md`
- Reverb API integration notes: `docs/reverb-api.md`
- GitHub repository: https://github.com/sergioflorean/project-gearvault
