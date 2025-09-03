# 🏡 Listing Explorer – Real Estate Search Platform

A SaaS platform for **property/real estate listings** with advanced **geospatial search** (bounding box).  
Built with **Golang + Fiber**, **Next.js**, **MongoDB**, **Redis**, and deployed using **Docker Compose**.

---

## 🚀 Tech Stack

- **Backend:** Golang + Fiber (REST API, business logic)
- **Frontend:** Next.js (SSR/CSR, Map UI, property listings)
- **Database:** MongoDB (with **2dsphere index** for geospatial queries)
- **Cache:** Redis (for search results, session caching, rate limiting)
- **Deployment:** Docker Compose (multi-service setup)

---

## ✅ Features

- 🗺️ Geospatial property search (bounding box)
- ⚡ Cache each **tile** independently in Redis.
- 📊 MongoDB indexes for optimized queries
- 🐳 Easy deployment via Docker Compose

---

## 📂 Project Structure

```
.
├── backend/           # Golang Fiber backend
│   ├── main.
│   └── internal/
│       ├── delivery/
│       ├── entity/
│       ├── model/
│       ├── repository/
│       ├── usecase/
│       └── utils/
│
├── frontend/          # Next.js frontend
│   ├── app/
│   └── public/
│
├── docker-compose.yml # Multi-service setup
└── README.md
```

---

## ⚙️ Setup & Installation

### 1. Clone Repository

```bash
git clone https://github.com/atta89/listing-explorer.git
cd listing-explorer
```

### 2. Configure Environment

#### Backend (`backend/config.json`)

```bash
cp config.template.json config.json
```

#### Frontend (`frontend/.env`)

```bash
cp .env.template .env
```

### 3. Run with Docker Compose

```bash
docker-compose up --build
```

This will start:

- **Backend** (Golang Fiber, port `8000`)
- **Frontend** (Next.js, port `3000`)
- **MongoDB** (port `27017`)
- **Redis** (port `6379`)

---

## 🗺️ Geospatial Search

MongoDB collection uses **2dsphere index**:

```js
db.listings.createIndex({ coordinate: "2dsphere" });
```

Example query for bounding box:

```js
db.listings.find({
  coordinate: {
    $geoWithin: {
      $box: [
        [minLng, minLat],
        [maxLng, maxLat],
      ],
    },
  },
});
```

---

## 🔥 API Endpoints

### `GET /listings`

Query listing inside a bounding box.

**Parameters:**

- `min_lat`: Minimum latitude
- `min_lng`: Minimum longitude
- `max_lat`: Maximum latitude
- `max_lng`: Maximum longitude
- `zoom`: Zoom level

**Example:**

```bash
curl "http://localhost:8000/api/listings?min_lat=-7.01&min_lng=110.38&max_lat=-7.00&max_lng=110.39"
```

**Response:**

```json
{
  "data": [
    {
      "dp_id": "9191123128960294883",
      "price": 1050000000,
      "coordinate": {
        "type": "Point",
        "coordinates": [106.8464926, -6.2231923]
      }
    },
    ...
  ]
}
```

---

## Tile Caching

- The world is divided into **tiles** at a given zoom level.
- Each tile is cached in Redis as an independent key (`tile:{z}:{x}:{y}`).
- When querying:
  1. Compute which tiles intersect the bounding box.
  2. Fetch from Redis if available (`MGET` for batch).
  3. For missing tiles, query MongoDB once with `$or` over all tile boxes, then store each tile in Redis.
- Ensures consistent caching and avoids duplicate results.

---

## 💻 Development

### Run Backend (without Docker)

```bash
cd backend
go mod tidy
go run main.go
```

### Run Frontend (without Docker)

```bash
cd frontend
bun install
bun run dev
```

---

## 📜 License

MIT © 2025 atta89
