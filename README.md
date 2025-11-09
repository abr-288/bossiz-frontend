# Bossiz Travel - Frontend

Modern Next.js 14 frontend for the Bossiz Travel SaaS platform with TypeScript, Tailwind CSS, and SEO optimization.

## Features

- **Next.js 14**: Server-side rendering for optimal SEO
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS with Bossiz branding
- **Authentication**: JWT-based auth with role management
- **Responsive Design**: Mobile-first approach
- **Multi-language**: French and English support
- **SEO Optimized**: Meta tags, sitemap, and structured data
- **Performance**: Optimized images and lazy loading

## Tech Stack

- Next.js 14
- React 19
- TypeScript
- Tailwind CSS
- Axios for API calls
- React Hook Form for forms
- ApexCharts for dashboards
- React Hot Toast for notifications

## Installation

### Prerequisites

- Node.js 18+ or higher
- npm or yarn

### Setup Steps

1. **Clone the repository**
```bash
git clone <repository-url>
cd bossiz-frontend
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Environment configuration**
```bash
cp .env.example .env.local
```

4. **Configure your .env.local file**
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_APP_NAME=Bossiz Travel
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

5. **Run the development server**
```bash
npm run dev
# or
yarn dev
```

The application will be available at `http://localhost:3000`

## Project Structure

```
src/
├── app/                    # Next.js 14 app directory
│   ├── auth/              # Authentication pages
│   ├── flights/           # Flight booking pages
│   ├── hotels/            # Hotel booking pages
│   ├── cars/              # Car rental pages
│   ├── cruises/           # Cruise pages
│   ├── circuits/          # Tour package pages
│   ├── dashboard/         # User dashboard
│   ├── admin/             # Admin dashboard
│   ├── profile/           # User profile
│   └── layout.tsx         # Root layout
├── components/            # Reusable components
│   ├── Layout/           # Layout components
│   ├── Flight/           # Flight components
│   ├── Hotel/            # Hotel components
│   ├── Common/           # Shared components
│   └── ...
├── contexts/             # React contexts
│   └── AuthContext.tsx   # Authentication context
├── services/             # API services
│   └── api.ts           # API client
├── styles/              # Global styles
│   └── globals.css      # Tailwind + custom styles
├── types/               # TypeScript types
└── utils/               # Utility functions
```

## Bossiz Brand Identity

### Colors

- **Primary (Blue Night)**: `#10162F` - Backgrounds, headers
- **Secondary (White)**: `#FFFFFF` - Light text, contrasting backgrounds
- **Accent (Infinite Green)**: `#1B9C85` - Buttons, hovers, links
- **Premium (Soft Gold)**: `#D4AF37` - Premium titles, VIP elements

### Typography

- **Headings**: Montserrat Bold
- **Body**: Inter or Open Sans

### Design Principles

- Border radius: 16px
- Smooth transitions: 300ms
- Subtle shadows on cards and buttons
- Clean, premium, modern aesthetic

## Available Pages

### Public Pages
- `/` - Homepage
- `/flights` - Flight search and listing
- `/hotels` - Hotel search and listing
- `/cars` - Car rental listing
- `/cruises` - Cruise packages
- `/circuits` - Tour packages
- `/auth/login` - Login page
- `/auth/register` - Registration page

### Protected Pages (Require Authentication)
- `/dashboard` - Client dashboard
- `/profile` - User profile
- `/bookings` - Booking history
- `/payments` - Payment history

### Admin Pages (Admin Only)
- `/admin/dashboard` - Admin dashboard with statistics

## API Integration

The frontend communicates with the Laravel backend API through the `api.ts` service. All API calls are authenticated using JWT tokens stored in localStorage.

### Example API Usage

```typescript
import api from '@/services/api';

// Search flights
const flights = await api.searchFlights({
  origin: 'ABJ',
  destination: 'CDG',
  departure_date: '2024-12-01',
  adults: 1,
});

// Create booking
const booking = await api.createBooking({
  bookable_type: 'flight',
  bookable_id: 1,
  quantity: 1,
  travel_date: '2024-12-01',
});
```

## SEO Features

- Dynamic meta tags for each page
- Open Graph tags for social sharing
- Structured data (JSON-LD)
- Automatic sitemap generation
- Image optimization with next/image
- Server-side rendering for better indexing

## Building for Production

```bash
npm run build
npm run start
```

## Type Checking

```bash
npm run type-check
```

## Linting

```bash
npm run lint
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Configure environment variables
4. Deploy

### Other Platforms

Build the production bundle:
```bash
npm run build
```

The output will be in the `.next` directory.

## Environment Variables

Required environment variables:

- `NEXT_PUBLIC_API_URL` - Backend API URL
- `NEXT_PUBLIC_APP_NAME` - Application name
- `NEXT_PUBLIC_APP_URL` - Frontend URL

Optional:
- `NEXT_PUBLIC_GOOGLE_ANALYTICS_ID` - Google Analytics tracking ID
- `NEXT_PUBLIC_META_PIXEL_ID` - Meta Pixel ID

## Multi-language Support

The application supports French (default) and English. Language can be switched using the language selector in the header.

## Performance Optimization

- Image optimization with next/image
- Code splitting and lazy loading
- Optimized fonts with next/font
- Minimal JavaScript bundle size
- Server-side rendering for initial load

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Support

For issues or questions, contact: support@bossiz.com

## License

Proprietary - Bossiz Travel © 2024
