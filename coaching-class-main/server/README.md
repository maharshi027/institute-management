# Coaching Class API Server

Backend server for handling email inquiries using Express.js and Nodemailer.

## Features

- ✉️ Email sending via Nodemailer
- 🔒 Secure credential management with environment variables
- 📨 Automatic admin and student notifications
- 🎯 CORS enabled for frontend communication
- 🚀 Simple REST API endpoint

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Create a `.env` file in the root directory (not in the server folder):

```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=admissions@dineshchemistry.in
EMAIL_TO=admissions@dineshchemistry.in
```

### 3. Run Server

Development mode (with auto-reload):

```bash
npm run dev
```

Production mode:

```bash
npm start
```

Server will run on `http://localhost:3000`

## API Endpoints

### POST `/api/send-admission-inquiry`

Sends admission inquiry emails

**Request Body:**

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+91 98765 43210",
  "batch": "Class 11th",
  "message": "I want to join your coaching class"
}
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Admission inquiry sent successfully! Check your email for confirmation."
}
```

**Error Response (400/500):**

```json
{
  "success": false,
  "message": "Error message here"
}
```

### GET `/api/health`

Health check endpoint

**Response:**

```json
{
  "status": "Server is running"
}
```

## Environment Variables

| Variable         | Description                  | Example                       |
| ---------------- | ---------------------------- | ----------------------------- |
| `EMAIL_USER`     | Email account to send from   | your-email@gmail.com          |
| `EMAIL_PASSWORD` | Email account password       | your-app-password             |
| `EMAIL_FROM`     | Display address in emails    | admissions@dineshchemistry.in |
| `EMAIL_TO`       | Admin notification recipient | admissions@dineshchemistry.in |
| `PORT`           | Server port (optional)       | 3000                          |

## Gmail Setup

1. Enable 2-Factor Authentication
2. Go to [App Passwords](https://myaccount.google.com/apppasswords)
3. Select "Mail" and "Windows Computer"
4. Copy the generated password to `.env` as `EMAIL_PASSWORD`

## Dependencies

- **express**: Web framework
- **cors**: Cross-Origin Resource Sharing
- **nodemailer**: Email sending
- **dotenv**: Environment variable management

## Error Handling

The server provides detailed error messages in development mode. Sensitive error details are hidden in production.

## Troubleshooting

### Port already in use

```bash
# Change PORT in .env or run on different port
PORT=3001 npm run dev
```

### Email not sending

- Check EMAIL_USER and EMAIL_PASSWORD in .env
- Verify Gmail App Password setup
- Check server console for error messages

### CORS errors

- Frontend and backend must be on compatible domains
- CORS is enabled for all origins in development

## Development

Project structure:

```
server/
├── server.js          # Main server file
├── package.json       # Dependencies
└── README.md          # This file
```

## License

ISC
