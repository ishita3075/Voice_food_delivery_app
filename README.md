<<<<<<< HEAD
# Voice Food Order App

A full-stack voice-enabled food ordering application using Agora Web SDK, React, Spring Boot, and PostgreSQL.

## Tech Stack
- **Frontend**: React with Agora Web SDK
- **Backend**: Java + Spring Boot (REST APIs)
- **Database**: PostgreSQL
- **Voice**: Agora Web SDK for audio capture

## Prerequisites
- Node.js 16+ and npm
- Java 17+
- Maven 3.6+
- PostgreSQL 12+
- Agora account (get APP_ID from https://console.agora.io/)

## Setup Instructions

### Database Setup
1. Create PostgreSQL database:
```sql
CREATE DATABASE voice_food_order;
```

### Backend Setup
1. Navigate to backend directory:
```bash
cd backend
```

2. Update `src/main/resources/application.properties` with your PostgreSQL credentials

3. Run the application:
```bash
mvn spring-boot:run
```

Backend will start on `http://localhost:8080`

### Frontend Setup
1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file and add your Agora credentials:
```
REACT_APP_AGORA_APP_ID=your_agora_app_id_here
```

4. Start the development server:
```bash
npm start
```

Frontend will start on `http://localhost:3000`

## API Endpoints
- `GET /api/menu` - Get menu items
- `POST /api/order/parse` - Parse voice transcript into order items
- `POST /api/order` - Create new order
- `GET /api/order/{id}` - Get order details
- `GET /api/orders` - Get all orders

## Features
- Voice-based food ordering using Agora
- Real-time audio capture and processing
- Mock speech-to-text service (extensible for real STT)
- Order preview and editing
- Order history tracking
- Fallback to manual input if mic permission denied
=======
# Voice_food_delivery_app
>>>>>>> 61bd4130dc305edfd03b48777e88a1313d5ff0c6
