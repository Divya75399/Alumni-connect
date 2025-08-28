# Twitter OAuth Setup Guide

## 🔑 **Step 1: Create Twitter OAuth Credentials**

1. Go to [Twitter Developer Portal](https://developer.twitter.com/en/portal/dashboard)
2. Sign in with your Twitter account
3. Create a new app or select existing one
4. Go to "App Settings" → "Authentication settings"
5. Enable "OAuth 2.0"
6. Set App permissions to "Read" (or higher if needed)
7. Set Type of App to "Web App, Automated App or Bot"
8. Add Callback URLs:
   - `http://localhost:3000/auth/twitter/callback` (for development)
   - `https://yourdomain.com/auth/twitter/callback` (for production)
9. Save changes

## 📝 **Step 2: Get Your Credentials**

1. Go to "Keys and tokens" tab
2. Copy your **Client ID** (API Key)
3. Copy your **Client Secret** (API Secret Key)
4. **Important**: Keep these secure and never expose them in frontend code

## 🔧 **Step 3: Update Environment Variables**

Add these to your `.env` file in the backend folder:

```env
TWITTER_CLIENT_ID=your_twitter_client_id_here
TWITTER_CLIENT_SECRET=your_twitter_client_secret_here
```

## 🚀 **Step 4: Update Frontend Configuration**

In `Login.js`, replace `YOUR_TWITTER_CLIENT_ID` with your actual client ID:

```javascript
const clientId = 'your_actual_twitter_client_id_here';
```

## ✅ **Step 5: Test Twitter Login**

1. Start your backend server: `npm start`
2. Start your frontend server: `npm start`
3. Go to login page
4. Click "Continue with Twitter"
5. Complete Twitter OAuth flow
6. You should be redirected to dashboard

## 🔧 **How Twitter OAuth Works**

1. **User clicks Twitter button** → Opens Twitter OAuth popup
2. **User authorizes** → Twitter redirects to callback page
3. **Callback page** → Sends authorization code and state to parent window
4. **Frontend** → Sends code and code verifier to backend `/api/auth/twitter`
5. **Backend** → Exchanges code for Twitter access token
6. **Backend** → Gets user info from Twitter API
7. **Backend** → Creates/updates user and returns JWT token
8. **Frontend** → Stores token and redirects to dashboard

## 🔐 **Security Features**

- **PKCE (Proof Key for Code Exchange)** - Prevents authorization code interception
- **State parameter** - Prevents CSRF attacks
- **Secure token exchange** - Uses backend for sensitive operations
- **User verification** - Automatically verifies Twitter users

## 📱 **Twitter API Scopes**

The app requests these permissions:
- `tweet.read` - Read user's tweets
- `users.read` - Read user profile information
- `offline.access` - Get refresh tokens for long-term access

## 🆘 **Troubleshooting**

### **"Invalid redirect_uri" error**
- Check that callback URL in Twitter Developer Portal matches exactly
- Include protocol (http:// or https://)
- Include port number for localhost
- Make sure URL is added to allowed callback URLs

### **"Client ID not found" error**
- Verify TWITTER_CLIENT_ID in .env file
- Restart backend server after updating .env
- Check that you're using the correct API Key (not API Secret)

### **"Twitter authentication failed" error**
- Check browser console for detailed errors
- Verify Twitter app has OAuth 2.0 enabled
- Check that app permissions are set correctly
- Verify client secret is correct

### **"Invalid code verifier" error**
- This is a PKCE security feature
- Make sure the same code verifier is used for token exchange
- Check that localStorage is working properly

## 📋 **Required Twitter App Settings**

- **App permissions**: Read (minimum)
- **Type of App**: Web App, Automated App or Bot
- **Callback URLs**: Must match exactly
- **OAuth 2.0**: Must be enabled
- **App info**: Must be filled out completely

## 🔒 **Security Best Practices**

- Never expose client secret in frontend code
- Use environment variables for sensitive data
- Implement proper CSRF protection
- Validate redirect URIs on backend
- Use HTTPS in production
- Implement rate limiting
- Log authentication attempts

## 🎯 **Next Steps**

After setup:
1. Test with your Twitter account
2. Customize user role assignment
3. Add profile picture handling (Twitter provides profile images)
4. Implement logout functionality
5. Add error handling for edge cases
6. Consider adding Twitter-specific features (tweet sharing, etc.)

## 📚 **Twitter API Documentation**

- [Twitter OAuth 2.0 Guide](https://developer.twitter.com/en/docs/authentication/oauth-2-0)
- [Twitter API v2 Reference](https://developer.twitter.com/en/docs/api-reference-index)
- [Twitter Developer Portal](https://developer.twitter.com/en/portal/dashboard)

## ⚠️ **Important Notes**

- Twitter OAuth 2.0 is relatively new (replaced OAuth 1.0a)
- Some features may require additional app review
- Rate limits apply to API calls
- User email is not provided by Twitter (username@twitter.com is used)
- Profile images are available via separate API call if needed

