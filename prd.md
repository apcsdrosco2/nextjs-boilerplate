# Product Requirements Document: Job Application Tracker

## 1. Overview

### 1.1 Product Summary
A lightweight web-based Job Application Tracker built with Supabase that helps users organize, monitor, and receive notifications about their job applications across different stages of the hiring process.

### 1.2 Target Users
- Active job seekers managing multiple applications
- Career transitioners tracking opportunities
- Recent graduates applying to entry-level positions
- Professionals exploring new opportunities

### 1.3 Goals
- Centralize job application information in one place
- Provide clear visibility into application status
- Send timely notifications when application statuses change
- Reduce anxiety and improve organization during job search

### 1.4 Technology Stack
- **Frontend**: React with TypeScript
- **Backend & Database**: Supabase (Postgres database, Authentication, Real-time subscriptions)
- **Development**: Kiro IDE with Context7 MCP for documentation lookup
- **Deployment**: Vercel or Supabase hosting

## 2. MVP Core Features

### 2.1 Authentication (Supabase Auth)
- Email/password signup and login
- Password reset functionality
- Protected routes for authenticated users only
- User session management

### 2.2 Application Management

#### 2.2.1 Add New Application
Users can add job applications with:
- **Company Name** (required)
- **Job Title** (required)
- **Application Date** (auto-populated)
- **Job URL** (optional)
- **Status** (default: "Applied")
- **Notes** (optional, text area)

#### 2.2.2 View Applications
- **List View**: Simple table showing all applications
  - Columns: Company, Job Title, Status, Application Date, Actions
  - Sortable by date and company name
  - Color-coded status badges

#### 2.2.3 Application Statuses
Simplified to 5 core statuses:
1. **Applied** - Initial submission
2. **Interviewing** - In interview process
3. **Offer Received** - Job offer extended
4. **Rejected** - Application declined
5. **Accepted** - User accepted the offer

#### 2.2.4 Edit and Delete
- Inline edit for status updates
- Modal form for editing full application details
- Delete with confirmation (hard delete)

### 2.3 Real-time Notifications (Supabase Realtime)

#### 2.3.1 In-App Notifications
When an application status is updated:
- Real-time toast notification appears
- Notification shows: Company + Job Title + New Status
- Uses Supabase Realtime subscriptions to detect changes

#### 2.3.2 Notification Display
- Toast notification appears in top-right corner
- Auto-dismiss after 5 seconds
- Shows icon based on status (✓ for offer, ✗ for rejected, etc.)

### 2.4 Simple Dashboard
- Total applications count
- Count by status (5 status cards)
- List of recent applications (last 10)

### 2.5 Basic Search & Filter
- Search by company name or job title
- Filter dropdown by status
- Clear filters button

## 3. Technical Architecture

### 3.1 Supabase Setup

#### 3.1.1 Database Schema
**applications table:**
```sql
- id (uuid, primary key)
- user_id (uuid, foreign key to auth.users)
- company_name (text, required)
- job_title (text, required)
- job_url (text, nullable)
- status (text, required, default: 'Applied')
- notes (text, nullable)
- application_date (timestamp, default: now())
- created_at (timestamp, default: now())
- updated_at (timestamp, default: now())
```

#### 3.1.2 Row Level Security (RLS)
- Enable RLS on applications table
- Policy: Users can only view/edit their own applications
- Policy: Users can insert applications with their own user_id
- Policy: Users can delete their own applications

#### 3.1.3 Supabase Realtime
- Enable Realtime on applications table
- Subscribe to INSERT, UPDATE, DELETE events
- Filter subscriptions by user_id for security

#### 3.1.4 Supabase Auth
- Email/password authentication
- Email confirmation on signup
- Password reset via email
- Session management with JWT tokens

### 3.2 Frontend Stack
- **Framework**: React 18+ with TypeScript
- **Routing**: React Router
- **State Management**: React Context or Zustand (lightweight)
- **UI Components**: Tailwind CSS + Shadcn UI or similar
- **Supabase Client**: @supabase/supabase-js
- **Notifications**: React-hot-toast or similar

### 3.3 Development with Kiro & Context7
- Use **Context7 MCP** in Kiro to lookup:
  - Supabase JavaScript client documentation
  - React hooks and patterns
  - TypeScript types for Supabase
  - Realtime subscription examples
- Reference official docs without leaving the IDE
- Quick access to code examples for auth, queries, and subscriptions

## 4. User Interface (MVP)

### 4.1 Key Screens
1. **Login/Signup**: Simple auth forms
2. **Dashboard**: Stats cards + recent applications list
3. **Applications Page**: Main table view with add/edit/delete
4. **Add/Edit Modal**: Form for creating/updating applications

### 4.2 Visual Design
- Status color coding:
  - Applied: Blue
  - Interviewing: Yellow
  - Offer Received: Green
  - Rejected: Red
  - Accepted: Purple
- Responsive design (mobile-first)
- Loading states
- Empty state with "Add your first application" prompt

## 5. MVP User Stories

**As a job seeker, I want to:**
- Sign up and log in securely so my data is private
- Add a new job application with basic details so I can track it
- See all my applications in a list so I know where I stand
- Update the status of an application so my tracker stays current
- Get a real-time notification when I update a status so I'm aware of changes
- Search for a specific company or job title so I can quickly find it
- Filter applications by status so I can focus on active opportunities
- Delete an application I no longer want to track

## 6. Development Timeline (MVP)

### Week 1: Setup & Authentication
- Set up Supabase project
- Create database schema and RLS policies
- Set up React project with TypeScript
- Implement auth UI (login, signup, password reset)
- Protected routing

### Week 2: Core CRUD Operations
- Create applications table UI
- Implement add application form
- Implement edit application (inline status + modal for full edit)
- Implement delete with confirmation
- Basic styling with Tailwind CSS

### Week 3: Real-time & Dashboard
- Implement Supabase Realtime subscriptions
- Add toast notifications for status updates
- Build dashboard with status counts
- Add search and filter functionality
- Testing and bug fixes

### Week 4: Polish & Deploy
- Responsive design refinements
- Loading states and error handling
- Empty states
- Deploy to Vercel
- Documentation

## 7. Future Enhancements (Post-MVP)

### Phase 2 (Optional)
- Board/Kanban view for visual status management
- Email notifications via Supabase Edge Functions
- Export applications to CSV
- Interview date tracking with reminders
- Document storage using Supabase Storage
- Additional fields (location, salary range, contact info)
- Analytics charts (applications over time)

### Phase 3 (Optional)
- Mobile app (React Native)
- Job board integration
- AI-powered resume suggestions
- Team sharing features
- Chrome extension

## 8. Kiro Development Workflow

### 8.1 Using Kiro Powers
This project leverages Kiro Powers for efficient development:

**Context7 MCP:**
- Quick documentation lookup for Supabase APIs
- React hooks and TypeScript patterns
- Realtime subscription examples
- RLS policy syntax

**Supabase Power:**
- Database schema creation
- RLS policy implementation
- Auth setup guidance
- Realtime subscriptions

### 8.2 Development Commands
```bash
# Initialize React app
npm create vite@latest job-tracker -- --template react-ts

# Install Supabase client
npm install @supabase/supabase-js

# Install UI dependencies
npm install tailwindcss react-router-dom react-hot-toast

# Run dev server
npm run dev
```

### 8.3 Environment Variables
Create `.env` file:
```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```
