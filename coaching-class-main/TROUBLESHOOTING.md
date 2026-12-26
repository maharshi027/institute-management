# 🔧 Email Service - Troubleshooting & Best Practices

## Troubleshooting Guide

### Issue: "Failed to authenticate user" or "Invalid login credentials"

**Causes:**

- Wrong email or password
- Using regular Gmail password instead of App Password
- Two-factor authentication not enabled

**Solutions:**

For Gmail users:

```bash
1. Go to https://myaccount.google.com/security
2. Enable 2-Step Verification
3. Go to https://myaccount.google.com/apppasswords
4. Select "Mail" and "Windows Computer"
5. Copy the 16-character password
6. Update EMAIL_PASSWORD in .env with this password
```

For Outlook/Other providers:

```bash
1. Use your actual email and password
2. Make sure account allows "Less secure apps"
3. Check if server settings need updating
```

---

### Issue: "connect ECONNREFUSED" or "Server not running"

**Causes:**

- Backend server not started
- Wrong port number
- Port already in use

**Solutions:**

Check if server is running:

```bash
# Terminal 1: Start server
npm run server:dev

# Terminal 2: Test health endpoint
curl http://localhost:3000/api/health
# Should return: {"status":"Server is running"}
```

If port 3000 is already in use:

```bash
# Change port in .env
PORT=3001 npm run server:dev

# Or kill process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

---

### Issue: Email form submission with no response

**Causes:**

- CORS error
- API endpoint not found
- Network issue
- Missing environment variables

**Solutions:**

Check browser console for errors:

```bash
1. Open browser DevTools (F12)
2. Go to Console tab
3. Submit form
4. Look for error messages
```

Check server logs:

```bash
Look in terminal where server is running
Should see request logs and any errors
```

Verify API endpoint:

```bash
curl -X POST http://localhost:3000/api/send-admission-inquiry \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","phone":"1234567890","batch":"Class 11th","message":"Test"}'
```

---

### Issue: "Failed to send inquiry" but no specific error

**Causes:**

- Invalid email credentials
- Email service rejected the connection
- Missing .env variables

**Solutions:**

1. Check all .env variables are set:

```bash
# .env should have:
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=admissions@dineshchemistry.in
EMAIL_TO=admissions@dineshchemistry.in
VITE_API_URL=http://localhost:3000
```

2. Restart server after changing .env:

```bash
# Kill current server process
# Re-run: npm run server:dev
```

3. Check email service status:

```bash
# Server logs should show:
# ✅ Email service is ready
# or
# ❌ Email service error: [error message]
```

---

### Issue: Emails going to spam/junk folder

**Causes:**

- Gmail/Outlook thinks email is spam
- Email sender not verified
- HTML formatting issues

**Solutions:**

1. Whitelist sender in Gmail/Outlook
2. Use professional email domain (not personal Gmail in production)
3. Add verification records (SPF, DKIM)
4. Consider professional service for production:
   - SendGrid
   - AWS SES
   - Mailgun
   - Brevo

---

### Issue: "VITE_API_URL is not set"

**Causes:**

- .env file not in root directory
- VITE_API_URL not defined
- Vite dev server restarted without .env

**Solutions:**

```bash
1. Ensure .env in root directory (not in src/)
2. Add: VITE_API_URL=http://localhost:3000
3. Restart Vite dev server: npm run dev
4. Verify in browser console:
   console.log(import.meta.env.VITE_API_URL)
