# PROJECT MASTER DOCUMENT

# AI-POWERED HEALTHCARE MANAGEMENT SYSTEM

**Project Type:** Enterprise Full Stack + Generative AI Application  
**Frontend:** React.js, JavaScript, TypeScript, Material UI  
**Backend:** Node.js, Express.js  
**Database:** MongoDB, MySQL  
**AI:** Gemini / OpenAI, LLM, RAG, Agentic AI  
**DevOps:** Git, GitHub, Docker, CI/CD, Cloud  
**Status:** Development in Progress  
**Version:** 2.0

---

# 1. PROJECT OVERVIEW

## Project Vision

We will develop a complete, enterprise-level Healthcare Management System combining Full Stack Development with Generative AI, Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), and Agentic AI.

The application will manage:

- Patients
- Doctors
- Hospital staff
- Appointments
- Medical records
- Medical documents
- Healthcare administration
- AI-powered assistance
- Intelligent document search
- AI workflow automation

Our goal is to develop a practical project that demonstrates the skills expected from a Full Stack AI Engineer.

## Main Objectives

1. Build a complete full-stack web application.
2. Design a professional, responsive frontend.
3. Develop scalable backend services and REST APIs.
4. Implement authentication and role-based authorization.
5. Integrate MongoDB and MySQL.
6. Integrate Generative AI using Gemini or OpenAI.
7. Develop an AI chatbot.
8. Implement RAG-based document search.
9. Build Agentic AI workflows.
10. Implement real-time applications.
11. Follow enterprise security and testing practices.
12. Deploy the application using Docker and cloud infrastructure.

---

# 2. COMPLETE TECHNOLOGY STACK

We will learn these technologies gradually.

## A. Frontend Technologies

| Technology        | Purpose                 |
| ----------------- | ----------------------- |
| HTML5             | Application structure   |
| CSS3              | Styling                 |
| JavaScript        | Programming             |
| TypeScript        | Type safety             |
| React.js          | Frontend framework      |
| Vite              | Development environment |
| Material UI (MUI) | UI components           |
| React Router      | Page navigation         |
| Axios             | API communication       |
| Context API       | State management        |
| Recharts          | Analytics dashboards    |
| Socket.IO Client  | Real-time communication |

## B. Backend Technologies

| Technology              | Purpose                     |
| ----------------------- | --------------------------- |
| Node.js                 | JavaScript runtime          |
| Express.js              | Backend framework           |
| REST APIs               | Client-server communication |
| MVC Architecture        | Code organization           |
| Middleware              | Request processing          |
| JWT                     | Authentication              |
| Bcrypt                  | Password hashing            |
| Joi / Express Validator | Input validation            |
| Multer                  | File uploads                |
| Nodemailer              | Email integration           |
| Swagger                 | API documentation           |

## C. Database Technologies

| Technology         | Purpose                 |
| ------------------ | ----------------------- |
| MongoDB            | NoSQL database          |
| Mongoose           | MongoDB object modeling |
| MySQL              | Relational database     |
| Sequelize / Prisma | SQL database access     |
| Indexing           | Query optimization      |
| Aggregation        | Reporting and analytics |

We will use each database where it makes architectural sense, avoiding unnecessary duplication.

## D. Generative AI Technologies

| Technology         | Purpose                          |
| ------------------ | -------------------------------- |
| Gemini API         | AI model integration             |
| OpenAI API         | AI model integration             |
| LLM                | Large Language Models            |
| Prompt Engineering | Designing AI instructions        |
| Tokens             | Understanding model input/output |
| Function Calling   | Connecting AI with backend tools |
| Embeddings         | Converting text into vectors     |
| Vector Database    | Storing and searching vectors    |
| RAG                | Document-based AI answers        |
| LangChain          | LLM application development      |
| LangGraph          | Agentic AI workflows             |
| Google ADK         | Advanced agent development       |

We will begin with one AI provider and learn the fundamentals before comparing providers.

## E. Real-Time Technologies

- WebSockets
- Socket.IO
- Server-Sent Events (SSE)
- Recharts
- Plotly
- Real-time notifications

## F. DevOps and Cloud Technologies

- Git
- GitHub
- Docker
- Docker Compose
- GitHub Actions
- CI/CD
- AWS
- Google Cloud Platform
- Vertex AI
- Firebase

---

# 3. APPLICATION MODULES

## Module 1 – Authentication and Authorization

Features:

