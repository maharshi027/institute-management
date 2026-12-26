# ✅ Setup Verification Checklist

Use this checklist to verify your email feature setup is complete and working.

---

## 📦 Installation Verification

- [ ] Node.js v18+ installed → Run: `node --version`
- [ ] npm working → Run: `npm --version`
- [ ] Root dependencies installed → `node_modules` folder exists
- [ ] Server dependencies installed → `server/node_modules` folder exists
- [ ] No installation errors in console

**Troubleshooting:**

- If missing: Run `npm install` then `cd server && npm install && cd ..`

---

## 📄 Configuration Files Verification

### Root Directory Files

- [ ] `.env` file exists
- [ ] `.env.example` file exists
- [ ] `.gitignore` updated (contains `.env`)
- [ ] `package.json` updated (has `dev:all` script)
- [ ] `package.json` has `axios` in dependencies
- [ ] `package.json` has `concurrently` in devDependencies

### Server Directory Files

- [ ] `server/server.js` exists
- [ ] `server/package.json` exists
- [ ] `server/README.md` exists

### Documentation Files

- [ ] `EMAIL_SETUP.md` exists
- [ ] `QUICK_START.md` exists
- [ ] `TROUBLESHOOTING.md` exists
- [ ] `IMPLEMENTATION_SUMMARY.md` exists
- [ ] `QUICK_REFERENCE.md` exists

**Troubleshooting:**

- Check using: `ls -la` (Mac/Linux) or `dir` (Windows)

---

## ⚙️ Environment Configuration Verification

### .env File Content

- [ ] File created: `.env` (in root, not in src/)
- [ ] Has `EMAIL_USER` → Should be valid email
- [ ] Has `EMAIL_PASSWORD` → Should be App Password (16 chars)
- [ ] Has `EMAIL_FROM` → admissions@dineshchemistry.in (or your email)
- [ ] Has `EMAIL_TO` → admissions@dineshchemistry.in (or your email)
- [ ] Has `VITE_API_URL` → http://localhost:3000

### .env File Security

- [ ] `.env` is in `.gitignore`
- [ ] `.env` is NOT committed to Git
- [ ] `.env.example` shows format (without credentials)

**Verification:**

```bash
# Check .env exists
cat .env  (Mac/Linux) OR type .env (Windows)

# Check gitignore
cat .gitignore | grep ".env"
```

---

## 🔐 Gmail Setup Verification (if using Gmail)

- [ ] Google Account has 2-Step Verification enabled
  - Visit: https://myaccount.google.com/security
- [ ] Gmail App Password generated
  - Visit: https://myaccount.google.com/apppasswords
  - Selected: "Mail" and "Windows Computer"
  - Generated 16-character password ✓
- [ ] EMAIL_PASSWORD in .env = Generated App Password
- [ ] EMAIL_USER in .env = Gmail address

**Verification:**

```bash
# Try authentication
curl -X GET smtp://your-email@gmail.com:your-app-password@smtp.gmail.com
```

---

## 📝 Code Updates Verification

### ContactSection Component Updated

- [ ] File: `src/components/landing/ContactSection.tsx`
- [ ] Has `import axios from "axios"` ✓
- [ ] Has `import { useToast } from "@/hooks/use-toast"` ✓
- [ ] Has `const { toast } = useToast()` ✓
- [ ] `handleSubmit` makes API call (not mailto)
- [ ] Button shows loading spinner while sending
- [ ] Form clears after successful submission
- [ ] Error toast appears on failure

**Verification:**

```bash
# Check the file
grep "axios" src/components/landing/ContactSection.tsx
grep "useToast" src/components/landing/ContactSection.tsx
```

### package.json Scripts Added

- [ ] Script: `"dev:all": "concurrently \"npm run server:dev\" \"npm run dev\""`
- [ ] Script: `"server:dev": "cd server && npm run dev"`
- [ ] Script: `"server:start": "cd server && npm start"`

**Verification:**

```bash
npm run dev:all  # Should start both servers
```

---

## 🖥️ Server Verification

### Server Files

- [ ] `server/server.js` configured correctly
- [ ] Uses Express.js
- [ ] Uses Nodemailer
- [ ] Includes CORS support
- [ ] Has POST `/api/send-admission-inquiry` endpoint
- [ ] Has GET `/api/health` endpoint

### Server Dependencies

- [ ] `express` ✓
- [ ] `cors` ✓
- [ ] `nodemailer` ✓
- [ ] `dotenv` ✓

**Verification:**

```bash
cd server
npm list         # Shows all dependencies
cd ..
```

---

## 🚀 Running Verification

### Start Services

- [ ] `npm run dev:all` starts without errors
- [ ] Server output shows: "✅ Email service is ready"
- [ ] Server shows: "🚀 Server running on http://localhost:3000"
- [ ] Frontend shows: "VITE... ready in X ms"

### Service Connectivity

- [ ] Frontend available at http://localhost:8080
- [ ] Backend responds to: http://localhost:3000/api/health
- [ ] No CORS errors in browser console

**Verification:**

```bash
# Terminal 1
npm run dev:all

# Terminal 2 (while servers running)
curl http://localhost:3000/api/health
# Should return: {"status":"Server is running"}
```

---

## 🧪 Functional Testing

### Contact Form Basic

- [ ] Form visible on website
- [ ] All input fields present (Name, Email, Phone, Batch, Message)
- [ ] Batch dropdown has 4 options
- [ ] Submit button visible

### Contact Form Submission

- [ ] Can fill all fields without errors
- [ ] Can select batch option
- [ ] Submit button is clickable
- [ ] Shows loading spinner while submitting
- [ ] No console errors while submitting

