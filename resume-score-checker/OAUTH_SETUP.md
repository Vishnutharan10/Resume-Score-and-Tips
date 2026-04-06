# OAuth Setup Guide for Resume Score Checker

This guide explains how to set up OAuth authentication with Google, Microsoft, and LinkedIn.

## Overview

The application now supports single sign-on (SSO) with:
- **Google** - Uses official Google logo and colors
- **Microsoft** - Uses official Microsoft logo colors
- **LinkedIn** - Uses official LinkedIn logo colors

Users can click these buttons to authenticate with their accounts, which auto-fills their name and email.

## Prerequisites

You need OAuth credentials from each provider. Here's how to get them:

---

## 1. Google OAuth Setup

### Step 1: Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click "Select a Project" → "NEW PROJECT"
3. Enter project name (e.g., "Resume Score Checker")
4. Click "CREATE"

### Step 2: Enable Google+ API

1. Search for "Google+ API" in the search bar
2. Click Google+ API from results
3. Click "ENABLE"

### Step 3: Create OAuth 2.0 Credentials

1. Go to "Credentials" (left sidebar)
2. Click "Create Credentials" → "OAuth client ID"
3. Choose application type: **Web application**
4. Fill in:
   - Name: "Resume Checker Web"
   - Authorized redirect URIs:
     - `http://localhost:3000/auth/google/callback` (development)
     - `https://yourdomain.com/auth/google/callback` (production)
5. Click "CREATE"
6. Copy "Client ID" and "Client Secret"

### Step 4: Add to Environment

**Frontend (.env):**
```
REACT_APP_GOOGLE_CLIENT_ID=your_client_id_here
```

**Backend (.env):**
```
GOOGLE_CLIENT_ID=your_client_id_here
GOOGLE_CLIENT_SECRET=your_client_secret_here
```

---

## 2. Microsoft OAuth Setup

### Step 1: Register App in Azure

