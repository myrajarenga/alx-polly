# Simple Python REST API

A simple Flask-based REST API with two main endpoints for managing items.

## Features

- **GET /api/items** - Retrieve all items
- **POST /api/items** - Create a new item
- **GET /api/health** - Health check endpoint

## Setup

1. **Install Python dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

2. **Run the API:**
   ```bash
   python app.py
   ```

3. **Access the API:**
   - API will be available at: `http://localhost:5000`
   - Health check: `http://localhost:5000/api/health`
   - Get items: `http://localhost:5000/api/items`

## API Endpoints

### GET /api/items
Retrieve all items.

**Response:**
```json
{
  "success": true,
  "data": [
    {"id": 1, "name": "Item 1", "description": "First item"},
    {"id": 2, "name": "Item 2", "description": "Second item"}
  ],
  "count": 2
}
```

### POST /api/items
Create a new item.

**Request Body:**
```json
{
  "name": "New Item",
  "description": "Optional description"
}
```

**Response:**
```json
{
  "success": true,
  "data": {"id": 3, "name": "New Item", "description": "Optional description"},
  "message": "Item created successfully"
}
```

### GET /api/health
Health check endpoint.

**Response:**
```json
{
  "status": "healthy",
  "message": "API is running"
}
```

## Testing with curl

```bash
# Get all items
curl http://localhost:5000/api/items

# Create a new item
curl -X POST http://localhost:5000/api/items \
  -H "Content-Type: application/json" \
  -d '{"name": "Test Item", "description": "Test description"}'

# Health check
curl http://localhost:5000/api/health
```
