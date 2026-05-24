# ContentForge Setup Instructions

## 🚀 Quick Setup Guide

### 1. Environment Variables

Create a `.env.local` file in the root of your project with your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 2. Supabase Database Setup

1. Go to your Supabase project dashboard
2. Navigate to the SQL Editor
3. Run the SQL schema from `lib/supabase/schema.sql`
4. Enable the following authentication providers in Supabase:
   - Google OAuth
   - GitHub OAuth

### 3. OAuth Setup

#### Google OAuth
1. Go to Google Cloud Console
2. Create a new project or select existing one
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URI: `https://your-project-ref.supabase.co/auth/v1/callback`
6. Copy Client ID and Client Secret to Supabase

#### GitHub OAuth
1. Go to GitHub Settings > Developer settings > OAuth Apps
2. Create a new OAuth App
3. Set Authorization callback URL: `https://your-project-ref.supabase.co/auth/v1/callback`
4. Copy Client ID and Client Secret to Supabase

### 4. Run the Application

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:3000`

## 🔧 Troubleshooting

### Login/Signup Not Working

1. **Check Environment Variables**: Ensure your `.env.local` file has the correct Supabase URL and anon key
2. **Database Schema**: Make sure you've run the SQL schema in Supabase
3. **OAuth Providers**: Ensure OAuth providers are properly configured in Supabase
4. **CORS Settings**: Check that your domain is added to Supabase CORS settings

### Common Issues

- **"Environment variables not configured"**: Check your `.env.local` file
- **"Invalid login credentials"**: Verify user exists in Supabase auth
- **OAuth redirect errors**: Check callback URLs in OAuth provider settings

## 📁 Project Structure

```
├── app/
│   ├── (auth)/          # Authentication pages
│   ├── api/             # API routes
│   ├── dashboard/       # Protected dashboard
│   └── globals.css      # Global styles
├── components/          # Reusable UI components
├── lib/
│   ├── supabase/       # Supabase client and schema
│   └── utils.ts        # Utility functions
└── middleware.ts       # Authentication middleware
```

## 🎯 Features

- ✅ User authentication (email, Google, GitHub)
- ✅ Protected dashboard with real data
- ✅ Content management system
- ✅ User profiles
- ✅ Row-level security
- ✅ Responsive design
- ✅ Real-time data fetching

## 🚀 Deployment

1. Set environment variables in your hosting platform
2. Ensure database schema is applied
3. Configure OAuth providers for production URLs
4. Deploy your application
