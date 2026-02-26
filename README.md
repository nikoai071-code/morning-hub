# Morning Growth Hub

A minimal productivity web application for daily planning, habit tracking, and journaling. Built with React + Vite frontend and Node.js backend.

## Features

### 📅 Daily Plan
- Generate 3 daily tasks in categories: English, Web/AI, Health/Mental
- Automatic daily generation or manual "Generate plan" button
- Mark tasks as Done or Skip
- Add custom tasks manually
- AI-powered suggestions (with API key) or local fallback templates

### ✅ Habits
- Create custom habits
- Toggle daily completion
- Track streaks and weekly completion percentage
- Visual indicators for today's status

### 📔 Journal
- Two daily prompts:
  - "What blocked me today?"
  - "What is one small step for tomorrow?"
- Save and organize entries by date
- Browse previous entries
- Export/import journal data

### 🤖 AI Integration (Optional)
- Add your AI API key in settings for enhanced features
- Generate personalized daily plans
- Create English exercises
- Get coding project ideas
- Works fully with local templates if no API key provided

### 🎨 UI/UX
- Clean, minimal dashboard design
- Dark mode support
- Mobile responsive
- Accessibility features (keyboard navigation, ARIA labels, focus states)
- Loading and error states

### 💾 Data Management
- Export all data as JSON
- Import data from backup
- Clear all data option
- Local storage for MVP (prepared for future database)

## Tech Stack

**Frontend:**
- React 18
- Vite
- CSS Variables (for theming)
- Lucide React (icons)

**Backend:**
- Node.js
- Express.js
- CORS support
- Environment variables

**Data Storage:**
- localStorage (MVP)
- Ready for database integration

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### 1. Clone the Repository
```bash
git clone <repository-url>
cd morning-growth-hub
```

### 2. Install Dependencies

**Frontend:**
```bash
cd frontend
npm install
```

**Backend:**
```bash
cd ../backend
npm install
```

### 3. Environment Setup (Backend)

Create a `.env` file in the `backend` directory:
```bash
cp .env.example .env
```

Edit `.env` to add your AI API key (optional):
```
PORT=3001
NODE_ENV=development
AI_API_KEY=your_api_key_here
```

### 4. Start the Application

**Start the backend server:**
```bash
cd backend
npm start
# or for development with auto-restart:
npm run dev
```

**Start the frontend:**
```bash
cd frontend
npm run dev
```

### 5. Access the Application

- Frontend: http://localhost:5173 (or as shown in terminal)
- Backend API: http://localhost:3001
- Health check: http://localhost:3001/api/health

## Usage

### Daily Plan
1. Navigate to "Daily Plan"
2. Tasks automatically generate for today or click "Generate Plan"
3. Mark tasks as Done or Skip
4. Add custom tasks using the input field

### Habits
1. Go to "Habits" tab
2. Add new habits with the input field
3. Click "Mark Done" to complete today's habit
4. View streaks and weekly completion stats

### Journal
1. Open "Journal" tab
2. Select today's date (default) or browse previous dates
3. Respond to the two daily prompts
4. Save your entry
5. Browse previous entries in the list below

### Settings
1. Access "Settings" tab
2. Add AI API key for enhanced features (optional)
3. Export/import your data
4. Clear all data if needed

## API Endpoints

### Health Check
```
GET /api/health
```

### Generate Tasks
```
POST /api/generate-tasks
Content-Type: application/json

{
  "categories": ["english", "web/ai", "health/mental"],
  "apiKey": "your_api_key" // optional
}
```

### Generate English Exercise
```
POST /api/generate-english-exercise
Content-Type: application/json

{
  "difficulty": "intermediate", // optional
  "apiKey": "your_api_key" // optional
}
```

### Generate Coding Idea
```
POST /api/generate-coding-idea
Content-Type: application/json

{
  "skillLevel": "intermediate", // optional
  "apiKey": "your_api_key" // optional
}
```

## Data Structure

### Tasks
```javascript
{
  id: timestamp,
  title: "Task description",
  category: "english|web/ai|health/mental",
  status: "pending|done|skip",
  createdAt: "ISO string",
  isCustom: boolean
}
```

### Habits
```javascript
{
  id: timestamp,
  name: "Habit name",
  createdAt: "ISO string",
  completions: {
    "2024-01-01": true,
    "2024-01-02": true
  }
}
```

### Journal Entries
```javascript
{
  "2024-01-01": {
    blocked: "Response to what blocked me",
    tomorrow: "Response to tomorrow's step",
    savedAt: "ISO string"
  }
}
```

## Development

### Project Structure
```
morning-growth-hub/
├── frontend/                 # React + Vite frontend
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── App.jsx         # Main app component
│   │   └── App.css         # Global styles
│   ├── package.json
│   └── vite.config.js
├── backend/                 # Node.js API server
│   ├── server.js          # Express server
│   ├── package.json
│   └── .env.example       # Environment template
└── README.md
```

### Adding New Features
1. Frontend components go in `frontend/src/components/`
2. API routes go in `backend/server.js`
3. Use localStorage for data persistence (MVP)
4. Follow existing naming conventions and styling patterns

### Styling
- Uses CSS custom properties for theming
- Mobile-first responsive design
- Component-based CSS classes
- Dark mode support via `data-theme` attribute

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Future Enhancements

- [ ] User authentication
- [ ] Cloud database integration
- [ ] Push notifications
- [ ] Social features
- [ ] Advanced analytics
- [ ] More AI integrations
- [ ] Mobile app

## License

This project is licensed under the ISC License.

## Support

If you encounter any issues or have questions:
1. Check the README for setup instructions
2. Verify all dependencies are installed
3. Ensure both frontend and backend are running
4. Check browser console for errors
5. Verify API endpoints are accessible

---

**Morning Growth Hub** - Build better habits, one day at a time.