- User registration
- User login
- Logout
- Password hashing
- JWT authentication
- Protected routes
- Role-based access control
- Forgot password
- OTP verification
- Password reset
- Token management

User roles:

- Admin
- Doctor
- Patient
- Staff

## Module 2 – Admin Management

Features:

- Admin dashboard
- Manage users
- Manage doctors
- Manage patients
- Manage staff
- Assign roles
- Manage departments
- View appointments
- Application statistics

## Module 3 – Patient Management

Features:

- Patient registration
- Patient profiles
- Update patient information
- Medical history
- Patient documents
- Search and filtering
- Appointment history

## Module 4 – Doctor Management

Features:

- Doctor registration
- Doctor profiles
- Specializations
- Availability management
- Appointment schedules
- Patient information access

## Module 5 – Appointment Management

Features:

- Book appointments
- Check available slots
- Reschedule appointments
- Cancel appointments
- Doctor schedules
- Appointment status
- Notifications

## Module 6 – Medical Records Management

Features:

- Upload medical documents
- Store medical reports
- Medical history
- Prescription management
- Laboratory reports
- Secure document access
- Document downloads

## Module 7 – AI Healthcare Assistant

Features:

- AI chatbot
- General healthcare information
- Gemini/OpenAI integration
- Prompt engineering
- Conversation history
- Context-aware responses
- Streaming responses
- AI safety instructions

AI will provide informational assistance, not autonomous diagnosis or prescriptions.

## Module 8 – RAG Document Assistant

Features:

- Upload PDF documents
- Extract document text
- Split text into chunks
- Generate embeddings
- Store embeddings
- Semantic search
- Retrieve relevant information
- Generate grounded answers
- Display document citations

## Module 9 – Agentic AI

Features:

- AI agents
- Tool calling
- Function calling
- Appointment assistant
- Document retrieval agent
- Patient support assistant
- Workflow orchestration
- LangGraph
- Multi-agent workflows
- Human approval

## Module 10 – Real-Time Dashboard

Features:

- Live appointment updates
- Real-time notifications
- Patient statistics
- Doctor statistics
- Appointment analytics
- Interactive charts
- WebSocket communication

## Module 11 – Enterprise Features

Features:

- Pagination
- Search
- Filtering
- Sorting
- File uploads
- Email notifications
- Logging
- Error monitoring
- API documentation
- Security
- Testing
- Performance optimization

---

# 4. COMPLETE FRONTEND DEVELOPMENT – UI ROADMAP

**Important:** Frontend development is a complete part of this project. We will design, develop, integrate and test every screen, not just create a basic React application.

## UI Phase 1 – Planning and Design

Topics:

- Understand application requirements.
- Identify user roles.
- Create application sitemap.
- Plan page structure.
- Design navigation.
- Dashboard layout planning.
- Colors and typography.
- Reusable component planning.
- Responsive design planning.
- UI/UX fundamentals.

Deliverables:

- Application wireframes
- Page navigation structure
- Dashboard designs
- Reusable design system

## UI Phase 2 – Common Application Layout

Build reusable components:

- Sidebar
- Navbar
- Header
- Footer
- Breadcrumbs
- Profile menu
- Buttons
- Input fields
- Dropdowns
- Tables
- Cards
- Modals
- Dialogs
- Notifications
- Alerts
- Loading indicators
- Error states
- Empty states

## UI Phase 3 – Authentication Screens

Build:

1. Login page
2. Registration page
3. Forgot password page
4. OTP verification page
5. Reset password page

Implement:

- Form validation
- Password visibility
- API integration
- Error messages
- Loading states
- Authentication navigation

## UI Phase 4 – Admin Dashboard

Build:

- Admin dashboard home
- Total patients
- Total doctors
- Total staff
- Appointment statistics
- User management
- Doctor management
- Patient management
- Staff management
- Department management
- Appointment overview
- Reports and analytics

## UI Phase 5 – Doctor Dashboard

Build:

- Doctor dashboard
- Doctor profile
- Today's appointments
- Appointment calendar
- Patient list
- Patient details
- Medical records
- Availability management
- Appointment history

## UI Phase 6 – Patient Dashboard

Build:

- Patient dashboard
- Patient profile
- Book appointment
- Upcoming appointments
- Appointment history
- Medical history
- Medical reports
- Uploaded documents
- Notifications

## UI Phase 7 – Staff Dashboard

Build:

- Staff dashboard
- Patient registration
- Patient management
- Appointment management
- Doctor availability
- Administrative operations

## UI Phase 8 – Healthcare Management Screens

