# ApplyTrack

A full-stack MERN application for organising job applications in one place. Track the companies and roles you apply to, monitor hiring stages, record interview details, and review application statistics from a dashboard.

**Repository:** https://github.com/yash-damani07/ApplyTrack

## Features

- Create, view, update, and delete job application records.
- Track application stages: Applied, Shortlisted, Interview, Selected, and Rejected.
- Record company, role, application date, interview date, location, salary/stipend, job-posting URL, and notes.
- Dashboard statistics showing total applications and counts by status.
- Recent applications view (up to five records).
- Search applications by company or role.
- Filter applications by status.
- Client-side form validation and user-facing API/network error messages.
- Responsive React interface with navigation, forms, tables, loading states, and empty states.

## Technology stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite 8, Axios, Lucide React |
| Backend | Node.js, Express 5 |
| Database | MongoDB Atlas, Mongoose |
| Development / quality | Code0 VS Code extension, Nodemon, Oxlint |

## Application architecture

```text
ApplyTrack/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── applicationController.js
│   ├── middleware/
│   │   └── errorMiddleware.js
│   ├── models/
│   │   └── Application.js
│   ├── routes/
│   │   └── applicationRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
│
└── .gitignore
```

The React frontend sends HTTP requests through an Axios service layer to the Express API. Express routes call controller functions, which use the Mongoose Application model to read and write documents in MongoDB.

## Data model

Each application document can contain:

- `company` — required company name (maximum 100 characters).
- `role` — required job role (maximum 100 characters).
- `status` — Applied, Shortlisted, Interview, Selected, or Rejected.
- `applicationDate` — application date.
- `interviewDate` — optional interview date.
- `location` — location or work arrangement (maximum 100 characters).
- `salary` — optional non-negative numeric amount.
- `jobUrl` — optional HTTP/HTTPS job-posting URL (maximum 500 characters).
- `notes` — optional notes (maximum 1,000 characters).
- `createdAt`, `updatedAt` — timestamps maintained by Mongoose.

## API endpoints

The backend runs on port `5000` by default. All application endpoints are prefixed with `/api/applications`.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Check API availability |
| GET | `/api/applications` | List applications; supports `search` and `status` query parameters |
| GET | `/api/applications/stats` | Get total and status-wise counts |
| GET | `/api/applications/:id` | Retrieve one application |
| POST | `/api/applications` | Create an application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

Successful create requests return HTTP 201. Validation and malformed-request errors are returned as JSON by the centralized error middleware.

## Prerequisites

- Node.js and npm.
- A MongoDB Atlas cluster, or another MongoDB connection string accessible to your machine.
- Git.

## Local setup

Clone the repository:

```bash
git clone https://github.com/yash-damani07/ApplyTrack.git
cd ApplyTrack
```

### 1. Configure and start the backend

Install backend dependencies:

```bash
cd backend
npm install
```

Create your local environment file from the example.

PowerShell:

```powershell
Copy-Item .env.example .env
```

macOS/Linux:

```bash
cp .env.example .env
```

Edit `backend/.env` and set your MongoDB connection string:

```env
PORT=5000
FRONTEND_URL=http://localhost:5173
MONGO_URI=your_mongodb_connection_string
```

The application selects the `applytrack` database through its Mongoose connection configuration. In MongoDB Atlas, ensure the IP address of the machine running the backend is permitted in the cluster's Network Access list.

Start the backend in development mode:

```bash
npm run dev
```

The API should be available at `http://localhost:5000`. Check `http://localhost:5000/api/health` for the health response.

### 2. Configure and start the frontend

Open a second terminal from the repository root:

```bash
cd frontend
npm install
```

Create the frontend environment file.

PowerShell:

```powershell
Copy-Item .env.example .env
```

macOS/Linux:

```bash
cp .env.example .env
```

The default frontend variable is:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the Vite development server:

```bash
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

Keep the backend and frontend terminals running while using the app.

## Testing and quality checks

The development verification report recorded the following checks:

- Backend syntax checks across six JavaScript files: passed.
- Frontend production build (`npm run build`): passed.
- Frontend Oxlint: zero errors; three pre-existing warnings in untouched code were reported.
- Error-middleware unit checks (15): passed.
- HTTP wiring checks (9): passed.
- Controller checks (12, using a stubbed model): passed.
- Live API checks against the development MongoDB database (13), followed by three boot checks: passed. The temporary test record was deleted after testing.

The automated checks were run during development with Code0-assisted work. A manual browser click-through is still recommended after setup to verify the interface in your own browser.

To run the frontend checks locally:

```bash
cd frontend
npm run lint
npm run build
```

To run the backend in development mode:

```bash
cd backend
npm run dev
```

## Code0 AI development experience

The Code0 VS Code extension was used as a development assistant. Its suggestions and edits were reviewed against the project code and tested where possible.

1. **MERN code review:** Asked Code0 to inspect frontend components, API service calls, Express routes/controllers, the Mongoose model, and error handling. Findings were checked against the working tree and CRUD tests.
2. **Validation and security review:** Used Code0 to review application/interview date and salary validation, CORS configuration, and the JSON request-size limit. The suggested changes were inspected and checked against the code.
3. **Environment configuration review:** Asked Code0 to inspect `backend/.env.example`, `frontend/.env.example`, and `.gitignore`. Confirmed the documented variables match the application configuration and that local environment files are excluded from Git.
4. **Frontend integration review:** Asked Code0 to compare React state and API usage with the Express endpoints. Search/filter data flow was independently inspected in `App.jsx` and `Applications.jsx`; filtering remains centralised in `App.jsx`.
5. **Debugging, refactoring, and test assistance:** Used Code0 to address error-middleware behaviour, request validation, safer query handling, delete-request protection, partial dashboard-data failures, and network error messaging. The resulting changes were reviewed and supported by the test results listed above.

Code0 was used as an assistant, not as a replacement for verification. Test outcomes and remaining limitations are reported separately.

## Security and known limitations

- **Authentication is not implemented.** This is currently a personal/local development project. Do not expose the backend or real application data to the public internet until authentication, authorisation, and per-user data ownership are implemented.
- The API currently returns the full application collection. Pagination should be considered if the dataset grows substantially.
- Keep real credentials in local `.env` files. Never commit `backend/.env`, `frontend/.env`, MongoDB connection strings, or API keys.
- The committed `.env.example` files contain placeholders/defaults only. Copy them to local `.env` files and provide your own values.
- MongoDB Atlas Network Access must permit the backend machine's IP address when using Atlas.

## Screenshots and demonstration

Add genuine screenshots of the running application to `docs/screenshots/` before final assessment submission. Suggested captures:

- Dashboard overview.
- Applications list with search and status filtering.
- Add/edit application form.
- Validation or empty-search state.

A live hosted demonstration has not been configured in this repository. Do not treat the local development URL as a public demo link.

## Future improvements

- User authentication and per-user application ownership.
- Pagination and server-side filtering for larger datasets.
- Interview reminders and follow-up tracking.
- Deployment configuration and automated CI checks.

## License

No open-source license has been added. All rights are reserved by the repository owner unless a license is added explicitly.
