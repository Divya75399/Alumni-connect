# Navigation Troubleshooting Guide

If you're experiencing navigation issues in your React app, follow these steps to diagnose and fix the problem.

## Common Issues and Solutions

### 1. Buttons Not Responding to Clicks

**Symptoms:**
- Clicking buttons doesn't navigate to new pages
- No console errors
- Page stays on the same route

**Solutions:**
- Check if the button has an `onClick` handler
- Ensure the `useNavigate` hook is properly imported and used
- Verify that the route exists in your `App.js`

**Example Fix:**
```jsx
import { useNavigate } from 'react-router-dom';

const MyComponent = () => {
  const navigate = useNavigate();
  
  const handleClick = () => {
    navigate('/dashboard');
  };
  
  return (
    <button onClick={handleClick}>
      Go to Dashboard
    </button>
  );
};
```

### 2. Authentication Blocking Navigation

**Symptoms:**
- Navigation works for public routes but not protected routes
- Users get stuck on login page
- Infinite redirects

**Solutions:**
- Check the `ProtectedRoute` component logic
- Verify authentication state in `AuthContext`
- Ensure proper loading states

**Debug Steps:**
1. Open browser console (F12)
2. Check for authentication-related errors
3. Verify token storage in localStorage
4. Check network requests to `/api/auth/me`

### 3. Route Not Found (404)

**Symptoms:**
- Getting 404 errors when navigating
- Routes defined but not accessible

**Solutions:**
- Verify route is properly defined in `App.js`
- Check for typos in route paths
- Ensure route components are properly imported

### 4. Navigation Stuck on Loading

**Symptoms:**
- Page shows loading spinner indefinitely
- Navigation buttons are disabled

**Solutions:**
- Check if `isLoading` state is stuck as `true`
- Verify API calls are completing
- Check for errors in authentication flow

## Debug Tools

### 1. Navigation Debugger

A debug component has been added to help troubleshoot navigation issues:

- Look for the 🐛 button in the bottom-right corner
- Click it to open the navigation debugger
- Check current authentication state
- Test navigation to different routes
- View navigation history

### 2. Console Logging

Navigation attempts are logged to the console:

```javascript
// Look for these logs in the console:
Navigation attempt: { from: "/", to: "/dashboard", isAuthenticated: true, isLoading: false }
Navigation successful to: /dashboard
```

### 3. Test Navigation Page

Visit `/test-navigation` to test all navigation methods:

- Test direct navigation using `useNavigate`
- Test custom navigation using `useNavigation` hook
- View current authentication state
- Debug navigation issues

## Quick Fixes

### 1. Clear Browser Cache
```bash
# Clear localStorage
localStorage.clear()

# Clear sessionStorage
sessionStorage.clear()
```

### 2. Restart Development Server
```bash
# Stop the server (Ctrl+C)
# Then restart
npm start
```

### 3. Check Dependencies
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### 4. Verify React Router Version
```bash
npm list react-router-dom
# Should be version 6.x
```

## Common Code Patterns

### Proper Navigation Setup
```jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}
```

### Using Navigation Hook
```jsx
import { useNavigation } from '../hooks/useNavigation';

const MyComponent = () => {
  const { navigateTo } = useNavigation();
  
  const handleClick = () => {
    navigateTo('/dashboard');
  };
  
  return <button onClick={handleClick}>Dashboard</button>;
};
```

### Protected Routes
```jsx
import { ProtectedRoute } from '../components/auth/ProtectedRoute';

<Route 
  path="/dashboard" 
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  } 
/>
```

## Still Having Issues?

If the problem persists:

1. **Check the console** for error messages
2. **Use the NavigationDebugger** to identify the issue
3. **Test with the TestNavigation page** to isolate the problem
4. **Verify your backend API** is running and accessible
5. **Check network requests** in the browser's Network tab

## File Structure

```
src/
├── components/
│   ├── auth/
│   │   └── ProtectedRoute.js
│   ├── common/
│   │   └── NavigationButton.js
│   └── debug/
│       └── NavigationDebugger.js
├── hooks/
│   └── useNavigation.js
├── contexts/
│   └── AuthContext.js
└── pages/
    └── TestNavigation.js
```

## Support

If you continue to experience issues, please:

1. Check the browser console for errors
2. Use the NavigationDebugger to gather information
3. Test with the TestNavigation page
4. Provide specific error messages and steps to reproduce

