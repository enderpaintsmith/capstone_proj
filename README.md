# E-Zine

## Project Overview

E-Zine is a full-stack platform for independent artists and creative professionals. It combines an online music and culture publication with artist promotion, an industry directory, and creative project management tools.

The visual identity is inspired by 1990s print zines, underground music culture, DIY publishing, concert flyers, and independently produced artwork.

**Music. Art. People. Independent by design.**

## Planned Features

### Public Platform

- Independent artist features
- Simulated sponsored artist promotions
- Upcoming shows and concert flyers
- Independent releases and merchandise
- Music and print culture
- Creative industry directory

### Artist Workspace

- User registration, login and logout
- Private project dashboard
- Create, view, update and delete projects
- Create, view, update and delete tasks
- Track task status
- Ownership-based authorization

## Technologies

### Frontend

- React
- Vite
- React Router
- Context API
- Custom hooks
- JavaScript
- HTML and CSS

### Backend

- Node.js
- Express
- MongoDB Atlas
- Mongoose
- bcrypt
- JSON Web Tokens
- dotenv
- CORS

### Development and Deployment

- Git and GitHub
- Postman
- Render

## Project Structure

- frontend/ - React application
- backend/ - Express REST API
  - config/ - Database connection
  - models/ - Mongoose schemas and models
  - routes/api/ - REST API endpoints
  - utils/ - Authentication and authorization middleware
  - server.js - Express server configuration
  - .env.example - Environment variable template
- .gitignore - Shared Git exclusions
- README.md - Project documentation

## Local Installation

### Prerequisites

- Node.js and npm
- Git
- MongoDB Atlas account and database connection

### Clone the Repository

```bash
git clone https://github.com/enderpaintsmith/capstone_proj.git
cd capstone_proj
```

### Backend Setup

Navigate to the backend directory and install dependencies:

```bash
cd backend
npm install
```

Create a local environment file using the provided template:

```bash
cp .env.example .env
```

Configure the following environment variables in `.env`:

- PORT - Backend server port (3002)
- MONGO_URI - MongoDB Atlas connection string
- JWT_SECRET - Secret used to sign and verify JWTs
- CLIENT_URL - Allowed frontend origin

A JWT secret can be generated using:

```bash
openssl rand -hex 32
```

Never commit actual credentials or secrets to GitHub.

Start the development server:

```bash
npm run dev
```

The backend runs locally at:

http://localhost:3002

The root endpoint returns a message confirming that the API is running.

### Frontend Setup

Frontend installation instructions will be added during frontend development.

## Database Design

### User

- Username - Required string
- Email - Required, unique string
- Password - Required, hashed using bcrypt

### Project

- Name - Required string
- Description - Optional string
- User - ObjectId reference to the User model

### Task

- Title - Required string
- Description - Optional string
- Status - To Do, In Progress, or Done
- Project - ObjectId reference to the Project model

All three models include creation and modification timestamps.

A user can own multiple projects. Each project can contain multiple tasks.

Tasks belong to a project, and project ownership determines who can access and modify its tasks.

Deleting a project also removes its associated tasks.

## API Endpoints

### Users

- POST /api/users/register - Register a new user
- POST /api/users/login - Authenticate a user and generate a JWT
- GET /api/users/me - Retrieve the authenticated user's information

### Projects

- POST /api/projects - Create a project
- GET /api/projects - Retrieve the authenticated user's projects
- GET /api/projects/:id - Retrieve a single project
- PUT /api/projects/:id - Update a project
- DELETE /api/projects/:id - Delete a project and its associated tasks

### Tasks

- POST /api/projects/:projectId/tasks - Create a task within a project
- GET /api/projects/:projectId/tasks - Retrieve a project's tasks
- PUT /api/tasks/:taskId - Update a task
- DELETE /api/tasks/:taskId - Delete a task

## Authentication and Authorization

Users authenticate with their email and password. After successful login, the server returns a signed JWT and basic user information.

Protected endpoints require an Authorization header:

```text
Authorization: Bearer YOUR_TOKEN
```

JWTs expire after one hour.

Authentication middleware verifies the token before allowing access to protected routes. Authorization middleware verifies that the authenticated user owns the requested project or its associated tasks.

Users cannot access, modify or delete another user's projects or tasks.

## Security

- Password hashing with bcrypt using 10 salt rounds
- JWT authentication with token expiration
- Protected API routes
- Project and task ownership verification
- Server-side input validation
- Duplicate email protection
- Passwords excluded from authentication responses
- Environment variables for sensitive configuration
- CORS configuration for frontend communication
- Git exclusions for credentials and dependencies

## Backend Testing

The backend was tested using Postman, curl and MongoDB Atlas.

Testing included:

- Successful user registration
- Duplicate email rejection
- Invalid email and password rejection
- Successful login and JWT generation
- Incorrect credentials rejection
- Authenticated user retrieval
- Invalid and missing token rejection
- Password hashing verification
- Complete project CRUD operations
- Complete task CRUD operations
- Invalid task status rejection
- Project isolation between users
- Unauthorized project retrieval, modification and deletion
- Unauthorized task creation, retrieval, modification and deletion
- Successful project deletion and deletion verification

All listed backend tests passed during development.

## Development Plan

- Day 1: Backend foundation and API testing
- Day 2: Final backend documentation, React architecture and authentication
- Day 3: Project and task management integration
- Day 4: Editorial content, styling and responsiveness
- Day 5: Deployment, testing and presentation

## Deployment

The application will be deployed using Render and MongoDB Atlas.

Live application URLs and production configuration instructions will be added after deployment.

## Code Reuse

This project builds upon the TaskMaster backend API, previous React assignments, authentication labs, deployment labs, and the original Zine project.

Existing functionality was adapted to support E-Zine's creative project management workspace while maintaining a simple and secure backend architecture.

## Author

Daniel Birnbaum

Per Scholas - Software Engineering

Cohort 2026-RTT-44