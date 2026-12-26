# Email Service Setup Guide

## Overview

This project now includes an email service using **Nodemailer** to handle admission inquiries. When users submit the contact form, emails are automatically sent to both the admin and the student who submitted the inquiry.

## Files Created/Modified

### 1. **Server Files**

- `server/server.js` - Express server with email API endpoint
- `server/package.json` - Server dependencies

### 2. **Configuration Files**

- `.env` - Environment variables for email credentials (NOT pushed to GitHub)
- `.gitignore` - Updated to exclude .env file

### 3. **Client Updates**

- `src/components/landing/ContactSection.tsx` - Updated to use API instead of mailto
- `package.json` - Added axios and new npm scripts

## Setup Instructions

### Step 1: Install Dependencies

#### For Client (Root Directory)

```bash
npm install
```

#### For Server

```bash
cd server
npm install
cd ..
```

### Step 2: Configure Email Credentials

Edit the `.env` file in the root directory:

```env
# Email Configuration
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=admissions@dineshchemistry.in
EMAIL_TO=admissions@dineshchemistry.in

# Server Configuration
VITE_API_URL=http://localhost:3000
```

#### Getting Gmail Credentials:

1. **Enable 2-Factor Authentication** on your Gmail account:
   - Go to [Google Account Security](https://myaccount.google.com/security)
   - Enable 2-Step Verification

2. **Generate App Password**:
   - Go to [App Passwords](https://myaccount.google.com/apppasswords)
   - Select "Mail" and "Windows Computer"
   - Generate a password
   - Copy the generated 16-character password into `EMAIL_PASSWORD` in `.env`

3. **Set EMAIL_USER** to your Gmail address

#### For Other Email Providers:

- **Outlook**: Use your email and password
- **Custom SMTP**: Modify `server/server.js` line with `service` configuration

### Step 3: Run the Application

#### Option 1: Run Both Client and Server Together

```bash
npm run dev:all
```

#### Option 2: Run Separately (in two terminals)

Terminal 1 - Start Server:

```bash
npm run server:dev
```

Terminal 2 - Start Client:

```bash
npm run dev
```

### Step 4: Test the Email Feature

1. Open the contact form on the website
2. Fill in all fields:
   - Name
   - Email
   - Phone
   - Select a batch
   - Add a message
3. Click "Send Message for Admission"
4. You should see:
   - Success toast notification
   - Email received in your inbox
   - Confirmation email sent to the student

## Environment Variables Explained

```env
# The email account that will send the emails
EMAIL_USER=your-email@gmail.com

# The password or app password for the email account
EMAIL_PASSWORD=your-app-password

# The "From" address in the admin notification email
EMAIL_FROM=admissions@dineshchemistry.in

# The "To" address where admin notifications are sent
EMAIL_TO=admissions@dineshchemistry.in

# The API endpoint URL for the client to communicate with the server
VITE_API_URL=http://localhost:3000
```

## File Security

### Why .env is Not Pushed to GitHub

The `.env` file is automatically ignored by Git (see `.gitignore`) because it contains:

- Email credentials (username/password)
- Email addresses
- Sensitive configuration

**NEVER** commit `.env` to version control!

## Email Templates

The system sends two types of emails:

### 1. **Admin Notification Email**

Sent to: `EMAIL_TO`
Contains: Full inquiry details with formatted layout

### 2. **Student Confirmation Email**

Sent to: Student's email (from form)
Contains: Confirmation of inquiry receipt and contact information

## Troubleshooting

### Error: "Failed to authenticate user"

- Check that `EMAIL_USER` and `EMAIL_PASSWORD` are correct
- GMail users: Make sure you generated an App Password (not your regular password)
- Enable "Less secure app access" if using regular Gmail password (not recommended)

### Error: "connect ECONNREFUSED"

- Server is not running
- Start server with `npm run server:dev`
- Check that server is running on port 3000

### Error: "VITE_API_URL is not set"

- Add `VITE_API_URL=http://localhost:3000` to `.env`

### Emails not sending

- Check server console for error messages
- Verify email credentials in `.env`
- Ensure 2FA and App Password are set up correctly for Gmail

## Production Deployment

When deploying to production:

1. **Update environment variables** on your hosting platform:
   - Add `.env` variables to your hosting environment (Vercel, Netlify, Heroku, etc.)

2. **Update VITE_API_URL**:
   - Change to your production API URL (e.g., `https://api.yourdomain.com`)

3. **Email service**:
   - Consider using transactional email services like SendGrid, AWS SES, or Mailgun for better reliability

4. **Security**:
   - Always keep credentials in environment variables
   - Never hardcode sensitive information in code

## Additional Notes

- The form clears after successful submission
- Loading state is shown while email is being sent
- Toast notifications provide user feedback
- Both admin and student receive formatted HTML emails
- Server includes CORS support for cross-origin requests

## Support

For issues or questions about the email setup, refer to:

- [Nodemailer Documentation](https://nodemailer.com/)
- [Gmail App Passwords Guide](https://support.google.com/accounts/answer/185833)
- [Express Documentation](https://expressjs.com/)
