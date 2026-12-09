# E-Zine

## Project Overview

E-Zine is a full-stack platform for independent artists and creative professionals. It combines an online music and culture publication with artist promotion, a showcase of creative industry professions, and creative project management tools.

The visual identity is inspired by 1990s print zines, underground music culture, DIY publishing, concert flyers, independently produced artwork, and physical media.

**Music. Art. People. Independent by design.**

## Implemented Features

### Public Platform (Static Editorial Demo)
- Independent artist features
- Simulated sponsored artist promotions
- Upcoming shows and concert flyers
- Independent releases and merchandise
- Music and print culture
- Creative industry professions showcase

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
  - src/components/ - Reusable UI components
  - src/context/ - Authentication context
  - src/hooks/ - Custom data hooks
  - src/pages/ - Application pages
  - src/utils/ - Shared API utility
  - .env.example - Frontend environment template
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

Open a second terminal from the repository root:

```bash
cd frontend
npm install
cp .env.example .env
```

Set the frontend environment variable in `.env`:

```env
VITE_API_URL=http://localhost:3002
```

Start the frontend development server:

```bash
npm run dev
```

Open http://localhost:5173 with the backend running in the first terminal. Set `CLIENT_URL=http://localhost:5173` in the backend environment file.

To build and preview the frontend locally:

```bash
npm run build
npm run preview
```

The production preview runs at http://localhost:4173 by default.

## Frontend Architecture

React Router provides public home, registration and login pages, along with protected dashboard and project detail pages. AuthContext manages shared authentication state, while useState manages local form and UI state.

Reusable components include ProjectCard, ProjectForm, TaskCard, TaskForm, TaskManager, Navbar and ProtectedRoute. The useProjects, useProject and useTasks custom hooks separate data retrieval and CRUD operations from the UI. A shared apiRequest utility handles JSON requests and Bearer tokens.

Project and task state is updated using immutable array operations only after successful API requests. Loading, error and empty states provide feedback, and deletion requires confirmation. The interface uses responsive CSS layouts for desktop, tablet and mobile.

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

JWTs expire after one hour. The frontend stores the token in `sessionStorage` to preserve authentication during page refreshes without intentionally persisting it across browser sessions. AuthContext verifies the stored token through `/api/users/me` when restoring authentication. Logging out clears the stored token and authentication state. Browser storage remains accessible to JavaScript, so an HttpOnly cookie-based approach is a possible future security improvement.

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

## Frontend and Production Testing

Manual testing included:
- Registration, login and logout
- Protected route access and cross-user authorization
- Project and task creation, retrieval, editing and deletion
- Task status updates and persistence after refreshing
- Responsive layouts across desktop, tablet and mobile
- Successful Vite production builds
- Live frontend communication with the deployed backend and MongoDB Atlas
- Project deletion failure with the backend stopped: the error appeared and the project remained visible
- Successful deletion after restarting the backend

These checks passed during development and deployment. Testing was performed manually.

## Development Plan
- Day 1: Backend foundation and API testing
- Day 2: Final backend documentation, React architecture and authentication
- Day 3: Project and task management integration
- Day 4: Editorial content, styling and responsiveness
- Day 5: Deployment, testing and presentation

## Deployment

