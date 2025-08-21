# Job Raha Foreign Employment Agency Website

A modern, responsive website for Job Raha Foreign Employment Agency built with React, TypeScript, and Tailwind CSS.

## Features

- **Multilingual Support** (English/Amharic)
- **Dark/Light Theme**
- **Admin Dashboard** for content management
- **Image Slideshow** with dynamic content
- **Team Member Management**
- **Contact Form** with Web3Forms integration
- **Responsive Design**
- **Supabase Integration**

## Local Development Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd job-raha-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   
   Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

   **For local development without Supabase:**
   - The app will work with fallback data (demo images and team members)
   - Admin features will be disabled
   
   **For full functionality with Supabase:**
   - Create a Supabase project at [supabase.com](https://supabase.com)
   - Update `.env` with your Supabase credentials:
     ```
     VITE_SUPABASE_URL=https://your-project-id.supabase.co
     VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
     ```

4. **Database Setup (Optional - for full functionality)**
   
   If using Supabase, run the migration in your Supabase SQL editor:
   ```sql
   -- Copy and paste the contents of supabase/migrations/create_team_members.sql
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:5173`

## Supabase Configuration

### Required Tables:
- `photos` - For slideshow images
- `team_members` - For team member information

### Required Storage Buckets:
- `slideshow-images` - For slideshow photos
- `team-images` - For team member profile pictures

### Authentication:
- Email/Password authentication enabled
- Admin users can be created through Supabase Auth

## Web3Forms Setup

To enable the contact form:

1. Sign up at [web3forms.com](https://web3forms.com)
2. Get your access key
3. Replace `YOUR_ACCESS_KEY_HERE` in `src/pages/Contact.tsx` with your actual key

## Deployment

### Build for production:
```bash
npm run build
```

### Preview production build:
```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable UI components
├── contexts/           # React contexts (Theme, Language, Admin)
├── lib/               # Utilities and configurations
├── pages/             # Page components
└── assets/            # Static assets

supabase/
└── migrations/        # Database migration files
```

## Features Overview

### Public Features:
- **Homepage** with hero section, services, and testimonials
- **About Us** page with company information
- **Contact** page with form and office details
- **Responsive design** for all devices
- **Multilingual support** (English/Amharic)
- **Dark/Light theme** toggle

### Admin Features:
- **Image Management** - Upload, edit, delete slideshow images
- **Team Management** - Add, edit, delete team members
- **Secure Authentication** - Supabase Auth integration
- **Real-time Updates** - Changes reflect immediately

## Troubleshooting

### Images not loading locally:
- This is normal without Supabase configuration
- The app uses fallback images from Pexels
- Set up Supabase for full functionality

### Admin dashboard not working:
- Requires Supabase configuration
- Create admin user in Supabase Auth
- Ensure environment variables are set

### Contact form not sending emails:
- Requires Web3Forms access key
- Replace placeholder key in Contact.tsx
- Check Web3Forms dashboard for submissions

## Support

For support, email rahaforeignemploymentagent@gmail.com or contact us on WhatsApp at +251 92 765 0320.