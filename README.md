# MxN Fitness - Fitness & Training Planner

A comprehensive fitness tracking application built with React, TypeScript, and Supabase.

## Features

### 1. User Authentication
- Secure email/password authentication
- User registration with profile creation
- Session management

### 2. Profile & BMI Tracker
- Personal information management (name, age, gender, height)
- BMI calculator with automatic calculation
- Body measurement tracking over time
- BMI trend visualization
- Weight change tracking

### 3. Workout Plans
- Create custom workout plans
- Set difficulty levels (beginner, intermediate, advanced)
- Define plan duration
- Activate/deactivate plans
- Manage multiple workout plans

### 4. Workout Logging
- Log individual workout sessions
- Record exercises with detailed information:
  - Exercise name and type (strength, cardio, flexibility, balance)
  - Sets and reps for strength exercises
  - Duration for cardio exercises
  - Weight used
  - Personal record marking
- Session notes and duration tracking

### 5. Progress Tracking
- Dashboard with key statistics:
  - Total workouts completed
  - Current workout streak
  - Personal records achieved
  - Total training time
- Strength progress tracking by exercise
- BMI trend analysis
- Recent workout history
- Exercise volume and max weight tracking

### 6. Dashboard
- Personalized greeting
- Weekly workout summary
- Active plan display
- Latest BMI information
- Recent activity overview
- Quick stats and progress indicators
- Fitness tips

## Technology Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Backend**: Supabase
- **Database**: PostgreSQL (via Supabase)
- **Authentication**: Supabase Auth
- **Build Tool**: Vite

## Database Schema

The application uses the following tables:

- `user_profiles` - User information and settings
- `body_measurements` - BMI and weight tracking
- `workout_plans` - Custom workout plan templates
- `workout_exercises` - Exercises within workout plans
- `workout_sessions` - Logged workout sessions
- `exercise_logs` - Individual exercise performance logs

All tables have Row Level Security (RLS) enabled to ensure data privacy.

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure Supabase:
   - Update `.env` file with your Supabase credentials:
     ```
     VITE_SUPABASE_URL=your_supabase_url
     VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
     ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## Security Features

- Row Level Security (RLS) on all database tables
- User data isolation
- Secure authentication flows
- Protected API routes

## User Experience

- Responsive design for mobile, tablet, and desktop
- Dark theme optimized for fitness tracking
- Intuitive navigation
- Real-time data updates
- Form validation and error handling
- Loading states and user feedback

## Future Enhancements

- Exercise library with pre-defined workouts
- Social features and workout sharing
- Progress photos and measurements
- Nutrition tracking
- Calendar view for workout planning
- Export workout data
- Mobile app version
