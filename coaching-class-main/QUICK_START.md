# 📧 Email Feature Setup - Quick Start Guide

## What's Been Added

✅ **Email Service Integration** - Nodemailer configured for sending admission inquiries
✅ **Express Backend** - API endpoint to handle form submissions
✅ **Environment Security** - .env file excluded from Git
✅ **Automatic Notifications** - Admin and student confirmation emails
✅ **Toast Notifications** - User feedback on success/error
✅ **Loading States** - Visual feedback while sending emails

## Files Created/Modified

### New Files:

- `server/server.js` - Express server with email API
- `server/package.json` - Server dependencies
- `.env` - Email configuration (git-ignored)
- `.env.example` - Template for environment variables
- `EMAIL_SETUP.md` - Detailed setup documentation
- `server/README.md` - Server documentation

### Modified Files:

- `.gitignore` - Added .env files
- `package.json` - Added axios, concurrently, dev scripts
- `src/components/landing/ContactSection.tsx` - Updated to use API
- `README.md` - Updated with email setup info

## Quick Setup (5 Minutes)

### Step 1: Install Dependencies

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..
```

### Step 2: Configure Email

Edit `.env` file with your email credentials:

```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=admissions@dineshchemistry.in
EMAIL_TO=admissions@dineshchemistry.in
VITE_API_URL=http://localhost:3000
```

**For Gmail:**

- Use an [App Password](https://myaccount.google.com/apppasswords)
- NOT your regular Gmail password

### Step 3: Run Everything

```bash
npm run dev:all
```

This starts both:

- Frontend on http://localhost:8080
- Backend on http://localhost:3000

## How It Works

```
User fills contact form
        ↓
Sends data to API endpoint (http://localhost:3000/api/send-admission-inquiry)
        ↓
Server validates data
        ↓
Nodemailer sends two emails:
  1. Admin notification email
  2. Student confirmation email
        ↓
User sees success/error toast notification
```

## Email Templates

### Admin Receives:

- Student's name, email, phone
- Selected batch
- Student's message
- Formatted HTML email

### Student Receives:

- Confirmation of inquiry receipt
- School contact information
- Batch information recap

## Environment Variables Explained

| Variable         | Purpose                             | Example                       |
| ---------------- | ----------------------------------- | ----------------------------- |
| `EMAIL_USER`     | Gmail account                       | your-email@gmail.com          |
| `EMAIL_PASSWORD` | App password (NOT regular password) | 16-char password              |
| `EMAIL_FROM`     | Display name in email               | admissions@dineshchemistry.in |
| `EMAIL_TO`       | Where admin gets emails             | admissions@dineshchemistry.in |
| `VITE_API_URL`   | API endpoint for frontend           | http://localhost:3000         |

## Common Issues & Solutions

### "Failed to authenticate user"

```
Solution: Check EMAIL_USER and EMAIL_PASSWORD in .env
For Gmail: Use App Password, not regular password
```

### "connect ECONNREFUSED"

```
Solution: Start the server first
Run: npm run dev:all (or npm run server:dev in one terminal)
```

### "Submit button doesn't send email"

```
Solution: Check browser console for errors
Ensure server is running on port 3000
Check .env has correct email credentials
```

### Emails going to spam

```
Solution: Gmail marks unfamiliar senders as spam
- Whitelist the email address in Gmail
- Consider using professional email service in production
```

## Production Deployment

When deploying to production:

1. **Add environment variables** to your hosting platform
   - Vercel / Netlify / Heroku dashboard environments
   - Never hardcode credentials

2. **Update VITE_API_URL** to production API URL
   - Example: `https://api.yourdomain.com`

3. **Update server** hosting configuration
   - Deploy `server/` folder separately or together
   - Set production ENV variables

4. **Email service** (Optional but recommended)
   - Consider SendGrid, AWS SES, or Mailgun instead of Gmail
   - Better reliability and deliverability

## File Structure

```
coaching-class/
├── server/
│   ├── server.js (Express API)
│   ├── package.json
│   └── README.md
├── src/
│   └── components/landing/
│       └── ContactSection.tsx (Updated form)
├── .env (Your credentials - don't commit!)
├── .env.example (Template)
├── .gitignore (Updated)
├── EMAIL_SETUP.md (Detailed guide)
└── README.md (Updated)
```

## Running Different Modes

### Development (Everything together)

```bash
npm run dev:all
```

### Development (Separate terminals)

```bash
# Terminal 1
npm run server:dev

# Terminal 2
npm run dev
```

### Production

```bash
npm run build
npm run server:start  # (deploy server separately)
```

## Next Steps

1. ✅ Set up .env with your email credentials
2. ✅ Run `npm install` in root and `server/` directories
3. ✅ Test with `npm run dev:all`
4. ✅ Fill and submit the contact form
5. ✅ Check your email inbox for notifications

## Important Security Notes

⚠️ **NEVER commit `.env` to GitHub** - It contains passwords!

- `.env` is automatically ignored by `.gitignore`
- Use `.env.example` as template
- Each team member gets their own `.env` file

## Getting Help

Detailed documentation:

- [EMAIL_SETUP.md](./EMAIL_SETUP.md) - Complete setup guide
- [server/README.md](./server/README.md) - API documentation
- [Nodemailer Docs](https://nodemailer.com/)
- [Gmail App Passwords](https://support.google.com/accounts/answer/185833)

## Testing Checklist

- [ ] Server starts without errors
- [ ] Frontend loads on http://localhost:8080
- [ ] Contact form appears
- [ ] Can fill out all form fields
- [ ] Submit button shows loading state
- [ ] Receives success toast notification
- [ ] Admin email received
- [ ] Student confirmation email received
- [ ] Form clears after successful submission

---

You're all set! Start with `npm run dev:all` and test the contact form. 🚀
