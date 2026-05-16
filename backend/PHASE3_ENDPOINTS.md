# Phase 3: Properties, Bookings & Reviews - API Endpoints

## PROPERTY ENDPOINTS

### 1. Create Property (Host Only)
**POST** `/api/properties/create`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Beautiful Beachfront Villa",
  "description": "Stunning villa with ocean views, private pool...",
  "address": "123 Beach Road",
  "city": "Miami",
  "country": "USA",
  "location": {
    "type": "Point",
    "coordinates": [-80.1938, 25.7907]
  },
  "pricePerNight": 250,
  "propertyType": "Villa",
  "bedrooms": 4,
  "bathrooms": 3,
  "maxGuests": 8,
  "amenities": ["WiFi", "Pool", "Kitchen", "Parking"],
  "instantBooking": true,
  "cancellationPolicy": "Flexible"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Property created successfully",
  "property": {
    "_id": "507f1f77bcf86cd799439011",
    "hostId": "507f1f77bcf86cd799439012",
    "title": "Beautiful Beachfront Villa",
    "pricePerNight": 250,
    "bedrooms": 4,
    "bathrooms": 3,
    "maxGuests": 8,
    "averageRating": 0,
    "totalReviews": 0,
    "isAvailable": true,
    "createdAt": "2026-05-16T04:00:00.000Z"
  }
}
```

---

### 2. Get All Properties (Paginated & Filtered)
**GET** `/api/properties/all?city=Miami&minPrice=100&maxPrice=500&bedrooms=2&sort=-pricePerNight&page=1&limit=10`

**Query Parameters:**
- `city` - Filter by city name (case-insensitive)
- `minPrice` - Minimum price per night
- `maxPrice` - Maximum price per night
- `bedrooms` - Number of bedrooms
- `bathrooms` - Number of bathrooms
- `maxGuests` - Minimum guest capacity
- `amenities` - Array of amenities
- `sort` - Sort field (default: `-createdAt`)
- `page` - Page number (default: 1)
- `limit` - Results per page (default: 10)

**Response (200 OK):**
```json
{
  "success": true,
  "count": 10,
  "total": 157,
  "page": 1,
  "pages": 16,
  "properties": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "title": "Beautiful Beachfront Villa",
      "description": "...",
      "city": "Miami",
      "pricePerNight": 250,
      "bedrooms": 4,
      "bathrooms": 3,
      "maxGuests": 8,
      "averageRating": 4.8,
      "totalReviews": 25,
      "hostId": {
        "_id": "507f1f77bcf86cd799439012",
        "name": "John Host",
        "profilePicture": "https://..."
      }
    }
  ]
}
```

---

### 3. Search Nearby Properties (Geospatial)
**GET** `/api/properties/nearby?longitude=-80.1938&latitude=25.7907&radius=5`

**Query Parameters:**
- `longitude` - Center longitude coordinate (required)
- `latitude` - Center latitude coordinate (required)
- `radius` - Search radius in kilometers (default: 5)

**Response (200 OK):**
```json
{
  "success": true,
  "count": 8,
  "radius": "5km",
  "properties": [...]
}
```

---

### 4. Get Property Details
**GET** `/api/properties/:id`

**Response (200 OK):**
```json
{
  "success": true,
  "property": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Beautiful Beachfront Villa",
    "description": "...",
    "location": { "type": "Point", "coordinates": [-80.1938, 25.7907] },
    "address": "123 Beach Road",
    "city": "Miami",
    "country": "USA",
    "pricePerNight": 250,
    "propertyType": "Villa",
    "bedrooms": 4,
    "bathrooms": 3,
    "maxGuests": 8,
    "amenities": ["WiFi", "Pool", "Kitchen", "Parking"],
    "images": [
      { "url": "https://...", "publicId": "..." }
    ],
    "averageRating": 4.8,
    "totalReviews": 25,
    "isAvailable": true,
    "hostId": {
      "_id": "507f1f77bcf86cd799439012",
      "name": "John Host",
      "email": "host@example.com",
      "profilePicture": "https://...",
      "phoneNumber": "+1234567890",
      "bio": "Professional host with 5+ years experience"
    }
  }
}
```

---

### 5. Update Property (Host Only)
**PUT** `/api/properties/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "title": "Updated Villa Title",
  "pricePerNight": 300,
  "maxGuests": 10,
  "amenities": ["WiFi", "Pool", "Kitchen", "Parking", "Gym"],
  "instantBooking": false
}
```

---

### 6. Delete Property (Host Only - Soft Delete)
**DELETE** `/api/properties/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Property deleted successfully"
}
```

---

### 7. Get Host's Properties
**GET** `/api/properties/host/my-properties`

**Headers:**
```
Authorization: Bearer <token>
```

---

### 8. Add Property to Wishlist
**POST** `/api/properties/wishlist/:propertyId`

**Headers:**
```
Authorization: Bearer <token>
```

---

### 9. Remove from Wishlist
**DELETE** `/api/properties/wishlist/:propertyId`

**Headers:**
```
Authorization: Bearer <token>
```

---

### 10. Get User's Wishlist
**GET** `/api/properties/user/wishlist`

**Headers:**
```
Authorization: Bearer <token>
```

---

## BOOKING ENDPOINTS

### 1. Create Payment Intent (Stripe)
**POST** `/api/bookings/payment-intent`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "propertyId": "507f1f77bcf86cd799439011",
  "checkInDate": "2026-06-01",
  "checkOutDate": "2026-06-08",
  "numberOfGuests": 4
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "clientSecret": "pi_1234567890...",
  "paymentIntentId": "pi_1234567890",
  "pricing": {
    "pricePerNight": 250,
    "nights": 7,
    "subTotal": 1750,
    "serviceFee": 175,
    "taxAmount": 153,
    "totalPrice": 2078
  }
}
```

