const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// AI task generation templates (fallback when no API key)
const taskTemplates = {
  english: [
    'Read one page of an English book',
    'Learn 5 new vocabulary words',
    'Practice pronunciation for 10 minutes',
    'Write a short paragraph in English',
    'Watch a 10-minute English video with subtitles',
    'Review grammar rules for 15 minutes',
    'Practice conversation with a language partner',
    'Listen to an English podcast during commute'
  ],
  'web/ai': [
    'Complete one coding tutorial',
    'Review a new AI tool or framework',
    'Update portfolio or GitHub profile',
    'Read documentation for a new technology',
    'Build a small project feature',
    'Practice algorithm problems for 30 minutes',
    'Explore open source projects',
    'Learn about a new web framework'
  ],
  'health/mental': [
    'Meditate for 10 minutes',
    'Go for a 20-minute walk',
    'Practice gratitude journaling',
    'Do 15 minutes of stretching',
    'Drink 8 glasses of water',
    'Get 7-8 hours of sleep',
    'Practice deep breathing exercises',
    'Take regular breaks from screens'
  ]
};

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.post('/api/generate-tasks', async (req, res) => {
  try {
    const { categories = ['english', 'web/ai', 'health/mental'], apiKey } = req.body;
    
    let generatedTasks = [];

    if (apiKey) {
      // TODO: Implement actual AI API integration
      // For now, we'll use enhanced templates
      generatedTasks = categories.map(category => {
        const categoryTasks = taskTemplates[category] || [];
        const randomTask = categoryTasks[Math.floor(Math.random() * categoryTasks.length)];
        
        return {
          title: randomTask,
          category,
          aiGenerated: true,
          confidence: 0.85
        };
      });
    } else {
      // Use fallback templates
      generatedTasks = categories.map(category => {
        const categoryTasks = taskTemplates[category] || [];
        const randomTask = categoryTasks[Math.floor(Math.random() * categoryTasks.length)];
        
        return {
          title: randomTask,
          category,
          aiGenerated: false,
          confidence: 0.7
        };
      });
    }

    res.json({
      success: true,
      tasks: generatedTasks,
      method: apiKey ? 'ai-enhanced' : 'template',
      generatedAt: new Date().toISOString()
    });

  } catch (error) {
    console.error('Error generating tasks:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to generate tasks',
      message: error.message
    });
  }
});

app.post('/api/generate-english-exercise', async (req, res) => {
  try {
    const { apiKey, difficulty = 'intermediate' } = req.body;
    
    let exercise;

    if (apiKey) {
      // TODO: Implement actual AI API integration
      exercise = {
        type: 'vocabulary',
        instruction: 'Use the following words in sentences: "innovative", "sustainable", "efficient"',
        words: ['innovative', 'sustainable', 'efficient'],
        difficulty,
        aiGenerated: true
      };
    } else {
      // Fallback exercises
      const exercises = [
        {
          type: 'vocabulary',
          instruction: 'Use the following words in sentences: "innovative", "sustainable", "efficient"',
          words: ['innovative', 'sustainable', 'efficient'],
          difficulty,
          aiGenerated: false
        },
        {
          type: 'grammar',
          instruction: 'Correct the grammar in this sentence: "She dont like coffee"',
          sentence: 'She dont like coffee',
          correction: "She doesn't like coffee",
          difficulty,
          aiGenerated: false
        },
        {
          type: 'comprehension',
          instruction: 'Read this short paragraph and answer: What is the main idea?',
          paragraph: 'Technology has revolutionized how we communicate. From instant messaging to video calls, distance is no longer a barrier to staying connected with loved ones.',
          question: 'What is the main idea?',
          answer: 'Technology has made communication easier and eliminated distance barriers',
          difficulty,
          aiGenerated: false
        }
      ];
      
      exercise = exercises[Math.floor(Math.random() * exercises.length)];
    }

    res.json({
      success: true,
      exercise,
      generatedAt: new Date().toISOString()
    });

  } catch (error) {
    console.error('Error generating English exercise:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to generate English exercise',
      message: error.message
    });
  }
});

app.post('/api/generate-coding-idea', async (req, res) => {
  try {
    const { apiKey, skillLevel = 'intermediate' } = req.body;
    
    let idea;

    if (apiKey) {
      // TODO: Implement actual AI API integration
      idea = {
        title: 'Build a Weather Dashboard',
        description: 'Create a responsive weather dashboard that displays current weather and 5-day forecast using a free weather API',
        technologies: ['React', 'CSS', 'Weather API'],
        estimatedTime: '2-3 hours',
        difficulty: skillLevel,
        aiGenerated: true
      };
    } else {
      // Fallback coding ideas
      const ideas = [
        {
          title: 'Build a Todo App with Local Storage',
          description: 'Create a feature-rich todo application that persists data in browser localStorage',
          technologies: ['HTML', 'CSS', 'JavaScript'],
          estimatedTime: '1-2 hours',
          difficulty: skillLevel,
          aiGenerated: false
        },
        {
          title: 'Create a Personal Portfolio',
          description: 'Build a responsive portfolio website to showcase your projects and skills',
          technologies: ['HTML', 'CSS', 'JavaScript'],
          estimatedTime: '2-3 hours',
          difficulty: skillLevel,
          aiGenerated: false
        },
        {
          title: 'Build a Calculator App',
          description: 'Create a fully functional calculator with basic and advanced operations',
          technologies: ['HTML', 'CSS', 'JavaScript'],
          estimatedTime: '1-2 hours',
          difficulty: skillLevel,
          aiGenerated: false
        },
        {
          title: 'Make a Recipe Finder',
          description: 'Build an app that searches recipes based on available ingredients',
          technologies: ['JavaScript', 'Recipe API', 'CSS'],
          estimatedTime: '3-4 hours',
          difficulty: skillLevel,
          aiGenerated: false
        }
      ];
      
      idea = ideas[Math.floor(Math.random() * ideas.length)];
    }

    res.json({
      success: true,
      idea,
      generatedAt: new Date().toISOString()
    });

  } catch (error) {
    console.error('Error generating coding idea:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to generate coding idea',
      message: error.message
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: 'Something went wrong!',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found',
    path: req.originalUrl
  });
});

app.listen(PORT, () => {
  console.log(`Morning Growth Hub API server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
});

module.exports = app;
