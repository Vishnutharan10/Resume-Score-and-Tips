# Resume Score Checker - Pure React Application

## Project Overview

This is a modern, fully functional Resume Score Checker application built with **pure React** (.jsx files) for the frontend and **Express.js** for the backend. The application analyzes resumes and provides improvement suggestions with visual scoring.

## 🏗️ Project Structure

```
resume-score-checker/
├── frontend/                     # React Frontend (Pure JSX)
│   ├── src/
│   │   ├── App.jsx               # Main App component with routing
│   │   ├── index.jsx             # Entry point
│   │   ├── App.css               # Global styles
│   │   └── components/
│   │       ├── Home.jsx          # Home page with hero section
│   │       ├── Upload.jsx        # Resume upload page
│   │       ├── Result.jsx        # Results display page
│   │       └── Admin.jsx         # Admin panel
│   ├── package.json
│   └── public/
│       └── index.html
│
├── backend/                      # Express.js Backend
│   ├── server.js                 # Main server file
│   ├── routes/
│   │   └── resume.js            # Resume API routes
│   ├── models/
│   │   └── Resume.js            # MongoDB schema
│   └── package.json
│
└── README.md
```

## 📋 File Format

✅ **All React files are in .jsx format** (NOT .js):
- `App.jsx` - Main application component
- `index.jsx` - Entry point
- `components/Home.jsx` - Home page component
- `components/Upload.jsx` - Upload resume component
- `components/Result.jsx` - Results display component
- `components/Admin.jsx` - Admin panel component

## 🚀 Running the Application

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Backend Setup
```bash
cd backend
npm install
npm start
```
Backend runs on: `http://localhost:6000`

### Frontend Setup
```bash
cd frontend
npm install
npm start
```
Frontend runs on: `http://localhost:3000`

## ✨ Features

1. **Home Page**
   - Beautiful hero section with call-to-action
   - Feature cards highlighting app benefits
   - Modern, responsive design
   - Footer with quick links

2. **Resume Upload**
   - Upload PDF or DOCX files
   - Paste resume text directly
   - Form validation
   - Loading states and error handling
   - Character counter for text input

3. **Results Page**
   - Large, visual score display (0-100)
   - Color-coded score messages
   - Animated progress bar
   - Personalized improvement tips with emojis
   - Score breakdown explanation
   - Navigation back to upload or home

4. **Admin Panel**
   - View all uploaded resumes
   - Statistics (total, average, highest score)
   - Color-coded status badges
   - Email links to submitted resumes
   - Responsive table design
   - Refresh functionality

## 🎨 Styling

- **Bootstrap 5** for responsive grid and components
- **Custom CSS** in `App.css` for modern styling:
  - Gradients and shadows
  - Smooth transitions and animations
  - Mobile responsive design
  - Dark mode compatible

## 🔧 Technologies Used

### Frontend
- React (v19.2.4)
- React Router DOM (v7.13.0)
- Bootstrap CSS (v5.3.0)
- Custom CSS styling

### Backend
- Express.js
- CORS for cross-origin requests
- Multer for file uploads
- PDF and DOCX parsing capabilities

## 📊 Resume Scoring Algorithm

The application scores resumes based on:
- **Keywords**: Industry-specific terms found in the resume
- **Sections**: Presence of Education, Experience, Skills sections
- **Soft Skills**: Communication, teamwork, leadership qualities
- **Contact Info**: Valid email address detection
- **Format**: Structure and organization

Maximum score: **100 points**

## 🔄 API Endpoints

### POST `/api/resumes/upload`
Upload and analyze a resume
- Request: FormData with name, email, resume file or text
- Response: `{ score: number, id: string }`

### GET `/api/resumes`
Fetch all analyzed resumes
- Response: Array of resume objects

## 🎯 Component Architecture

### App.jsx
Main component managing React Router with routes for:
- `/` - Home page
- `/upload` - Upload page
- `/result` - Results page
- `/admin` - Admin panel

### Home.jsx
- Navigaation bar with responsive menu
- Hero section with gradient background
- Feature cards with hover animations
- Footer with links and copyright

### Upload.jsx
- Form with validation
- File input for PDF/DOCX
- Text area for manual entry
- Loading state with spinner
- Error alerts with dismiss button

### Result.jsx
- Visual score circle with gradient
- Dynamic color-coded messages
- Animated progress bar
- Improvement tips with icons
- Score calculation breakdown
- Action buttons for navigation

### Admin.jsx
- Responsive data table
- Statistics cards
- Status badges by score range
- Loading skeleton
- Empty state handling
- Email links and formatting

## 🔐 Data Flow

1. User uploads resume on `/upload` page
2. Form data sent to backend API
3. Backend analyzes resume content
4. Score returned to frontend
5. Redirect to `/result` with score in state
6. Display results and tips
7. Admin can view all submissions on `/admin`

## 🎨 Design Features

- **Modern Gradient**: Blue gradient backgrounds (#007bff to #0056b3)
- **Smooth Animations**: Slide-in effects and hover transitions
- **Responsive Layout**: Mobile-first design approach
- **Visual Feedback**: Loading spinners, success messages, error alerts
- **Emoji Icons**: User-friendly visual indicators
- **Color Coding**: Score-based color indicators (danger, warning, info, success)

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🛠️ Development

### File Structure Best Practices

- All React components use `.jsx` extension
- Components are functional components with hooks
- State management with React hooks (useState, useEffect)
- React Router for client-side routing
- Proper error handling and validation

### Code Style

- JSX properly indented
- Functional components
- Clear naming conventions
- Comments for complex logic
- Responsive CSS with Bootstrap grid

## 📝 Notes

- The project uses `.jsx` file extension for all React components
- React Router handles all page navigation (no HTML files)
- Backend API expects JSON/FormData requests
- CORS enabled for frontend-backend communication on localhost
- No database persistence in current setup (can be enabled with MongoDB)

## 🚀 Production Deployment

1. Build React app: `npm run build`
2. Serve from backend or static CDN
3. Update backend API endpoints
4. Configure environment variables
5. Enable database persistence
6. Set up error logging and monitoring

## 📞 Support

For issues or questions about the application, check:
- Component comments
- Backend route documentation
- React Router configuration
- Bootstrap framework docs

---

**Version**: 1.0.0  
**Last Updated**: February 14, 2026  
**Framework**: React 19 + Express.js