1. Go to [Azure Portal](https://portal.azure.com/)
2. Search for "App registrations"
3. Click "New registration"
4. Fill in:
   - Name: "Resume Score Checker"
   - Supported account types: "Accounts in any organizational directory and personal Microsoft accounts"
5. Click "REGISTER"

### Step 2: Configure Redirect URI

1. Go to "Authentiation" (left sidebar)
2. Click "Add a platform" → "Web"
3. Add Redirect URI: `http://localhost:3000/auth/microsoft/callback`
4. Check "Access tokens" and "ID tokens"
5. Click "CONFIGURE"

### Step 3: Create Client Secret

1. Go to "Certificates & secrets"
2. Click "New client secret"
3. Set Expiry to "24 months"
4. Click "ADD"
5. Copy the "Value" (only shown once)

### Step 4: Get Application ID

1. Go to "Overview"
2. Copy "Application (client) ID"

### Step 5: Add to Environment

**Frontend (.env):**
```
REACT_APP_MICROSOFT_CLIENT_ID=your_application_id_here
```

**Backend (.env):**
```
MICROSOFT_CLIENT_ID=your_application_id_here
MICROSOFT_CLIENT_SECRET=your_client_secret_here
```

---

## 3. LinkedIn OAuth Setup

### Step 1: Create LinkedIn App

1. Go to [LinkedIn Developers](https://www.linkedin.com/developers/apps)
2. Click "Create app"
3. Fill in:
   - App name: "Resume Score Checker"
   - LinkedIn Page: Select or create one
   - App logo: Upload a logo
4. Accept terms and click "CREATE APP"

### Step 2: Configure Redirect URI

1. Go to "Auth" tab
2. Under "Authorized redirect URLs for your app", click "Add redirect URL"
3. Add: `http://localhost:3000/auth/linkedin/callback`
4. Click "UPDATE"

### Step 3: Get Credentials

1. Go to "Auth" tab
2. Copy:
   - Client ID
   - Client secret

### Step 4: Add to Environment

**Frontend (.env):**
```
REACT_APP_LINKEDIN_CLIENT_ID=your_client_id_here
```

**Backend (.env):**
```
LINKEDIN_CLIENT_ID=your_client_id_here
LINKEDIN_CLIENT_SECRET=your_client_secret_here
```

---

## Setup Files

### Frontend Configuration (.env)

Create or update `/frontend/.env`:

```env
REACT_APP_GOOGLE_CLIENT_ID=your_google_client_id
REACT_APP_MICROSOFT_CLIENT_ID=your_microsoft_client_id
REACT_APP_LINKEDIN_CLIENT_ID=your_linkedin_client_id
```

### Backend Configuration (.env)

Create or update `/backend/.env`:

```env
FRONTEND_URL=http://localhost:3000
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
MICROSOFT_CLIENT_ID=your_microsoft_client_id
MICROSOFT_CLIENT_SECRET=your_microsoft_client_secret
LINKEDIN_CLIENT_ID=your_linkedin_client_id
LINKEDIN_CLIENT_SECRET=your_linkedin_client_secret
PORT=6000
```

---

## Testing OAuth Locally

1. Ensure both `.env` files are created with valid credentials
2. Restart both servers:
   ```bash
   # Backend
   cd backend
   npm start

   # Frontend (in new terminal)
   cd frontend
   npm start
   ```

3. Go to http://localhost:3000/upload
4. Click Google, Microsoft, or LinkedIn button
5. You should be redirected to the provider's login page
6. After successful authentication, you'll be redirected back
7. The form should be auto-filled with your name and email

---

## OAuth Flow Diagram

```
1. User clicks "Google" / "Microsoft" / "LinkedIn" button
   ↓
2. Frontend redirects to provider's OAuth consent screen
   ↓
3. User logs in with provider credentials
   ↓
4. Provider redirects to callback URL with authorization code
   ↓
5. Frontend receives code and sends to backend
   ↓
6. Backend exchanges code for access token
   ↓
7. Backend retrieves user info (name, email)
   ↓
8. Frontend stores user data in localStorage
   ↓
9. Form is auto-filled with user data
   ↓
10. User confirms and uploads resume
```

---

## Troubleshooting

### "Invalid redirect URI"
- Ensure redirect URL matches exactly in both your OAuth app settings and the code
- For development: `http://localhost:3000/auth/{provider}/callback`
- Check spelling and protocol (http:// vs https://)

### "Client ID not found"
- Make sure `.env` file exists in the correct directory
- Verify environment variables are loaded (restart server after creating .env)
- Use `REACT_APP_` prefix for frontend variables

### "Access Denied"
- Check that required API scopes are enabled:
  - Google: openid, email, profile
  - Microsoft: openid, email, profile
  - LinkedIn: r_basicprofile, r_emailaddress

### "Redirect URL mismatch"
- Create new credentials for localhost development
- Create separate credentials for production
- Never share secrets in code; use environment variables

---

## Security Notes

⚠️ **Important:**
- Never commit `.env` files to version control
- Keep client secrets private
- Use HTTPS in production
- Regenerate secrets if they're ever exposed
- Validate tokens on the backend before trusting user data

---

## File Structure

```
frontend/
├── .env                    # Add OAuth credentials here
├── .env.example           # Example configuration
└── src/
    ├── components/
    │   ├── Upload.jsx            # OAuth login buttons
    │   ├── GoogleCallback.jsx     # Google callback handler
    │   ├── MicrosoftCallback.jsx  # Microsoft callback handler
    │   └── LinkedInCallback.jsx   # LinkedIn callback handler
    └── App.jsx                    # Routes for callbacks

backend/
├── .env                    # Add OAuth secrets here
├── .env.example           # Example configuration
├── server.js              # Updated with auth routes
└── routes/
    └── auth.js            # OAuth token exchange handlers
```

---

## What Happens After Login

After successful OAuth authentication:

1. User data (name, email) is stored in browser localStorage
2. Form fields are automatically populated
3. User can immediately proceed to upload resume
4. Session data is cleared after form submission or page navigation
5. Next upload requires fresh authentication or manual entry

---

## Support

For issues with OAuth setup, refer to each provider's documentation:
- [Google OAuth 2.0 Documentation](https://developers.google.com/identity/protocols/oauth2)
- [Microsoft OAuth 2.0 Documentation](https://docs.microsoft.com/en-us/graph/auth-v2-user)
- [LinkedIn OAuth 2.0 Documentation](https://docs.microsoft.com/en-us/linkedin/shared/authentication/authentication)

---

**Last Updated:** March 2026