---

### 2. Create Booking (After Payment)
**POST** `/api/bookings/create`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "propertyId": "507f1f77bcf86cd799439011",
  "checkInDate": "2026-06-01",
  "checkOutDate": "2026-06-08",
  "numberOfGuests": 4,
  "paymentIntentId": "pi_1234567890",
  "specialRequests": "High floor preferred",
  "guestMessage": "Excited to stay at your beautiful property!"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Booking created successfully",
  "booking": {
    "_id": "507f1f77bcf86cd799439020",
    "propertyId": "507f1f77bcf86cd799439011",
    "guestId": "507f1f77bcf86cd799439010",
    "hostId": "507f1f77bcf86cd799439012",
    "checkInDate": "2026-06-01",
    "checkOutDate": "2026-06-08",
    "numberOfGuests": 4,
    "numberOfNights": 7,
    "pricePerNight": 250,
    "subTotal": 1750,
    "serviceFee": 175,
    "taxAmount": 153,
    "totalPrice": 2078,
    "status": "pending",
    "paymentIntentId": "pi_1234567890",
    "transactionId": "ch_1234567890"
  }
}
```

---

### 3. Get My Bookings (Guest)
**GET** `/api/bookings/my-bookings`

**Headers:**
```
Authorization: Bearer <token>
```

---

### 4. Get Host's Bookings
**GET** `/api/bookings/host/my-bookings`

**Headers:**
```
Authorization: Bearer <token>
```

---

### 5. Get Booking Details
**GET** `/api/bookings/:id`

**Headers:**
```
Authorization: Bearer <token>
```

---

### 6. Update Booking Status (Host)
**PUT** `/api/bookings/:id/status`

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "status": "confirmed"
}
```

**Valid Status Values:** `confirmed`, `cancelled`, `completed`

---

### 7. Cancel Booking (Guest)
**POST** `/api/bookings/:id/cancel`

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "reason": "Personal emergency"
}
```

---

### 8. Host Respond to Booking
**PUT** `/api/bookings/:id/respond`

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "status": "confirmed",
  "hostResponse": "Welcome! We're excited to host you. Check-in after 3 PM."
}
```

---

### 9. Get All Bookings (Admin)
**GET** `/api/bookings/admin/all?status=pending&page=1&limit=10`