Build all CRUD interfaces:

- Patient listing
- Add patient
- Edit patient
- Patient details
- Doctor listing
- Add doctor
- Edit doctor
- Doctor details
- Appointment listing
- Book appointment
- Reschedule appointment
- Appointment details
- Medical records
- Prescription management
- Document management

## UI Phase 9 – AI Healthcare Assistant UI

Build:

- AI chat page
- Chat history
- Message input
- User messages
- AI responses
- Loading animation
- Streaming responses
- Error handling
- Conversation management

## UI Phase 10 – RAG Document Assistant UI

Build:

- PDF upload interface
- Uploaded document list
- Document processing status
- Document search
- Question input
- AI answer display
- Source citations
- Document preview

## UI Phase 11 – Agentic AI UI

Build:

- Appointment AI assistant
- Agent task interface
- Agent workflow status
- Tool execution status
- Appointment confirmation
- Human approval interface
- Agent result display

## UI Phase 12 – Real-Time Dashboard UI

Build:

- Live appointment dashboard
- Real-time notifications
- Doctor availability
- Patient analytics
- Appointment charts
- Interactive visualizations
- Admin reports

## UI Phase 13 – Frontend Engineering

Topics:

- React component architecture
- Props and state
- Hooks
- Custom hooks
- Context API
- React Router
- Axios
- Protected routes
- Role-based UI permissions
- Form validation
- Error boundaries
- TypeScript
- API integration
- Performance optimization

## UI Phase 14 – Responsive Design and UI Testing

Implement:

- Desktop layout
- Tablet layout
- Mobile layout
- Cross-browser testing
- Accessibility
- UI testing
- API integration testing
- Loading states
- Error states
- Production build
- Frontend deployment

**Frontend completion criteria:** Every planned screen must have functional navigation, correct permissions, validation, backend integration and responsive behavior. AI screens must connect to working AI services rather than static demonstrations.

---

# 5. COMPLETE DEVELOPMENT ROADMAP

We will follow the phases in this order.

## PHASE 1 – Backend Foundation

**Objective:** Understand Express.js, MongoDB and REST API development.

Topics:

- Node.js fundamentals
- Express setup
- Project structure
- MongoDB connection
- Mongoose schema
- Models
- Routes
- Controllers
- Request and response
- req.body
- req.params
- req.query
- CRUD
- Async/await
- HTTP methods
- HTTP status codes

Practical implementation:

- User schema
- User model
- POST API
- GET APIs
- PUT/PATCH APIs
- DELETE API
- Postman testing

**Progress: COMPLETED** (based on previous implementation).

## PHASE 2 – Validation and Error Handling

Topics:

- Mongoose validation
- Required fields
- Data types
- Unique fields
- Duplicate email
- Invalid MongoDB ObjectId
- ValidationError
- CastError
- HTTP 400, 404, 409, 500
- Centralized error middleware
- next(error)
- Async error handling

Practical implementation:

- Validate user data
- Handle duplicate email
- Handle invalid ID
- Handle missing users
- Centralized error middleware
- Test `/api/test-error`

**Progress: IN PROGRESS – Final test-error exercise and verification remain.**

## PHASE 3 – Authentication and Authorization

Topics:

- Authentication vs authorization
- Bcrypt
- Password hashing
- JWT
- Access tokens
- Token verification
- Authentication middleware
- Authorization middleware
- Role-based access control
- Protected APIs
- Forgot password
- OTP verification

Practical implementation:

- Registration API
- Login API
- Generate JWT
- Verify JWT
- Protect routes
- Admin-only APIs
- Doctor-only APIs
- Patient-only APIs

**Progress: PENDING.**

## PHASE 4 – React Frontend Foundation

Topics:

- React fundamentals
- Components
- Props
- State
- Hooks
- useState
- useEffect
- React Router
- Axios
- Context API
- Forms
- Validation
- Protected routes
- API integration

Practical implementation:

- Setup React with Vite
- Configure Material UI
- Create common layout
- Build login page
- Build registration page
- Connect authentication APIs
- Create role-based dashboards

**Progress: PENDING.**

## PHASE 5 – Complete Healthcare UI and Full Stack Integration

Practical implementation:

- Admin dashboard
- Doctor dashboard
- Patient dashboard
- Staff dashboard
- Patient CRUD
- Doctor CRUD
- Appointment screens
- Medical records screens
- Connect every screen with backend APIs
- Responsive design
- Frontend validation
- Error and loading states