The application is deployed using Render and MongoDB Atlas.
- [Live frontend](https://ezine-frontend.onrender.com)
- [Live backend](https://ezine-backend.onrender.com)
- [GitHub repository](https://github.com/enderpaintsmith/capstone_proj)

### Backend — Render Web Service
- Root directory: `backend`
- Build command: `npm install`
- Start command: `node server.js`
- Environment variables: `MONGO_URI`, `JWT_SECRET`, `NODE_ENV=production`, `CLIENT_URL=https://ezine-frontend.onrender.com`
- Render assigns the production port automatically.

### Frontend — Render Static Site
- Root directory: `frontend`
- Build command: `npm install && npm run build`
- Publish directory: `dist`
- Environment variable: `VITE_API_URL=https://ezine-backend.onrender.com`
- Rewrite rule: `/*` to `/index.html` to support client-side routing.

The backend CORS configuration permits the deployed frontend and local development and preview origins. Both services use Render's free tier, so the backend may take time to respond after inactivity.

## Code Reuse

This project builds upon the TaskMaster backend API, previous React assignments, authentication labs, deployment labs, and the original Zine project lab 10.4.

Existing functionality was adapted to support E-Zine's creative project management workspace while maintaining a simple and secure backend architecture.

## Reflection

This project gave me the opportunity to bring together what I've learned throughout the software engineering program while building something that reflects my personal interests in music, art, and independent creative communities.

One of the biggest challenges was managing the scope of the project while making sure the core functionality was secure, reliable, and fully implemented. Building the backend first allowed me to establish a foundation before integrating the frontend. I also gained a better understanding of authentication, authorization, reusable components, custom hooks, state management, and full-stack deployment.

Moving forward, I would like to expand E-Zine to include artist-managed profiles, media uploads, collaboration tools, and dedicated pages for creative industry professionals. I would also like to give artists the ability to publish and promote their own creative work directly on the homepage or within a separate featured section.

## References and Documentation

### React
- [Fragment](https://react.dev/reference/react/Fragment)
- [passing props to a component — passing jsx as children](https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children)
- [conditional rendering](https://react.dev/learn/conditional-rendering)
- [writing markup with jsx](https://react.dev/learn/writing-markup-with-jsx)
- [createContext](https://react.dev/reference/react/createContext)
- [useContext](https://react.dev/reference/react/useContext)
- [useState](https://react.dev/reference/react/useState)
- [useEffect](https://react.dev/reference/react/useEffect)
- [synchronizing with effects](https://react.dev/learn/synchronizing-with-effects)
- [reusing logic with custom hooks](https://react.dev/learn/reusing-logic-with-custom-hooks)
- [useState — avoiding recreating the initial state](https://react.dev/reference/react/useState#avoiding-recreating-the-initial-state)
- [input](https://react.dev/reference/react-dom/components/input)
- [sharing state between components](https://react.dev/learn/sharing-state-between-components)
- [javascript in jsx with curly braces](https://react.dev/learn/javascript-in-jsx-with-curly-braces)
- [textarea](https://react.dev/reference/react-dom/components/textarea)
- [updating arrays in state](https://react.dev/learn/updating-arrays-in-state)
- [useId](https://react.dev/reference/react/useId)
- [preserving and resetting state](https://react.dev/learn/preserving-and-resetting-state)
- [responding to events](https://react.dev/learn/responding-to-events)
- [select](https://react.dev/reference/react-dom/components/select)
- [rendering lists](https://react.dev/learn/rendering-lists)

### JavaScript
- [Conditional operator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Conditional_operator)
- [return](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/return)
- [Destructuring](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring)
- [Default parameters](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Default_parameters)
- [Logical NOT](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_NOT)
- [Boolean](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Boolean)
- [async function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function)
- [try...catch](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch)
- [stringify](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify)
- [await](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await)
- [Using promises](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises)
- [Logical AND](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_AND)
- [Strict equality](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_equality)
- [map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map)
- [Template literals](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals)
- [filter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter)
- [import](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import)
- [Falsy](https://developer.mozilla.org/en-US/docs/Glossary/Falsy)
- [String](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String)
- [Closures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures)

### React Router
- [BrowserRouter](https://reactrouter.com/api/declarative-routers/BrowserRouter)
- [routing](https://reactrouter.com/start/declarative/routing)
- [NavLink](https://reactrouter.com/api/components/NavLink)
- [Navigate](https://reactrouter.com/api/components/Navigate)
- [useNavigate](https://reactrouter.com/api/hooks/useNavigate)
- [useParams](https://reactrouter.com/api/hooks/useParams)
- [Link](https://reactrouter.com/api/components/Link)

### API Communication and Deployment
- [Using Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
- [Headers](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers)
- [ok](https://developer.mozilla.org/en-US/docs/Web/API/Response/ok)
- [env and mode](https://vite.dev/guide/env-and-mode)
- [CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)
- [DELETE](https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods/DELETE)
- [assets](https://vite.dev/guide/assets)

### Authentication and Security
- [introduction](https://jwt.io/introduction)
- [node jsonwebtoken](https://github.com/auth0/node-jsonwebtoken)
- [sessionStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage)
- [Authorization](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Authorization)
- [node.bcrypt.js](https://github.com/kelektiv/node.bcrypt.js)
- [Authentication Cheat Sheet.html](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
- [Authorization Cheat Sheet.html](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)
- [401](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/401)

### HTML and Browser APIs
- [autocomplete](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/autocomplete)
- [Form validation](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation)
- [confirm](https://developer.mozilla.org/en-US/docs/Web/API/Window/confirm)
- [disabled](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/disabled)

### SVG and Visual Design
- [Paths](https://developer.mozilla.org/en-US/docs/Web/SVG/Tutorials/SVG_from_scratch/Paths)
- [path](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/path)
- [svg path visualizer](https://www.svgrepo.com/tool/svg-path-visualizer/)
- [SVG](https://www.w3.org/TR/SVG/)
- [symbl.cc](https://symbl.cc/#google_vignette)
- [charts](https://unicode.org/Public/18.0.0/charts/#symbols)
- [viewBox](https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/viewBox)

### CSS
- [fill rule](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/fill-rule)
- [css fundamentals](https://developer.mozilla.org/en-US/curriculum/core/css-fundamentals/)
- [CSS selectors](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_selectors)
- [CSS box model](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_box_model)
- [Using CSS custom properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties)
- [Specificity](https://developer.mozilla.org/en-US/docs/Web/CSS/Specificity)
- [inheritance](https://developer.mozilla.org/en-US/docs/Web/CSS/inheritance)
- [CSS values and units](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_values_and_units)
- [Basic concepts](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Flexible_box_layout/Basic_concepts)
- [Basic concepts](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Basic_concepts)
- [CSS box alignment](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_box_alignment)
- [repeat](https://developer.mozilla.org/en-US/docs/Web/CSS/repeat)
- [minmax](https://developer.mozilla.org/en-US/docs/Web/CSS/minmax)
- [Using](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Using)
- [clamp](https://developer.mozilla.org/en-US/docs/Web/CSS/clamp)
- [aspect ratio](https://developer.mozilla.org/en-US/docs/Web/CSS/aspect-ratio)
- [object fit](https://developer.mozilla.org/en-US/docs/Web/CSS/object-fit)
- [Pseudo classes](https://developer.mozilla.org/en-US/docs/Web/CSS/Pseudo-classes)
- [Pseudo elements](https://developer.mozilla.org/en-US/docs/Web/CSS/Pseudo-elements)
- [CSS transitions](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_transitions)
- [:focus visible](https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible)
- [prefers reduced motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)

## Author

Daniel Birnbaum

Per Scholas - Software Engineering

Cohort 2026-RTT-44