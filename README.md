# School Management API

A RESTful API built with **Node.js**, **Express.js**, and **MySQL** for managing school data. Schools can be added and retrieved sorted by proximity to any given location using the **Haversine formula**.

---

## Project Structure

```
school-management/
├── config/
│   └── db.js                  # MySQL connection pool
├── controllers/
│   └── schoolController.js    # Business logic + Haversine distance
├── db/
│   └── init.js                # Auto-create schools table on boot
├── middleware/
│   └── validators.js          # Input validation rules
├── routes/
│   └── schoolRoutes.js        # Route definitions
├── server.js                  # App entry point
├── .env.example               # Environment variable template
└── SchoolManagement.postman_collection.json
```

---

## Getting Started

### 1. Clone and install dependencies

```bash
git clone <your-repo-url>
cd school-management
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env
```

Edit `.env` with your MySQL credentials:

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=school_management
```

### 3. Create the database

```sql
CREATE DATABASE school_management;
```

> The `schools` table is created **automatically** when the server starts.

### 4. Start the server

```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

---

## API Reference

### Health Check

```
GET /
```

**Response:**
```json
{
  "success": true,
  "message": "School Management API is running",
  "version": "1.0.0"
}
```

---

### Add School

```
POST /addSchool
Content-Type: application/json
```

**Request Body:**

| Field     | Type   | Required | Description                     |
|-----------|--------|----------|---------------------------------|
| name      | string | ✅        | School name (2–255 chars)       |
| address   | string | ✅        | Full address (5–500 chars)      |
| latitude  | float  | ✅        | Valid latitude (-90 to 90)      |
| longitude | float  | ✅        | Valid longitude (-180 to 180)   |

**Example Request:**
```json
{
  "name": "Delhi Public School",
  "address": "Mathura Road, New Delhi, Delhi 110003",
  "latitude": 28.5672,
  "longitude": 77.2100
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "School added successfully",
  "data": {
    "id": 1,
    "name": "Delhi Public School",
    "address": "Mathura Road, New Delhi, Delhi 110003",
    "latitude": 28.5672,
    "longitude": 77.21
  }
}
```

---

### List Schools (Sorted by Proximity)

```
GET /listSchools?latitude=<lat>&longitude=<lon>
```

**Query Parameters:**

| Parameter | Type  | Required | Description            |
|-----------|-------|----------|------------------------|
| latitude  | float | ✅        | User's current latitude  |
| longitude | float | ✅        | User's current longitude |

**Example Request:**
```
GET /listSchools?latitude=28.6139&longitude=77.2090
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Schools fetched and sorted by proximity",
  "user_location": { "latitude": 28.6139, "longitude": 77.209 },
  "total": 2,
  "data": [
    {
      "id": 1,
      "name": "Delhi Public School",
      "address": "Mathura Road, New Delhi",
      "latitude": 28.5672,
      "longitude": 77.21,
      "distance_km": 5.21
    }
  ]
}
```

---

## Distance Calculation

Schools are sorted using the **Haversine formula**, which calculates the great-circle distance between two points on a sphere given their latitude and longitude.

```
a = sin²(Δlat/2) + cos(lat1) × cos(lat2) × sin²(Δlon/2)
distance = 2 × R × atan2(√a, √(1−a))
```

Where **R = 6371 km** (Earth's mean radius).

---

## Postman Collection

Import `SchoolManagement.postman_collection.json` into Postman to test all endpoints with pre-built example requests and documented responses.

Set the `base_url` variable to your deployed server URL before testing.

---

## Deployment (Render / Railway)

1. Push code to GitHub
2. Create a new Web Service on [Render](https://render.com) or [Railway](https://railway.app)
3. Add environment variables from `.env.example`
4. Set start command: `npm start`
5. Provision a MySQL database and update `DB_*` variables