**Progress: PENDING.**

## PHASE 6 – Advanced Backend Engineering

Topics:

- MVC architecture
- Controllers and services
- Pagination
- Search
- Filtering
- Sorting
- Database indexing
- Multer
- File uploads
- Email integration
- Swagger
- API security
- Rate limiting
- Logging
- Automated testing
- Database relationships
- SQL and ORM

Practical implementation:

- Patient pagination
- Doctor search
- Appointment filters
- Medical report upload
- Email notifications
- Swagger documentation
- API security testing

**Progress: PENDING.**

## PHASE 7 – Generative AI Fundamentals

Topics:

- Artificial Intelligence
- Machine Learning overview
- Generative AI
- Large Language Models
- ChatGPT and Gemini
- How LLMs work
- Tokens
- Context window
- Temperature
- System prompts
- User prompts
- Prompt engineering
- AI APIs
- API keys
- Environment variables
- AI responses
- Conversation history

Practical implementation:

- Choose an AI provider
- Create API credentials
- Understand API requests
- Connect AI to Node.js
- Create AI service
- Build chatbot API
- Connect chatbot to React
- Store conversation history
- Add safety instructions

**Progress: PENDING.**

## PHASE 8 – Advanced AI Integration

Topics:

- Prompt templates
- Structured outputs
- JSON responses
- Function calling
- Tool calling
- Streaming responses
- Context management
- AI validation
- Error handling
- Rate limits
- API costs

Practical implementation:

- Healthcare assistant
- Patient information lookup tool
- Appointment availability tool
- Appointment booking request tool
- Conversation management
- Streaming responses

**Progress: PENDING.**

## PHASE 9 – RAG (Retrieval-Augmented Generation)

Topics:

- What is RAG?
- LLM vs RAG
- Document ingestion
- PDF extraction
- Text chunking
- Chunk size and overlap
- Embeddings
- Vector databases
- Similarity search
- Semantic retrieval
- Metadata filtering
- Reranking
- Grounded responses
- Citations

Practical implementation:

1. Upload medical PDF.
2. Extract text.
3. Split text into chunks.
4. Generate embeddings.
5. Store embeddings.
6. Search relevant chunks.
7. Send context to LLM.
8. Generate answers.
9. Display document citations.

**Progress: PENDING.**

## PHASE 10 – Agentic AI and LangGraph

Topics:

- What is an AI agent?
- Chatbot vs agent
- Tools
- Function calling
- Agent state
- Nodes and edges
- Conditional workflows
- Memory
- Human-in-the-loop
- LangGraph
- Multi-agent systems
- Workflow execution
- Agent error handling

Practical implementation:

**Agent 1 – Appointment Assistant**

- Understand requests.
- Check doctor availability.
- Suggest slots.
- Request confirmation.
- Book through authorized API.

**Agent 2 – Document Assistant**

- Understand document questions.
- Search documents.
- Retrieve information.
- Return grounded answers.

**Agent 3 – Patient Support Assistant**

- Answer permitted account questions.
- Retrieve appointment information.
- Guide application users.

Connect these agents using controlled workflows.

**Progress: PENDING.**

## PHASE 11 – Real-Time Applications

Topics:

- WebSockets
- Socket.IO
- SSE
- Event handling
- Real-time communication
- Dashboard analytics
- Recharts
- Plotly

Practical implementation:

- Live appointment updates
- Notifications
- Doctor availability
- Real-time admin dashboard
- Appointment analytics

**Progress: PENDING.**

## PHASE 12 – TypeScript and Enterprise Engineering

Topics:

- TypeScript fundamentals
- Interfaces
- Types
- Generics
- Type-safe APIs
- React with TypeScript
- Node.js with TypeScript
- Design patterns
- Microservices fundamentals
- Unit testing
- Integration testing
- Observability
- Logging
- Responsible AI
- Security
- Scalability

Practical implementation:

- Introduce TypeScript in frontend
- Introduce TypeScript in backend where appropriate
- Improve API type safety
- Write automated tests
- Implement structured logging
- Review application architecture

**Progress: PENDING.**

## PHASE 13 – Docker, CI/CD and Cloud Deployment

Topics:

- Git
- GitHub
- Branches
- Pull requests
- Docker
- Dockerfile
- Docker Compose
- Containers
- Environment configuration
- CI/CD
- GitHub Actions
- AWS
- Google Cloud
- Vertex AI
- Firebase
- Deployment monitoring

Practical implementation:

