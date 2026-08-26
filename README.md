# Bangalore Pincode Explorer

A simple full-stack app that maps Bangalore pincodes to area names.

## Tech stack
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js + Express
- API: REST endpoint

## Run locally

### 1. Start the backend
```bash
cd backend
npm install
npm start
```

The API runs at `http://localhost:3000`.

### 2. Open the frontend
Open `frontend/index.html` in a browser.

Try pincodes such as `560001`, `560034`, `560066`, or `560100`.

## API
`GET /api/pincode/:pincode`

Example:
`GET http://localhost:3000/api/pincode/560034`

Returns:
```json
{"pincode":"560034","areas":["Koramangala"]}
```

## Notes
The included dataset is a compact demo dataset. For production use, it should be replaced with a verified postal dataset or an authoritative postal API.
