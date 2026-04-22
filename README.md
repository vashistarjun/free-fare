# FreeFare - Give it Before it Goes

## Project Overview

FreeFare is a community-driven platform that connects people who want to give away items they no longer need with those who can use them. The platform promotes sustainability by reducing waste and encouraging sharing within communities.

## What It Does

- **Item Sharing**: Users can post items they want to give away for free or at a minimal cost
- **Item Requests**: Users can browse and request available items from other community members
- **Community Impact**: Helps reduce waste and fosters community connections through sharing
- **Admin Management**: Administrators can approve/reject items and manage user accounts

## Key Features

- User authentication and authorization (JWT-based)
- Item posting with image uploads
- Item browsing and filtering by category/location
- Request system for item pickup
- Admin dashboard for content moderation
- Real-time caching for performance
- Rate limiting and spam prevention
- Responsive web interface

## Tech Stack

### Frontend
- **React** - UI framework
- **Vite** - Build tool and dev server
- **Axios** - HTTP client for API calls
- **CSS/PostCSS** - Styling

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **Redis** - In-memory caching
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **Multer** - File upload handling

### DevOps & Security
- **Express-rate-limit** - API rate limiting
- **CORS** - Cross-origin resource sharing
- **Express-validator** - Input validation
- **Debounce middleware** - Duplicate request prevention

## Architecture

- **RESTful API** design
- **MVC pattern** (Models, Views, Controllers)
- **Middleware-based** request processing
- **Caching layer** for performance optimization
- **File upload** system for item images
- **Role-based access control** (User/Admin)

## Getting Started

1. Clone the repository
2. Install dependencies for both client and server
3. Set up MongoDB and Redis
4. Configure environment variables
5. Run the development servers

## Project Structure

```
FreeFare/
├── client/          # React frontend
├── server/          # Express.js backend
│   ├── config/      # Database and Redis config
│   ├── controllers/ # Business logic
│   ├── models/      # MongoDB schemas
│   ├── routes/      # API endpoints
│   ├── middlewares/ # Custom middleware
│   └── utils/       # Helper functions
└── README.md        # This file
```