- Push application to GitHub
- Dockerize frontend
- Dockerize backend
- Configure database
- Configure environment variables
- Create CI/CD pipeline
- Deploy backend
- Deploy frontend
- Test production APIs
- Configure monitoring

**Progress: PENDING.**

---

# 6. TARGET PROJECT FOLDER STRUCTURE

We will gradually organize the project professionally.

```text
HealthCare/
│
├── FE/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── layouts/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── utils/
│   │   ├── assets/
│   │   └── theme/
│   └── package.json
│
├── BE/
│   ├── config/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── services/
│   ├── middleware/
│   ├── validators/
│   ├── utils/
│   ├── uploads/
│   ├── ai/
│   │   ├── providers/
│   │   ├── prompts/
│   │   ├── tools/
│   │   ├── rag/
│   │   └── agents/
│   ├── tests/
│   ├── server.js
│   └── package.json
│
├── docs/
│   ├── PROJECT_MASTER_DOCUMENT.md
│   ├── API_DOCUMENTATION.md
│   └── DATABASE_DESIGN.md
│
├── docker-compose.yml
└── README.md
```

**Note:** This is our target structure, not the current implementation. We will create folders as required.

---

# 7. DATABASE PLANNING

## MongoDB Collections

- users
- conversations
- messages
- medicalDocuments
- documentChunks
- notifications
- aiInteractionLogs

## MySQL Tables

- departments
- doctorDetails
- patientDetails
- appointments
- appointmentSlots
- prescriptions
- medicalRecords

We will define the exact schema, relationships, indexes and data ownership before implementing each module.

---

# 8. SECURITY AND RESPONSIBLE AI

Security is especially important in healthcare applications.

We will implement:

1. Password hashing.
2. JWT authentication.
3. Role-based access control.
4. Patient data access restrictions.
5. Input validation.
6. API rate limiting.
7. Secure file uploads.
8. Environment-based API keys.
9. Protection against unauthorized access.
10. Audit logging.
11. Sensitive-data protection.
12. Prompt injection defenses.
13. AI output validation.
14. Document access permissions.
15. Human approval for sensitive actions.

We will avoid sending unnecessary patient information to external AI providers.

AI will provide informational assistance and will not replace healthcare professionals.

---

# 9. TESTING STRATEGY

| Testing area      | Tool / Method                 |
| ----------------- | ----------------------------- |
| Backend APIs      | Postman                       |
| API documentation | Swagger                       |
| Frontend          | Browser testing               |
| Unit tests        | Jest / Vitest                 |
| Integration tests | Supertest                     |
| Database          | MongoDB Compass / MySQL       |
| AI API            | Provider API testing          |
| RAG               | Retrieval and citation checks |
| Agent workflows   | Scenario-based testing        |
| Deployment        | Production testing            |

We will test:

- Successful requests
- Invalid inputs
- Unauthorized requests
- API errors
- Edge cases
- AI hallucinations
- Incorrect document retrieval
- Agent workflow failures

---

# 10. CURRENT PROJECT PROGRESS TRACKER

We will update this section after every completed module.

| Module                       | Current Status       |
| ---------------------------- | -------------------- |
| Node.js setup                | Completed            |
| Express setup                | Completed            |
| MongoDB connection           | Implemented          |
| Mongoose schema              | Completed            |
| User CRUD APIs               | Completed            |
| Request validation           | Implemented          |
| Duplicate email handling     | Implemented          |
| Invalid ID handling          | Implemented          |
| Centralized error middleware | Implemented          |
| `/api/test-error` exercise   | Pending verification |
| Authentication               | Pending              |
| Authorization                | Pending              |
| React frontend               | Pending              |
| UI design                    | Pending              |
| Admin dashboard              | Pending              |
| Doctor dashboard             | Pending              |
| Patient dashboard            | Pending              |
| Staff dashboard              | Pending              |
| Healthcare CRUD screens      | Pending              |
| Advanced backend             | Pending              |
| Generative AI                | Pending              |
| RAG                          | Pending              |
| Agentic AI                   | Pending              |
| Real-time features           | Pending              |
| Docker and CI/CD             | Pending              |
| Cloud deployment             | Pending              |

**Last confirmed learning checkpoint:** Phase 2 – Error Handling.

Existing backend files:

- `server.js`
- `config/db.js`
- `routes/userRoutes.js`
- `middleware/errorMiddleware.js`
- Mongoose user schema/model

We will verify actual files before changing any progress status.

---

