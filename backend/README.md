# HireSense Backend API

Backend API for HireSense job application platform built with Node.js, Express, and MongoDB.

## Features

- User authentication (signup/login)
- JWT token-based authorization
- Password hashing with bcrypt
- MongoDB database integration
- CORS enabled for frontend communication
- Google OAuth integration with Firebase

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **CORS**: Enabled for cross-origin requests
- **Firebase**: Google Authentication

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   cd backend
   npm install
   npm install firebase-admin
   ```

2. **Firebase Setup:**
   - Create a Firebase project at https://console.firebase.google.com/
   - Enable Google Authentication in Authentication > Sign-in method
   - Go to Project Settings > Service accounts > Generate new private key
   - Download the JSON key file
   - Add the contents of the JSON file as FIREBASE_SERVICE_ACCOUNT_KEY in .env

3. **Environment Setup:**
   Update the `.env` file with your configuration:
   ```env
   MONGO_URI=mongodb://localhost:27017/hiresense
   JWT_SECRET=your_super_secret_jwt_key_here_change_this_in_production
   JWT_EXPIRE=7d
   PORT=5000
   NODE_ENV=development
   CLIENT_URL=http://localhost:3000
   FIREBASE_SERVICE_ACCOUNT_KEY={"type":"service_account","project_id":"your-project-id",...}
   ```

3. **Start MongoDB:**
   Make sure MongoDB is running on your system.

4. **Run the server:**
   ```bash
   # Development mode (with nodemon)
   npm run dev

   # Production mode
   npm start
   ```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication

#### POST `/api/auth/signup`
Register a new user.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "password": "password123",
  "role": "candidate" // or "admin"
}
```

**Response:**
```json
{
  "success": true,
  "user": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "candidate"
  },
  "token": "jwt_token_here"
}
```

#### POST `/api/auth/google-login`
Login with Google using Firebase ID token.

**Request Body:**
```json
{
  "idToken": "firebase_id_token_here",
  "name": "John Doe",
  "email": "john@example.com",
  "uid": "firebase_user_uid",
  "photoURL": "https://profile.photo.url"
}
```

**Response:**
```json
{
  "success": true,
  "user": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "candidate"
  },
  "token": "jwt_token_here"
}
```
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "user": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "candidate"
  },
  "token": "jwt_token_here"
}
```

### Health Check

#### GET `/api/health`
Check if the API is running.

**Response:**
```json
{
  "status": "OK",
  "message": "HireSense API is running"
}
```

## Profile Management

### POST `/api/profile`
Create or update a user profile.

**Request Body:**
```json
{
  "email": "john@example.com",
  "name": "John Doe",
  "phone": "9876543210",
  "location": "New York, USA",
  "title": "Senior Software Engineer",
  "education": "B.Tech in Computer Science",
  "experience": "5+ years in web development",
  "skills": ["JavaScript", "React", "Node.js", "MongoDB"],
  "bio": "Passionate developer"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Profile created successfully",
  "profile": { ... }
}
```

### GET `/api/profile/:email`
Get profile by email.

**Response:**
```json
{
  "success": true,
  "profile": { ... }
}
```

### DELETE `/api/profile/:email`
Delete profile by email.

**Response:**
```json
{
  "success": true,
  "message": "Profile deleted successfully"
}
```

### GET `/api/profile?page=1&limit=10`
Get all profiles with pagination.

**Response:**
```json
{
  "success": true,
  "total": 25,
  "page": 1,
  "pages": 3,
  "profiles": [ ... ]
}
```

For detailed Profile API documentation, see [PROFILE_API.md](../PROFILE_API.md)

## Project Structure

```
backend/
├── config/
│   └── db.js              # Database connection
├── controllers/
│   └── authController.js  # Authentication logic
├── models/
│   └── User.js            # User data model
├── routes/
│   └── authRoutes.js      # Authentication routes
├── .env                   # Environment variables
├── package.json           # Dependencies and scripts
├── server.js              # Main server file
└── README.md              # This file
```

## Error Handling

The API returns consistent error responses:

```json
{
  "success": false,
  "message": "Error description"
}
```

Common HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Internal Server Error

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Input validation
- CORS protection
- Environment variable configuration

## Development

### Available Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with auto-reload
- `npm test` - Run tests (not implemented yet)

### Adding New Features

1. Create model in `models/` directory
2. Add controller logic in `controllers/` directory
3. Define routes in `routes/` directory
4. Import and use routes in `server.js`

## Deployment

For production deployment:

1. Set `NODE_ENV=production` in environment
2. Use a production MongoDB instance (MongoDB Atlas recommended)
3. Set strong `JWT_SECRET`
4. Configure proper CORS origins
5. Use process manager like PM2

## Contributing

1. Follow the existing code structure
2. Add proper error handling
3. Include input validation
4. Test endpoints with tools like Postman
5. Update documentation

## License

ISC