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

This project builds upon the TaskMaster backend API, previous React assignments, authentication labs, deployment labs, and the original Zine project lab 10.4.

Existing functionality was adapted to support E-Zine's creative project management workspace while maintaining a simple and secure backend architecture.

## References and Documentation

### React

- React Fragments: https://react.dev/reference/react/Fragment
- Children Props: https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children
- Conditional Rendering: https://react.dev/learn/conditional-rendering
- JSX: https://react.dev/learn/writing-markup-with-jsx
- createContext: https://react.dev/reference/react/createContext
- useContext: https://react.dev/reference/react/useContext
- useState: https://react.dev/reference/react/useState
- useEffect: https://react.dev/reference/react/useEffect
- Effect Cleanup: https://react.dev/learn/synchronizing-with-effects
- Custom Hooks: https://react.dev/learn/reusing-logic-with-custom-hooks
- Lazy State Initialization: https://react.dev/reference/react/useState#avoiding-recreating-the-initial-state

### JavaScript

- Ternary Operators: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Conditional_operator
- Return Statements: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/return
- Destructuring: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring
- Default Parameters: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Default_parameters
- Logical NOT: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_NOT
- Boolean Conversion: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Boolean
- Async/Await: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function
- Try/Catch: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch

### React Router

- BrowserRouter: https://reactrouter.com/api/declarative-routers/BrowserRouter
- Routing: https://reactrouter.com/start/declarative/routing
- NavLink: https://reactrouter.com/api/components/NavLink
- Navigate and Replace: https://reactrouter.com/api/components/Navigate
- useNavigate: https://reactrouter.com/api/hooks/useNavigate
- useParams: https://reactrouter.com/api/hooks/useParams

### API Communication

- Fetch API: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch
- HTTP Headers: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers
- Response.ok: https://developer.mozilla.org/en-US/docs/Web/API/Response/ok
- JSON.stringify: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify
- Vite Environment Variables: https://vite.dev/guide/env-and-mode
- CORS: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS
- 
### Authentication and Security

- JWT: https://jwt.io/introduction
- jsonwebtoken: https://github.com/auth0/node-jsonwebtoken
- Session Storage: https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage
- Authorization Headers: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Authorization
- bcrypt: https://github.com/kelektiv/node.bcrypt.js
- OWASP Authentication: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
- OWASP Authorization: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html


https://reactrouter.com/api/hooks/useNavigate

https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await

https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch

https://react.dev/reference/react-dom/components/input

https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await

https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch

https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises

https://reactrouter.com/api/hooks/useNavigate

https://react.dev/learn/sharing-state-between-components

https://react.dev/learn/conditional-rendering

https://react.dev/reference/react-dom/components/input

https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_AND

https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/autocomplete

https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation

https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_equality

https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/return

https://react.dev/reference/react-dom/components/input


https://react.dev/learn/reusing-logic-with-custom-hooks

https://react.dev/learn/sharing-state-between-components

https://react.dev/learn/javascript-in-jsx-with-curly-braces

https://react.dev/reference/react-dom/components/input

https://react.dev/reference/react-dom/components/textarea

https://react.dev/learn/updating-arrays-in-state

https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map

https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals

https://react.dev/reference/react/useId

https://react.dev/learn/preserving-and-resetting-state

https://developer.mozilla.org/en-US/docs/Web/API/Window/confirm

### JWT Expiration and Session Management

https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage
https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/401

### Project Deletion and Confirmation

https://developer.mozilla.org/en-US/docs/Web/API/Window/confirm
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
https://react.dev/learn/updating-arrays-in-state
https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods/DELETE

### Pending State and User Feedback

https://react.dev/reference/react/useState

https://react.dev/learn/responding-to-events

https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/disabled

https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch

https://reactrouter.com/api/hooks/useParams

https://reactrouter.com/api/components/Link

https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import

https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals

https://developer.mozilla.org/en-US/docs/Glossary/Falsy

https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String

https://react.dev/reference/react/useEffect

https://react.dev/learn/synchronizing-with-effects

https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures

https://react.dev/reference/react-dom/components/select

### SVG & Visual Design

- MDN Web Docs — SVG Paths
  https://developer.mozilla.org/en-US/docs/Web/SVG/Tutorials/SVG_from_scratch/Paths

- MDN Web Docs — SVG Path Element
  https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/path

- MDN Web Docs — Fill Rule
  https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/fill-rule

- SVG Path Visualizer
  https://www.svgrepo.com/tool/svg-path-visualizer/

- W3C — Scalable Vector Graphics
  https://www.w3.org/TR/SVG/
## Author

Daniel Birnbaum

Per Scholas - Software Engineering

Cohort 2026-RTT-44