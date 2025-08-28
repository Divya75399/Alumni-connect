# Google OAuth Setup Guide

## 🔑 **Step 1: Create Google OAuth Credentials**

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable Google+ API and Google OAuth2 API
4. Go to "Credentials" → "Create Credentials" → "OAuth 2.0 Client IDs"
5. Choose "Web application"
6. Set authorized redirect URIs:
   - `http://localhost:3000/auth/google/callback` (for development)
   - `https://yourdomain.com/auth/google/callback` (for production)

## 📝 **Step 2: Update Environment Variables**

Add these to your `.env` file in the backend folder:

```env
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here
```

## 🚀 **Step 3: Update Frontend Configuration**

In `Login.js`, replace `YOUR_GOOGLE_CLIENT_ID` with your actual client ID:

```javascript
const clientId = '123456789-abcdefghijklmnop.apps.googleusercontent.com';
```

## ✅ **Step 4: Test Google Login**

1. Start your backend server: `npm start`
2. Start your frontend server: `npm start`
3. Go to login page
4. Click "Continue with Google"
5. Complete Google OAuth flow
6. You should be redirected to dashboard

## 🔧 **How It Works**

1. **User clicks Google button** → Opens Google OAuth popup
2. **User authorizes** → Google redirects to callback page
3. **Callback page** → Sends authorization code to parent window
4. **Frontend** → Sends code to backend `/api/auth/google`
5. **Backend** → Exchanges code for Google access token
6. **Backend** → Gets user info from Google
7. **Backend** → Creates/updates user and returns JWT token
8. **Frontend** → Stores token and redirects to dashboard

## 🆘 **Troubleshooting**

### **"Invalid redirect_uri" error**
- Check that redirect URI in Google Console matches exactly
- Include protocol (http:// or https://)
- Include port number for localhost

### **"Client ID not found" error**
- Verify GOOGLE_CLIENT_ID in .env file
- Restart backend server after updating .env

### **"Google authentication failed" error**
- Check browser console for detailed errors
- Verify Google APIs are enabled in Cloud Console
- Check that client secret is correct

## 📱 **Security Notes**

- Never expose client secret in frontend code
- Use environment variables for sensitive data
- Implement proper CSRF protection
- Validate redirect URIs on backend

## 🎯 **Next Steps**

After setup:
1. Test with your Google account
2. Customize user role assignment
3. Add profile picture handling
4. Implement logout functionality
5. Add error handling for edge cases