```

---

## Best Practices

### 1. **Security**

✅ DO:

- Use App Passwords for Gmail (not regular passwords)
- Keep .env files out of Git
- Use environment variables for all credentials
- Enable 2FA on email accounts
- Validate all form inputs on server side

❌ DON'T:

- Hardcode email/password in code
- Commit .env to repository
- Use personal Gmail for production
- Log sensitive information
- Trust only client-side validation

---

### 2. **Email Configuration**

✅ DO:

- Use professional email service in production
- Set up SPF, DKIM, DMARC records
- Use HTML templates for better formatting
- Include unsubscribe links for bulk emails
- Test with multiple email providers

❌ DON'T:

- Use Gmail for high-volume production
- Send emails too frequently
- Use expired App Passwords
- Change email credentials often without backup

---

### 3. **Development**

✅ DO:

- Test with real email addresses
- Check both inbox and spam folder
- Monitor server logs during testing
- Use separate test email accounts
- Keep .env.example updated

❌ DON'T:

- Test with invalid emails
- Ignore CORS errors
- Skip error handling
- Use production credentials for development
- Commit temporary test code

---

### 4. **Error Handling**

✅ DO:

- Show user-friendly error messages
- Log errors on server for debugging
- Provide fallback options
- Validate form data before sending
- Handle network timeouts

❌ DON'T:

- Display technical error details to users
- Ignore validation errors
- Send duplicate emails on retry
- Expose email configuration in errors
- Leave errors unhandled

---

## Performance Tips

### 1. **Reduce Email Size**

```javascript
// Use plain text for simple emails
// Use optimized HTML for complex emails
// Compress images if attached
```

### 2. **Async Processing**

```javascript
// Current setup: Synchronous (OK for < 100 emails/day)
// For more volume: Use job queue (Bull, RabbitMQ)
```

### 3. **Rate Limiting**

```bash
# Add rate limiting to prevent abuse:
npm install express-rate-limit

# Limit: 5 form submissions per IP per 15 minutes
```

### 4. **Caching**

```javascript
// Cache form HTML on client
// Cache validation rules
// Don't cache emails (always send fresh)
```

---

## Monitoring & Debugging

### 1. **Server Logging**

```javascript
// Current setup logs:
// - Email service ready/error
// - API request received
// - Email sent response
// - Errors with stack traces
```

### 2. **Email Logs**

```bash
# Check all email attempts in server logs
# Monitor success rate
# Track delivery failures
```

### 3. **Browser DevTools**

```bash
1. Open DevTools (F12)
2. Network tab: Monitor API calls
3. Console tab: Check for errors
4. Application tab: Verify environment variables
```

---

## Common Configuration Issues

### Gmail Two-Factor Auth Problems

```bash
Issue: "Less secure apps" option disappeared

Solution:
1. Disable 2FA temporarily
2. Or use App Passwords:
   - https://myaccount.google.com/apppasswords
   - Select Mail + Windows Computer
   - Use generated password
```

### Nodemailer Authentication

```bash
Issue: Works locally but not in production

Solution:
1. Check .env variables in production environment
2. Set environment variables in hosting platform
3. Ensure email service allows connections from server IP
4. Check firewall/network settings
```

### CORS Issues

```bash
Issue: "No 'Access-Control-Allow-Origin' header"

Solution:
Already configured in server.js:
app.use(cors());

If still issues:
1. Check frontend URL matches VITE_API_URL
2. Ensure server is running
3. Clear browser cache
```

---

## Testing Checklist

- [ ] Server starts without errors
- [ ] Environment variables loaded correctly
- [ ] Email service shows "Ready"
- [ ] Form submits without CORS errors
- [ ] Admin receives email with correct data
- [ ] Student receives confirmation email
- [ ] Form clears after successful submission
- [ ] Error message shows on invalid email
- [ ] Loading state displays while sending
- [ ] Success toast appears
- [ ] Emails don't go to spam

---

## Production Checklist

Before deploying to production:

- [ ] All .env variables configured
- [ ] Email service tested with production account
- [ ] HTTPS enforced (required for production)
- [ ] Rate limiting implemented
- [ ] Error logging configured
- [ ] Monitoring/alerts set up
- [ ] Backup email configuration
- [ ] Tested on multiple email providers
- [ ] Form validation robust
- [ ] Load testing completed
- [ ] Security audit done

---

## Need More Help?

### Documentation

- [EMAIL_SETUP.md](./EMAIL_SETUP.md) - Complete setup guide
- [QUICK_START.md](./QUICK_START.md) - Getting started
- [Nodemailer Docs](https://nodemailer.com/)

### Resources

- [Gmail App Passwords](https://support.google.com/accounts/answer/185833)
- [Express.js Guide](https://expressjs.com/)
- [Vite Documentation](https://vitejs.dev/)

### Tools

- Test API: [Postman](https://www.postman.com/)
- Email testing: [Mailtrap](https://mailtrap.io/)
- Debug: Browser DevTools, Server logs

---

Last updated: 2024