**Headers:**
```
Authorization: Bearer <token> (Admin only)
```

---

## REVIEW ENDPOINTS

### 1. Create Review (Guest - After Completed Booking)
**POST** `/api/reviews/create`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "bookingId": "507f1f77bcf86cd799439020",
  "propertyId": "507f1f77bcf86cd799439011",
  "rating": 5,
  "title": "Amazing stay with beautiful views",
  "comment": "The property exceeded our expectations. The host was very responsive and helpful...",
  "categories": {
    "cleanliness": 5,
    "communication": 5,
    "checkIn": 5,
    "accuracy": 5,
    "location": 5,
    "value": 4
  }
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Review created successfully",
  "review": {
    "_id": "507f1f77bcf86cd799439030",
    "propertyId": "507f1f77bcf86cd799439011",
    "guestId": "507f1f77bcf86cd799439010",
    "rating": 5,
    "title": "Amazing stay with beautiful views",
    "comment": "...",
    "categories": { ... },
    "helpful": 0,
    "createdAt": "2026-06-15T10:00:00.000Z"
  }
}
```

---

### 2. Get Property Reviews (Paginated)
**GET** `/api/reviews/property/:propertyId?page=1&limit=5&sort=-createdAt`

**Response (200 OK):**
```json
{
  "success": true,
  "count": 5,
  "total": 25,
  "page": 1,
  "pages": 5,
  "reviews": [
    {
      "_id": "507f1f77bcf86cd799439030",
      "rating": 5,
      "title": "Amazing stay",
      "comment": "...",
      "guestId": {
        "_id": "507f1f77bcf86cd799439010",
        "name": "Jane Guest",
        "profilePicture": "https://..."
      },
      "helpful": 12,
      "createdAt": "2026-06-15T10:00:00.000Z"
    }
  ]
}
```

---

### 3. Get Property Rating Stats
**GET** `/api/reviews/stats/:propertyId`

**Response (200 OK):**
```json
{
  "success": true,
  "stats": {
    "totalReviews": 25,
    "averageRating": 4.8,
    "categories": {
      "cleanliness": 4.9,
      "communication": 4.8,
      "checkIn": 4.7,
      "accuracy": 4.8,
      "location": 5.0,
      "value": 4.6
    }
  }
}
```

---

### 4. Get My Reviews (Guest)
**GET** `/api/reviews/user/my-reviews`

**Headers:**
```
Authorization: Bearer <token>
```

---

### 5. Get Host's Property Reviews
**GET** `/api/reviews/host/property-reviews`

**Headers:**
```
Authorization: Bearer <token>
```

---

### 6. Update Review (Guest)
**PUT** `/api/reviews/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "rating": 4,
  "title": "Great stay",
  "comment": "Updated review text"
}
```

---

### 7. Delete Review (Guest/Admin)
**DELETE** `/api/reviews/:id`

**Headers:**
```
Authorization: Bearer <token>
```

---

### 8. Mark Review as Helpful
**POST** `/api/reviews/:id/helpful`

**Headers:**
```
Authorization: Bearer <token>
```

---

## ERROR RESPONSES

### 400 Bad Request
```json
{
  "success": false,
  "message": "All required fields must be provided"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "No token provided. Please log in."
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "Only the host can update this property"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Property not found"
}
```

### 500 Server Error
```json
{
  "success": false,
  "message": "Internal server error"
}
```

---

## IMPORTANT NOTES

1. **Authentication**: All endpoints except `/api/properties/all` and `/api/properties/nearby` require JWT token in `Authorization` header
2. **Geospatial Queries**: Coordinates must be [longitude, latitude] format
3. **Pagination**: Default page=1, limit=10
4. **Dates**: Use ISO 8601 format (YYYY-MM-DD)
5. **Role-Based Access**: Use appropriate roles (guest, host, admin)
6. **Soft Deletes**: Properties are soft-deleted (marked unavailable, not removed)
7. **Payment**: Uses Stripe API - client_secret must be used to complete payment on frontend

