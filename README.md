# capstone_proj

# E-Zine

## Project Overview

E-Zine is a full-stack platform for independent artists and creative professionals. It combines an online music and culture publication with artist promotion, an industry directory, and creative project management tools.

The visual identity is inspired by 1990s print zines, underground music culture, DIY publishing, concert flyers, and independently produced artwork.

Music. Art. People. Independent by design.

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
- .gitignore - Shared Git exclusions
- README.md - Project documentation

## Database Design

### User

- Username
- Email
- Hashed password

### Project

- Name
- Description
- User reference

### Task

- Title
- Description
- Status
- Project reference

A user can own multiple projects. Each project can contain multiple tasks.

## Planned API Endpoints

### Users

- POST /api/users/register - Register a user
- POST /api/users/login - Authenticate a user

### Projects

- POST /api/projects - Create a project
- GET /api/projects - Retrieve the user's projects
- GET /api/projects/:id - Retrieve a single project
- PUT /api/projects/:id - Update a project
- DELETE /api/projects/:id - Delete a project

### Tasks

- POST /api/projects/:projectId/tasks - Create a task
- GET /api/projects/:projectId/tasks - Retrieve project tasks
- PUT /api/tasks/:taskId - Update a task
- DELETE /api/tasks/:taskId - Delete a task

## Security

- Password hashing with bcrypt
- JWT authentication
- Protected API routes
- Project and task ownership verification
- Server-side input validation
- Environment variables for sensitive configuration

## Development Plan

- Day 1: Backend foundation and API testing
- Day 2: React architecture and authentication
- Day 3: Project and task management integration
- Day 4: Editorial content, styling and responsiveness
- Day 5: Deployment, testing and presentation

## Code Reuse

This project builds upon the TaskMaster backend API, previous React assignments, authentication labs, deployment labs, and the original Zine project.

## Author

Daniel Birnbaum

Per Scholas - Software Engineering

Cohort 2026-RTT-44