**Verification:**

1. Open http://localhost:8080
2. Scroll to contact form
3. Fill in test data
4. Click submit
5. Check browser console (F12)

### Email Sending

- [ ] Form submission successful (no error)
- [ ] Success toast appears with message
- [ ] Form clears after submission
- [ ] No errors in server log

**Verification:**

1. Fill form with:
   - Name: Test
   - Email: test@test.com
   - Phone: 1234567890
   - Batch: Class 11th
   - Message: Test message
2. Submit
3. Check for success notification

### Email Receipt

- [ ] Admin receives inquiry email
  - Check EMAIL_TO address
  - Contains student's information
- [ ] Student receives confirmation email
  - Check student's email address (from form)
  - Contains confirmation and contact info

**Verification:**

1. Submit form with test data
2. Wait 5 seconds
3. Check inbox of EMAIL_TO address
4. Check inbox of student's email address
5. Both should have emails within 10 seconds

---

## 🔍 Browser Developer Tools Check

### Console Tab

- [ ] No red error messages
- [ ] No warnings about unresolved modules
- [ ] Shows: "Email service is ready" or similar

### Network Tab

- [ ] POST request to `/api/send-admission-inquiry` shows 200 status
- [ ] Request body contains form data
- [ ] Response shows `{"success":true,...}`

### Application Tab

- [ ] Can see environment variables
- [ ] `VITE_API_URL` is visible

**Verification:**

1. Open browser DevTools (F12)
2. Click Network tab
3. Submit form
4. Look for POST request to `/api/send-admission-inquiry`
5. Check status should be 200

---

## 📊 Server Console Check

When running `npm run dev:all`, server console should show:

```
✅ Email service is ready
🚀 Server running on http://localhost:3000
📧 Email endpoint: POST http://localhost:3000/api/send-admission-inquiry
[POST] /api/send-admission-inquiry - 200 OK
```

**Troubleshooting:**

- If shows "## Email service error: ..." → Check EMAIL_USER/PASSWORD
- If shows "Error: ENOENT: no such file or directory, open '.env'" → Create .env file

---

## 🐛 Error Verification

### If Getting Errors, Check:

#### "Failed to authenticate user"

- [ ] EMAIL_USER is correct
- [ ] EMAIL_PASSWORD is correct (use App Password for Gmail)
- [ ] 2FA enabled on Gmail (if using Gmail)
- [ ] Restart server after changing .env

#### "connect ECONNREFUSED"

- [ ] Server is running (`npm run server:dev`)
- [ ] Server is on port 3000
- [ ] Port 3000 is not blocked

#### "CORS error"

- [ ] Server is running
- [ ] URL is http://localhost:3000 (not https)
- [ ] Frontend communicating to correct port

#### "No emails received"

- [ ] Check spam/junk folder
- [ ] Wait at least 30 seconds after submission
- [ ] Check both EMAIL_TO and student email
- [ ] Check server logs for errors

---

## 🎯 Final Verification Steps

### Complete Flow Test

1. [ ] Start servers: `npm run dev:all`
2. [ ] Open http://localhost:8080
3. [ ] Navigate to contact section
4. [ ] Fill form with:
   ```
   Name: Test User
   Email: your-test-email@example.com
   Phone: +91 9876543210
   Batch: Class 11th
   Message: This is a test message
   ```
5. [ ] Click "Send Message for Admission"
6. [ ] Verify:
   - [ ] Loading spinner appears
   - [ ] Success toast notification appears
   - [ ] Form clears
   - [ ] No console errors
7. [ ] Check your test email inbox
8. [ ] Verify 2 emails received:
   - [ ] Admin notification at EMAIL_TO
   - [ ] Student confirmation at your-test-email@example.com
9. [ ] Read both emails for correct content

---

## ✨ Success Confirmation

All checks passed? You should see:

✅ Email service configured and running
✅ Contact form submits without errors
✅ Admin receives inquiry notification
✅ Student receives confirmation
✅ Loading states work properly
✅ Toast notifications appear
✅ Form clears after submission
✅ No console errors
✅ All documentation files present

---

## 🚀 Ready for Production

Before deploying to production, also verify:

- [ ] Updated README.md with email setup
- [ ] Created EMAIL_SETUP.md for users
- [ ] Tested with multiple email providers
- [ ] Error logging configured
- [ ] Rate limiting considered
- [ ] Security audit completed
- [ ] Production email credentials ready
- [ ] Backup email service configured
- [ ] Load testing done (optional)
- [ ] Monitoring set up

---

## 📋 Quick Status

Run this command to see quick status:

```bash
# Check if .env exists
test -f .env && echo "✅ .env exists" || echo "❌ .env missing"

# Check if server files exist
test -f server/server.js && echo "✅ server.js exists" || echo "❌ server.js missing"

# Check if dependencies installed
test -d node_modules && echo "✅ root dependencies" || echo "❌ root deps missing"
test -d server/node_modules && echo "✅ server dependencies" || echo "❌ server deps missing"
```

---

## 📞 Support

If verification fails at any step:

1. **Check relevant documentation:**
   - QUICK_START.md (fastest)
   - TROUBLESHOOTING.md (problems)
   - EMAIL_SETUP.md (detailed)
   - QUICK_REFERENCE.md (general help)

2. **Verify exact error message:**
   - Server console
   - Browser console (F12)
   - Network inspector

3. **Re-read troubleshooting section** for that error

---

## ✅ Checkoff

- [ ] Completed all sections above
- [ ] All items checked
- [ ] No errors encountered
- [ ] System ready to use
- [ ] Ready to deploy

**Setup Complete!** 🎉

Next: Try sending a test inquiry through the contact form.
