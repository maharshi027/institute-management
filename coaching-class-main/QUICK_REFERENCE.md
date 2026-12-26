# 🗺️ Email Feature - Quick Reference Card

## File Structure

```
coaching-class/
├── 📄 .env (YOUR CREDENTIALS - Git-ignored)
├── .env.example (Template)
├── 📄 EMAIL_SETUP.md (Complete guide)
├── 📄 QUICK_START.md (5-min setup) ← START HERE
├── 📄 TROUBLESHOOTING.md (Issues)
├── 📄 IMPLEMENTATION_SUMMARY.md (What's done)
├── README.md (Updated)
│
├── 📂 server/
│   ├── server.js (API endpoint)
│   ├── package.json (Dependencies)
│   └── README.md (API docs)
│
├── 📂 src/
│   └── components/landing/
│       └── ContactSection.tsx (Updated form)
│
└── package.json (Updated with scripts)
```

---

## 🚀 Running the App

### Terminal Commands

| Goal                    | Command              |
| ----------------------- | -------------------- |
| **Everything together** | `npm run dev:all`    |
| **Server only**         | `npm run server:dev` |
| **Frontend only**       | `npm run dev`        |
| **Build**               | `npm run build`      |

### Ports

- **Frontend:** http://localhost:8080
- **Backend API:** http://localhost:3000

---

## ⚙️ Configuration Checklist

```bash
✅ Create .env file
   EMAIL_USER = your-email@gmail.com
   EMAIL_PASSWORD = your-app-password (Gmail App Password)
   EMAIL_FROM = admissions@dineshchemistry.in
   EMAIL_TO = admissions@dineshchemistry.in
   VITE_API_URL = http://localhost:3000

✅ Install dependencies
   npm install
   cd server && npm install && cd ..

✅ Start servers
   npm run dev:all

✅ Test contact form
   Fill form → Submit → Check emails
```

---

## 🎯 Key Files Quick Guide

| File                                        | Contains               | Edit?                               |
| ------------------------------------------- | ---------------------- | ----------------------------------- |
| `.env`                                      | Your email credentials | ✏️ YES - Fill with your credentials |
| `.env.example`                              | Template format        | ❌ NO - Reference only              |
| `server/server.js`                          | Email API logic        | ❓ Advanced users                   |
| `src/components/landing/ContactSection.tsx` | Contact form           | ❓ If customizing UI                |
| `package.json`                              | Dependencies           | ❌ NO - Already configured          |

---

## 📨 How It Works (Simple)

```
User Form
   ↓
API Call (axios)
   ↓
Backend Server
   ↓
Nodemailer
   ↓
Two Emails:
  • Admin gets inquiry
  • Student gets confirmation
```

---

## 🔧 Email Setup (For Gmail)

### 1. Enable 2FA

Visit: https://myaccount.google.com/security
→ Enable 2-Step Verification

### 2. Get App Password

Visit: https://myaccount.google.com/apppasswords
→ Select "Mail" and "Windows Computer"
→ Copy 16-character password

### 3. Add to .env

```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=xxxx xxxx xxxx xxxx
```

### 4. Done! ✅

---

## 🆘 Quick Fixes

| Problem                  | Solution                                      |
| ------------------------ | --------------------------------------------- |
| "Failed to authenticate" | Use Gmail App Password, not regular password  |
| "Port 3000 in use"       | Kill process: `netstat -ano \| findstr :3000` |
| "ECONNREFUSED"           | Start server: `npm run server:dev`            |
| "No emails received"     | Check EMAIL_USER/PASSWORD, restart server     |
| "CORS error"             | Server must be running on port 3000           |
| "Form won't submit"      | Open console (F12), check for errors          |

---

## 📝 First Time Setup (Steps)

### Step 1: Prepare (2 min)

```bash
# Make sure Node.js installed
node --version  # Should be v18+

# Check npm works
npm --version
```

### Step 2: Install (2 min)

```bash
npm install
cd server && npm install && cd ..
```

### Step 3: Configure (3 min)

```bash
# Create .env in root directory
# Add your email credentials (see email setup above)
```

### Step 4: Run (1 min)

```bash
npm run dev:all
# Should see both servers starting
```

### Step 5: Test (2 min)

```bash
# Open http://localhost:8080
# Fill contact form
# Click Submit
# Check your emails
```

**Total time: ~10 minutes** ⏱️

---

## 📊 Environment Variables Explained

