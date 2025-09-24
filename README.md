# Musicall - Music Distribution Dashboard

A modern, responsive music distribution platform built with Next.js, featuring a sleek purple-themed UI inspired by the latest music streaming interfaces.

![Musicall Dashboard](https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=400&fit=crop)

## 🎵 Features

### Core Features
- **🔐 Authentication System**: Mock login with localStorage session management
- **📊 Dashboard**: Overview with trending tracks, top artists, and analytics
- **🎵 Track Management**: Upload, view, edit, and delete tracks
- **📱 Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **🎨 Modern UI**: Purple-themed interface matching contemporary music apps

### Bonus Features
- **🔍 Search & Filter**: Real-time search with genre and status filters
- **🌓 Theme Switcher**: Light/dark mode with system preference detection
- **💾 LocalStorage Persistence**: Session and preference storage
- **📱 Mobile Navigation**: Collapsible sidebar for mobile devices
- **🎼 Music Player UI**: Interactive music player component

## 🚀 Technology Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **State Management**: React Hooks (useState, useEffect, useContext)
- **API**: Next.js API Routes
- **Authentication**: Mock authentication with localStorage

## 📋 Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm package manager

## 🛠️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd music-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔑 Demo Account

Use these credentials to log in:

| Username | Password | Role |
|----------|----------|------|
| `user` | `user123` | Regular User |

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API Routes
│   │   ├── auth/          # Authentication endpoints
│   │   ├── dashboard/     # Dashboard data
│   │   └── tracks/        # Track CRUD operations
│   ├── dashboard/         # Dashboard pages
│   │   ├── track/[id]/    # Dynamic track details
│   │   ├── upload/        # Track upload form
│   │   └── my-music/      # Track management
│   ├── login/             # Login page
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── layout/            # Layout components
│   │   ├── DashboardLayout.tsx
│   │   ├── Header.tsx
│   │   └── Sidebar.tsx
│   └── ui/                # UI components
│       ├── MusicPlayer.tsx
│       └── ThemeSwitcher.tsx
├── contexts/              # React contexts
│   └── AuthContext.tsx    # Authentication context
└── lib/                   # Utilities and data
    └── mockData.ts        # Mock data and helpers
```

## 🎯 Features Implemented

### ✅ Required Features

1. **Login Page**
   - Mock authentication system
   - Form validation
   - Redirect on successful login
   - Demo account credentials display

2. **Dashboard Page**
   - Track list in table format
   - Mock data from API routes
   - Trending songs section
   - Top artists display

3. **Track Upload Page**
   - Form with required fields (Title, Artist, Release Date, Genre)
   - Form validation
   - API integration
   - Success/error handling

4. **Track Details Page**
   - Dynamic routing (`/dashboard/track/[id]`)
   - Fetch track data from API
   - Detailed track information
   - Analytics display

### ✅ Bonus Features

1. **Search & Filter**
   - Real-time search across tracks
   - Filter by genre and status
   - Responsive filter UI

2. **Theme Switcher**
   - Light/dark mode toggle
   - System preference detection
   - Smooth transitions

3. **LocalStorage Persistence**
   - Authentication state
   - Theme preferences
   - Session management

## 🔗 API Endpoints

### Authentication
- `POST /api/auth` - User login
- `GET /api/auth` - Validate session

### Tracks
- `GET /api/tracks` - List all tracks (with filters)
- `POST /api/tracks` - Create new track
- `GET /api/tracks/[id]` - Get track details
- `PUT /api/tracks/[id]` - Update track
- `DELETE /api/tracks/[id]` - Delete track

### Dashboard
- `GET /api/dashboard` - Get dashboard data (artists, playlists, stats)

## 📱 Responsive Design

The application is fully responsive with breakpoints:

- **Mobile**: < 640px (Single column layout)
- **Tablet**: 641px - 1024px (Two column layout)
- **Desktop**: > 1024px (Full layout with sidebar)

### Mobile Features
- Collapsible sidebar navigation
- Touch-friendly interactions
- Optimized table scrolling
- Stacked form layouts

## 🧪 Testing the Application

1. **Login**: Use demo credentials to access the dashboard
2. **Dashboard**: Explore trending tracks and top artists
3. **Upload Track**: Add a new track with all required fields
4. **Track Details**: Click on any track to view detailed information
5. **My Music**: View all tracks in a table format with filters
6. **Search**: Use the search bar to find specific tracks
7. **Theme**: Toggle between light and dark modes
8. **Mobile**: Test responsive design on different screen sizes

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy with default settings

### Other Platforms
```bash
npm run build
npm start
```

## 📈 Performance Optimizations

- **Next.js App Router** for optimal loading
- **Component optimization** with proper React patterns
- **CSS-in-JS** with Tailwind for minimal bundle size
- **API route optimization** with proper error handling
- **Responsive images** and lazy loading

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -am 'Add some feature'`
4. Push to branch: `git push origin feature/your-feature`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Design inspiration from modern music streaming platforms
- Next.js team for the excellent framework
- Tailwind CSS for the utility-first styling approach
- Lucide React for beautiful icons

---

**Built with ❤️ using Next.js and TypeScript**
