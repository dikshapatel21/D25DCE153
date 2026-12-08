# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Performance Comparison: Lazy Loading

The Agent Panel is loaded using React.lazy() and Suspense.
This reduces the need to include the Agent Panel code in the
main JavaScript bundle during the initial application load.

| Build | Main JavaScript Bundle Size | AgentPanel Chunk Size |
|---|---:|---:|
| Before Lazy Loading | 265.56 KB | Included in main bundle |
| After Lazy Loading | 264.93 KB | 2.62 KB |

### Result

- Before lazy loading, AgentPanel was included in the main JavaScript bundle.
- After lazy loading, AgentPanel was moved into a separate JavaScript chunk.
- The AgentPanel chunk is requested when the Agent Panel page is opened.
- React.lazy() and Suspense are used to implement lazy loading.

## Task 3: Express REST API, Middleware and JWT Authentication

### Richardson Maturity Model: Level 2

The API uses separate resource URIs (`/hubs`, `/parcels`) with correct HTTP verbs (GET, POST, PATCH) and meaningful status codes.
It is not Level 3 because responses contain no hypermedia links (HATEOAS) telling the client which actions are available next.

### Setup

Requires Node.js and a running MongoDB (local or Atlas).

```bash
cd backend
npm install
# check MONGODB_URI and JWT_SECRET in backend/.env (see .env.example)
npm run seed     # adds sample hubs
npm run dev
```

Frontend (second terminal, from the project root): `npm install` then `npm run dev`.

### Create the accounts

Register both through `POST /api/v1/auth/register`:

```json
{ "email": "customer@example.com", "password": "123456" }
{ "email": "agent@example.com", "password": "123456" }
```

Then promote the agent directly in MongoDB (`mongosh swiftparcel`, or edit the document in Compass) and log in again:

```js
db.users.updateOne({ email: "agent@example.com" }, { $set: { role: "agent" } })
```

### Endpoints

| Method | Endpoint | Access |
|---|---|---|
| POST | /api/v1/auth/register | Public |
| POST | /api/v1/auth/login | Public |
| GET | /api/v1/hubs | Public |
| PATCH | /api/v1/hubs/:id | Agent |
| POST | /api/v1/parcels | Customer |
| GET | /api/v1/parcels/my | Customer |
| PATCH | /api/v1/parcels/:id/cancel | Owner only |
| PATCH | /api/v1/parcels/:id/status | Agent |

Status flow: booked → in-transit → out-for-delivery → delivered. Only booked parcels can be cancelled (otherwise 409).

### Testing

Import `backend/postman/SwiftParcel.postman_collection.json` into Postman or Thunder Client and run the requests in order.
Promote the agent (above) before request 03. In Thunder Client, if the tokens and IDs are not filled in automatically, copy them into the variables by hand.