```bash
EMAIL_USER
  ├─ Your Gmail/email address
  └─ Example: your-email@gmail.com

EMAIL_PASSWORD
  ├─ Gmail App Password (16 chars, with spaces)
  ├─ NOT your regular Gmail password
  └─ Get from: https://myaccount.google.com/apppasswords

EMAIL_FROM
  ├─ Display name in emails sent
  └─ Example: admissions@dineshchemistry.in

EMAIL_TO
  ├─ Where admin receives inquiries
  └─ Example: admissions@dineshchemistry.in

VITE_API_URL
  ├─ Backend API address for frontend
  ├─ Dev: http://localhost:3000
  └─ Prod: https://your-api-domain.com
```

---

## 🔐 Security Reminders

| ✅ DO                   | ❌ DON'T              |
| ----------------------- | --------------------- |
| Use App Passwords       | Use regular passwords |
| Keep .env in .gitignore | Commit .env to Git    |
| Use secrets in hosting  | Hardcode credentials  |
| Validate on server      | Trust client only     |
| Log errors carefully    | Log sensitive data    |

---

## 📱 API Reference Quick

### Endpoint

```
POST http://localhost:3000/api/send-admission-inquiry
```

### Request Body

```json
{
  "name": "Student Name",
  "email": "student@example.com",
  "phone": "+91 1234567890",
  "batch": "Class 11th",
  "message": "I want to join"
}
```

### Success Response

```json
{
  "success": true,
  "message": "Admission inquiry sent successfully!"
}
```

### Error Response

```json
{
  "success": false,
  "message": "Failed to send inquiry"
}
```

---

## 🎓 Learning Resources

### For This Project

- `EMAIL_SETUP.md` - 60+ page complete guide
- `QUICK_START.md` - Getting started fast
- `TROUBLESHOOTING.md` - Common issues

### External Resources

- [Nodemailer Docs](https://nodemailer.com/)
- [Gmail App Passwords](https://support.google.com/accounts/answer/185833)
- [Express.js](https://expressjs.com/)
- [Vite Documentation](https://vitejs.dev/)

---

## ✅ Testing Checklist

- [ ] Docker Desktop/VM not required
- [ ] Node.js v18+ installed
- [ ] npm install completed
- [ ] .env created with credentials
- [ ] `npm run dev:all` runs without error
- [ ] Frontend loads on http://localhost:8080
- [ ] Backend responds on http://localhost:3000/api/health
- [ ] Form visible and fillable
- [ ] Submit button works
- [ ] Success message appears
- [ ] Admin email received
- [ ] Student confirmation email received

---

## 🚀 Ready to Deploy?

### Development ✅

```bash
npm run dev:all
# Everything runs locally
```

### Production 🔜

```
1. Deploy backend to server/hosting
2. Update VITE_API_URL to production URL
3. Add production email credentials to hosting
4. Deploy frontend
5. Test emails in production
6. Monitor error logs
```

---

## 💬 Support Channels

| Issue             | Check                                  |
| ----------------- | -------------------------------------- |
| Setup stuck       | See QUICK_START.md (first 5 min guide) |
| Email not working | See TROUBLESHOOTING.md (common fixes)  |
| Want details      | See EMAIL_SETUP.md (complete guide)    |
| API questions     | See server/README.md (API docs)        |
| Need overview     | See IMPLEMENTATION_SUMMARY.md          |

---

## 🎉 Success Indicators

When everything works:

- ✅ Form submits without errors
- ✅ Loading spinner appears briefly
- ✅ Success toast notification shows
- ✅ Form clears after submission
- ✅ Admin receives email with inquiry
- ✅ Student receives confirmation email
- ✅ Server logs show successful submission

---

## 🆘 Emergency Quick Fixes

**Nothing works?**

1. Check .env exists in root directory
2. Verify EMAIL_USER and EMAIL_PASSWORD
3. Kill and restart: `npm run dev:all`
4. Check browser console for errors (F12)
5. Check server console for errors
6. Read TROUBLESHOOTING.md

**Still stuck?**

1. Review EMAIL_SETUP.md completely
2. Check all .env variables match template
3. Verify Gmail App Password is correct
4. Test each service separately

---

## 📋 Bookmark This

```
Quick Reference: This file (you are here ✓)
Fast Setup: QUICK_START.md (5 minutes)
Help: TROUBLESHOOTING.md (when stuck)
Details: EMAIL_SETUP.md (complete guide)
API Docs: server/README.md (backend details)
```

---

**Last updated:** 2024
**Status:** ✅ Ready to use
**Maintenance:** Regular email service checks recommended
