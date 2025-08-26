# Event Management System

A complete full-stack event management platform built with Node.js, Express, MongoDB, React, and Vite. Users can create, manage, and register for events with admin approval system.

## Features

### User Features
- ✅ User registration and authentication
- ✅ Create and manage events (title, description, date, time, location, capacity)
- ✅ Register for events with capacity validation
- ✅ View all events with filtering by date/location
- ✅ Cancel event registrations
- ✅ View event details and attendee lists
- ✅ Personal dashboard for organized and registered events

### Admin Features
- ✅ Admin role management
- ✅ Event approval/rejection system
- ✅ User management (view, update roles, delete)
- ✅ Comprehensive admin panel
- ✅ System statistics and monitoring

### Technical Features
- ✅ JWT-based authentication
- ✅ Password hashing with bcrypt
- ✅ Input validation and error handling
- ✅ Responsive design with Tailwind CSS
- ✅ Modern UI with Lucide React icons
- ✅ Real-time notifications with React Hot Toast
- ✅ RESTful API design
- ✅ MongoDB with Mongoose ODM

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **express-validator** - Input validation
- **cors** - Cross-origin resource sharing

### Frontend
- **React** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library
- **React Hot Toast** - Toast notifications
- **date-fns** - Date manipulation

## Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas)

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd event-management-system
   ```

2. **Install dependencies**
   ```bash
   # Install root dependencies
   npm install
   
   # Install backend dependencies
   cd server
   npm install
   
   # Install frontend dependencies
   cd ../client
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the `server` directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/event-management
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   NODE_ENV=development
   ```

4. **Start MongoDB**
   
   Make sure MongoDB is running on your system. If using MongoDB Atlas, update the `MONGODB_URI` in the environment variables.

## Running the Application

### Development Mode

1. **Start the backend server**
   ```bash
   cd server
   npm run dev
   ```
   The server will start on `http://localhost:5000`

2. **Start the frontend development server**
   ```bash
   cd client
   npm run dev
   ```
   The client will start on `http://localhost:3000`

3. **Or run both simultaneously**
   ```bash
   # From the root directory
   npm run dev
   ```

### Production Mode

1. **Build the frontend**
   ```bash
   cd client
   npm run build
   ```

2. **Start the production server**
   ```bash
   cd server
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Events
- `GET /api/events` - Get all events (with filtering)
- `GET /api/events/:id` - Get event by ID
- `POST /api/events` - Create a new event
- `PUT /api/events/:id` - Update an event
- `DELETE /api/events/:id` - Delete an event
- `POST /api/events/:id/register` - Register for an event
- `DELETE /api/events/:id/register` - Cancel event registration
- `PUT /api/events/:id/approve` - Approve/reject event (admin only)

### Users
- `GET /api/users` - Get all users (admin only)
- `GET /api/users/my-events` - Get user's events
- `PUT /api/users/:id/role` - Update user role (admin only)
- `DELETE /api/users/:id` - Delete user (admin only)

## Usage Guide

### For Regular Users

1. **Registration/Login**
   - Visit the application and click "Register" or "Login"
   - Fill in your details and create an account

2. **Browse Events**
   - View all available events on the Events page
   - Use filters to search by date, location, or keywords
   - Click on events to view details

3. **Register for Events**
   - Click "Register" on any approved event
   - View your registered events in "My Events"

4. **Create Events**
   - Click "Create Event" to add a new event
   - Fill in all required details
   - Wait for admin approval

### For Administrators

1. **Access Admin Panel**
   - Login with admin credentials
   - Click "Admin" in the navigation

2. **Manage Events**
   - Review pending events
   - Approve or reject events
   - Delete inappropriate events

3. **Manage Users**
   - View all registered users
   - Change user roles (make/remove admin)
   - Delete users if necessary

## Project Structure

```
event-management-system/
├── server/                 # Backend code
│   ├── models/            # Database models
│   ├── routes/            # API routes
│   ├── middleware/        # Custom middleware
│   ├── config.env         # Environment variables
│   ├── index.js           # Server entry point
│   └── package.json       # Backend dependencies
├── client/                # Frontend code
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── contexts/      # React contexts
│   │   ├── App.jsx        # Main app component
│   │   └── main.jsx       # Entry point
│   ├── index.html         # HTML template
│   └── package.json       # Frontend dependencies
├── package.json           # Root package.json
└── README.md             # This file
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

If you encounter any issues or have questions, please:

1. Check the existing issues in the repository
2. Create a new issue with detailed information
3. Include steps to reproduce the problem

## Acknowledgments

- [React](https://reactjs.org/) for the frontend framework
- [Express.js](https://expressjs.com/) for the backend framework
- [MongoDB](https://www.mongodb.com/) for the database
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Vite](https://vitejs.dev/) for the build tool
