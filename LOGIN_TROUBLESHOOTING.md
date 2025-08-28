# Login Troubleshooting Guide

## 🚨 **"Login failed" Error - Quick Fixes**

### **Step 1: Check if Backend is Running**
1. Open a new terminal
2. Navigate to backend: `cd alumniconnect/backend`
3. Start the server: `npm start`
4. You should see: "Server running on port 5000" and "Connected to MongoDB"

### **Step 2: Check if Frontend is Running**
1. Open another terminal
2. Navigate to frontend: `cd alumniconnect/frontend`
3. Start the frontend: `npm start`
4. You should see: "Local: http://localhost:3000"

### **Step 3: Test Backend Connection**
1. Open your browser
2. Go to: `http://localhost:5000/api/test`
3. You should see: `{"message":"Backend server is running!","timestamp":"..."}`

### **Step 4: Check MongoDB**
- Make sure MongoDB is installed and running
- On Windows: Check if MongoDB service is running
- On Mac/Linux: `sudo systemctl status mongod`

### **Step 5: Use the Debug Tool**
1. Go to the login page
2. Look for the "Login Debugger" box (bottom-left)
3. Click "Test Backend Connection"
4. Click "Test Login Endpoint"
5. Check the results and browser console

## 🔧 **Common Issues & Solutions**

### **Issue: "Cannot connect to server"**
- **Solution**: Backend server not running
- **Fix**: Start backend with `npm start`

### **Issue: "Login endpoint not found"**
- **Solution**: Backend routes not loaded
- **Fix**: Check backend console for errors

### **Issue: "MongoDB connection error"**
- **Solution**: Database not accessible
- **Fix**: Start MongoDB service

### **Issue: "Network error"**
- **Solution**: Frontend can't reach backend
- **Fix**: Check if both servers are on correct ports

## 📱 **Testing Steps**

1. **Test with existing user:**
   - Email: `eniyas.23cse@kongu.edu`
   - Password: (your actual password)

2. **Test with new user:**
   - Go to `/register` page
   - Create a new account
   - Try logging in with new credentials

3. **Check browser console:**
   - Press F12 → Console tab
   - Look for error messages
   - Check network requests

## 🆘 **Still Not Working?**

1. **Clear browser cache and cookies**
2. **Restart both servers**
3. **Check if ports 3000 and 5000 are free**
4. **Verify MongoDB connection string in backend**

## 📞 **Debug Information**

When reporting issues, include:
- Browser console errors
- Backend terminal output
- Frontend terminal output
- Debug tool results
- Steps to reproduce

---

**Quick Test Commands:**
```bash
# Test backend
curl http://localhost:5000/api/test

# Test frontend
curl http://localhost:3000

# Check MongoDB
mongo --eval "db.runCommand('ping')"
```

