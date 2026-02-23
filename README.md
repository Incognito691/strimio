# Strimio - Movie & TV Show Streaming Website

A modern, sleek, and responsive streaming website built with Next.js 14, featuring a dark theme with deep purple accents and cinematic design.

## 🚀 Features

- **Netflix-level UX** with smooth animations and intuitive navigation
- **Dark theme** with purple accent colors (#8b5cf6)
- **TMDB Integration** for movies and TV shows data
- **SuperEmbed Player** for seamless video streaming
- **Clerk Authentication** for user management
- **Continue Watching** feature with progress tracking
- **Advanced Search** with debounced queries
- **Responsive Design** from mobile to desktop
- **SEO Optimized** with dynamic metadata
- **Auto-next Episode** for TV shows

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + shadcn/ui
- **Animations:** Framer Motion
- **State Management:** Zustand
- **Authentication:** Clerk
- **API:** TMDB (The Movie Database)
- **Player:** SuperEmbed (PHP-based)

## 📦 Installation

1. **Clone the repository:**

   ```bash
   git clone <your-repo-url>
   cd moviesite
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env.local` file in the root directory with the provided credentials (already configured).

4. **Run the development server:**

   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
moviesite/
├── app/
│   ├── (routes)
│   │   ├── page.tsx                 # Home page
│   │   ├── movies/page.tsx          # Movies listing
│   │   ├── movie/[id]/page.tsx      # Movie details
│   │   ├── tv/page.tsx              # TV shows listing
│   │   ├── tv/[id]/page.tsx         # TV show details
│   │   ├── search/page.tsx          # Search page
│   │   ├── sign-in/[[...sign-in]]/page.tsx
│   │   └── sign-up/[[...sign-up]]/page.tsx
│   ├── layout.tsx                   # Root layout
│   └── globals.css                  # Global styles
├── components/
│   ├── ui/                          # shadcn/ui components
│   ├── navbar.tsx                   # Navigation bar
│   ├── footer.tsx                   # Footer
│   ├── hero-banner.tsx              # Hero section
│   ├── media-card.tsx               # Movie/TV card
│   ├── carousel-row.tsx             # Horizontal carousel
│   ├── player-embed.tsx             # Video player
│   └── continue-watching-row.tsx    # Continue watching section
├── lib/
│   ├── tmdb.ts                      # TMDB API functions
│   ├── utils.ts                     # Utility functions
│   └── store.ts                     # Zustand store
├── types/
│   └── tmdb.ts                      # TypeScript types
├── public/
│   └── se_player.php                # SuperEmbed player
├── middleware.ts                    # Clerk middleware
└── package.json
```

## 🎨 Design System

### Colors

- **Background:** `#0b0b1f` → `#1a093e` (gradient)
- **Primary (Purple):** `#8b5cf6` / `#a855f7`
- **Text:** `#f5f5f5` / `#b3b3cc`

### Typography

- **Font:** Inter (system font)
- **Headings:** Bold, gradient purple accent

### Components

- **Buttons:** Glassy blur effect with purple glow
- **Cards:** Rounded corners, hover effects
- **Animations:** Fade-in, slide-up, glow effects

## 🔧 Configuration

### TMDB API

The app uses TMDB API for fetching movies and TV shows data. API key is already configured in `.env.local`.

### Clerk Authentication

Clerk handles user authentication. Keys are pre-configured in `.env.local`.

### SuperEmbed Player

The PHP player file is located in `public/se_player.php` and handles video streaming via iframe.

## 📱 Pages

1. **Home (`/`):** Featured content, trending movies/shows, carousels
2. **Movies (`/movies`):** Browse popular movies
3. **Movie Details (`/movie/[id]`):** View movie info, cast, play video
4. **TV Shows (`/tv`):** Browse popular TV shows
5. **TV Show Details (`/tv/[id]`):** View show info, seasons, episodes
6. **Search (`/search`):** Search movies and TV shows
7. **Sign In/Up:** User authentication pages

## 🎯 Features in Detail

### Continue Watching

- Tracks user watch progress
- Stores data in Zustand + localStorage
- Shows progress bars on thumbnails
- Auto-resume functionality

### Auto-Next Episode

- Automatically suggests next episode after current finishes
- Seamless TV show binge-watching experience

### Search

- Debounced search (500ms delay)
- Separate tabs for Movies and TV Shows
- Real-time results

### Responsive Design

- Mobile-first approach
- Adapts to all screen sizes
- Touch-friendly interface

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Other Platforms

- Ensure Node.js 18+ is installed
- Run `npm run build`
- Run `npm run start`

## 📝 Environment Variables

All environment variables are pre-configured in `.env.local`:

```
NEXT_PUBLIC_TMDB_API_KEY=...
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=...
CLERK_SECRET_KEY=...
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is for educational purposes.

## 🙏 Acknowledgments

- **TMDB** for providing movie and TV show data
- **SuperEmbed** for video player integration
- **Clerk** for authentication
- **Vercel** for hosting
- **shadcn/ui** for beautiful components

## 📧 Support

For issues or questions, please open an issue on GitHub.

---

Made with ❤️ and Next.js
