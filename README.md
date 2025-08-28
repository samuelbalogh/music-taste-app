# Music Taste App

A web application that displays Spotify user music preferences in a modern, clean interface.

## Features

- Spotify OAuth 2.0 authentication with PKCE
- User profile display
- Top tracks and artists
- Recent listening activity
- Modern, responsive UI

## Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd music-taste-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Spotify Developer App**
   - Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
   - Create a new app
   - Add `http://localhost:3000/api/auth/spotify/callback` to Redirect URIs
   - Copy your Client ID and Client Secret

4. **Configure environment variables**
   ```bash
   cp env.example .env.local
   ```
   
   Update `.env.local` with your Spotify credentials:
   ```
   SPOTIFY_CLIENT_ID=your_spotify_client_id_here
   SPOTIFY_CLIENT_SECRET=your_spotify_client_secret_here
   SPOTIFY_REDIRECT_URI=http://localhost:3000/api/auth/spotify/callback
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your_nextauth_secret_here
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## API Endpoints

- `GET /api/auth/spotify` - Initiate Spotify OAuth flow
- `GET /api/auth/spotify/callback` - Handle OAuth callback
- `GET /api/profile` - Get user profile
- `GET /api/top-tracks` - Get user's top tracks
- `GET /api/top-artists` - Get user's top artists
- `GET /api/recent` - Get recent activity
- `POST /api/logout` - Logout user

## Tech Stack

- **Frontend**: React with TypeScript
- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS
- **Authentication**: Spotify OAuth 2.0 with PKCE
- **Deployment**: Vercel

## OAuth Flow

This app uses the Authorization Code with PKCE flow for secure Spotify authentication:

1. User clicks "Login with Spotify"
2. App generates code verifier and challenge
3. User is redirected to Spotify for authorization
4. Spotify redirects back with authorization code
5. App exchanges code for access and refresh tokens
6. Tokens are stored in secure HTTP-only cookies
7. User can access their music data