# 11. INTERVIEW PREPARATION

We will prepare interview questions alongside development.

## Full Stack

- What is Node.js?
- How does Express work?
- What is middleware?
- What is MVC?
- What is REST API?
- What is JWT?
- Authentication vs authorization?
- MongoDB vs MySQL?
- What is pagination?
- What is indexing?

## Frontend

- What is React?
- What are components?
- Props vs state?
- What is useEffect?
- What is Context API?
- What is React Router?
- What are protected routes?
- What is TypeScript?
- How does Axios work?

## Generative AI

- What is Generative AI?
- What is an LLM?
- What is prompt engineering?
- What are tokens?
- What is temperature?
- What are embeddings?
- What is RAG?
- What is semantic search?
- What is a vector database?
- What is reranking?
- What is hallucination?

## Agentic AI

- What is an AI agent?
- Chatbot vs agent?
- What is tool calling?
- What is function calling?
- What is LangGraph?
- What are nodes and edges?
- What is a multi-agent workflow?
- What is human-in-the-loop?

## DevOps

- What is Docker?
- What is a container?
- What is CI/CD?
- What is GitHub Actions?
- What is cloud deployment?
- What is Vertex AI?

We will practice one question at a time, including MCQs and practical interview exercises.

---

# 12. DEVELOPMENT RULES

1. Learn concepts before implementing them.
2. Do not skip fundamentals.
3. Use separate files for separate concepts.
4. Understand code line by line.
5. Follow professional folder structures.
6. Test every API.
7. Never blindly copy code.
8. Maintain Git history.
9. Update this document after completing each phase.
10. Never mark incomplete work as completed.
11. Build features incrementally.
12. Explain why every technology is required.
13. Build functional UI, not just static screens.
14. Connect frontend and backend properly.
15. Test every AI feature before considering it complete.

## Our Development Method

**Learn → Understand → Plan → Design UI → Implement Backend → Integrate Frontend → Test → Revise → Update Progress.**

---

# 13. PROJECT COMPLETION CRITERIA

The application will be considered complete when:

- Authentication and authorization work.
- All major healthcare modules work.
- All planned frontend screens are functional.
- React frontend communicates with backend APIs.
- MongoDB and MySQL integrations work.
- AI chatbot is integrated.
- RAG returns grounded answers and citations.
- Agentic AI workflows work with authorized tools.
- Real-time dashboards work.
- Security and validation are implemented.
- APIs are documented.
- Automated tests are available.
- Docker setup works.
- CI/CD pipeline works.
- Application is deployed.
- GitHub repository has professional documentation.
- We can confidently demonstrate and explain the application.

---

# 14. IMMEDIATE NEXT STEPS

We will continue from our existing progress.

**Step 1 – Finish Phase 2**

- Test `/api/test-error`.
- Understand `next(error)`.
- Verify centralized error handling.

**Step 2 – Revise Phase 1 and Phase 2**

- Practice questions.
- Interview questions.
- MCQs.
- Practical API testing.

**Step 3 – Start Phase 3**

- Learn authentication.
- Learn password hashing.
- Implement registration.
- Implement login.
- Learn JWT.
- Implement authorization.

**Step 4 – Build the frontend**

- Start React with Vite.
- Create the UI foundation.
- Build authentication screens.
- Create role-based dashboards.
- Connect backend APIs.

**Step 5 – Complete healthcare modules**

**Step 6 – Learn and integrate Generative AI**

**Step 7 – Implement RAG and Agentic AI**

**Step 8 – Implement real-time features**

**Step 9 – Docker, CI/CD and deployment**

---

# FINAL PROJECT GOAL

By the end, we want to have one complete enterprise-style Full Stack AI Healthcare application demonstrating practical skills in:

- React.js
- JavaScript
- TypeScript
- HTML5 and CSS3
- Material UI
- Node.js
- Express.js
- MongoDB
- MySQL
- REST APIs
- Authentication and Authorization
- Generative AI
- Gemini / OpenAI
- Prompt Engineering
- LLMs
- RAG
- Embeddings
- Vector Databases
- Semantic Search
- LangGraph
- Agentic AI
- WebSockets
- Docker
- Git and GitHub
- CI/CD
- AWS / Google Cloud

**OUR PRINCIPLE:**

LEARN → UNDERSTAND → IMPLEMENT → TEST → REVISE → UPDATE PROGRESS.

**This document is our single source of truth for the project roadmap, frontend UI, backend development, AI integration and progress tracking.**
