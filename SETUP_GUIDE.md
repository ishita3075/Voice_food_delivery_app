# Quick Setup Guide

## Step 1: Database Setup
```sql
-- Connect to PostgreSQL and create database
CREATE DATABASE voice_food_order;
```

## Step 2: Backend Configuration
1. Open `backend/src/main/resources/application.properties`
2. Update database credentials if needed:
   - `spring.datasource.username=your_username`
   - `spring.datasource.password=your_password`

## Step 3: Get Agora Credentials
1. Sign up at https://console.agora.io/
2. Create a new project
3. Copy your APP ID

## Step 4: Frontend Configuration
1. Navigate to `frontend/` directory
2. Copy `.env.example` to `.env`:
   ```bash
   copy .env.example .env
   ```
3. Edit `.env` and add your Agora APP ID:
   ```
   REACT_APP_AGORA_APP_ID=your_actual_app_id_here
   ```

## Step 5: Run Backend
```bash
cd backend
mvn spring-boot:run
```
Backend will start on http://localhost:8080

## Step 6: Run Frontend
Open a new terminal:
```bash
cd frontend
npm install
npm start
```
Frontend will start on http://localhost:3000

## Testing the Application

1. Open http://localhost:3000 in your browser
2. You'll see the menu and a "Start Voice Order" button
3. Click the button to start voice ordering
4. Grant microphone permission when prompted
5. Speak your order (e.g., "one Margherita pizza and two cokes")
6. Click "Stop & Process"
7. Review your parsed order and click "Confirm Order"
8. Check "Order History" to see your completed orders

## Mock Speech-to-Text Behavior

The current implementation uses a mock STT service that returns random sample transcripts. This simulates the voice-to-text conversion. To integrate a real STT service:

1. Implement a new class that extends `SpeechToTextService`
2. Replace `MockSpeechToTextService` with your implementation
3. Update the frontend to send actual audio data to the backend

## Troubleshooting

### Microphone Permission Denied
- Check browser settings to allow microphone access
- Use the manual input fallback if needed

### Backend Connection Error
- Ensure PostgreSQL is running
- Verify database credentials in `application.properties`
- Check if port 8080 is available

### Frontend Build Issues
- Delete `node_modules` and run `npm install` again
- Clear npm cache: `npm cache clean --force`

### Agora Connection Issues
- Verify your APP ID is correct in `.env`
- Check browser console for detailed error messages
- Ensure you're using a supported browser (Chrome, Firefox, Safari)
