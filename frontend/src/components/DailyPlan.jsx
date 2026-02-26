import { useState, useEffect } from 'react';
import { Plus, RotateCcw, Check, X } from 'lucide-react';

const DailyPlan = ({ apiKey }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState('english');

  const categories = ['english', 'web/ai', 'health/mental'];

  const fallbackTasks = {
    english: [
      'Read one page of an English book',
      'Learn 5 new vocabulary words',
      'Practice pronunciation for 10 minutes'
    ],
    'web/ai': [
      'Complete one coding tutorial',
      'Review a new AI tool or framework',
      'Update portfolio or GitHub profile'
    ],
    'health/mental': [
      'Meditate for 10 minutes',
      'Go for a 20-minute walk',
      'Practice gratitude journaling'
    ]
  };

  useEffect(() => {
    loadTodayTasks();
  }, []);

  const loadTodayTasks = () => {
    const today = new Date().toDateString();
    const savedTasks = localStorage.getItem(`tasks_${today}`);
    
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    } else {
      generateDailyPlan();
    }
  };

  const generateDailyPlan = async () => {
    setLoading(true);
    setError('');

    try {
      let generatedTasks = [];

      if (apiKey) {
        // TODO: Implement AI generation when API is available
        // For now, use fallback
      }

      // Use fallback templates
      categories.forEach(category => {
        const categoryTasks = fallbackTasks[category];
        const randomTask = categoryTasks[Math.floor(Math.random() * categoryTasks.length)];
        
        generatedTasks.push({
          id: Date.now() + Math.random(),
          title: randomTask,
          category,
          status: 'pending',
          createdAt: new Date().toISOString()
        });
      });

      setTasks(generatedTasks);
      saveTasks(generatedTasks);
    } catch (err) {
      setError('Failed to generate daily plan');
    } finally {
      setLoading(false);
    }
  };

  const saveTasks = (tasksToSave) => {
    const today = new Date().toDateString();
    localStorage.setItem(`tasks_${today}`, JSON.stringify(tasksToSave));
  };

  const updateTaskStatus = (taskId, newStatus) => {
    const updatedTasks = tasks.map(task =>
      task.id === taskId ? { ...task, status: newStatus } : task
    );
    setTasks(updatedTasks);
    saveTasks(updatedTasks);
  };

  const addCustomTask = () => {
    if (!newTaskTitle.trim()) return;

    const newTask = {
      id: Date.now(),
      title: newTaskTitle,
      category: newTaskCategory,
      status: 'pending',
      createdAt: new Date().toISOString(),
      isCustom: true
    };

    const updatedTasks = [...tasks, newTask];
    setTasks(updatedTasks);
    saveTasks(updatedTasks);
    setNewTaskTitle('');
  };

  const deleteTask = (taskId) => {
    const updatedTasks = tasks.filter(task => task.id !== taskId);
    setTasks(updatedTasks);
    saveTasks(updatedTasks);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'done':
        return <Check size={16} />;
      case 'skip':
        return <X size={16} />;
      default:
        return null;
    }
  };

  const completedCount = tasks.filter(task => task.status === 'done').length;
  const totalCount = tasks.length;

  return (
    <div className="page active">
      <div className="container">
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Daily Plan</h2>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                {completedCount}/{totalCount} completed
              </span>
              <button
                className="btn btn-secondary btn-sm"
                onClick={generateDailyPlan}
                disabled={loading}
                aria-label="Generate new daily plan"
              >
                <RotateCcw size={16} />
                Generate Plan
              </button>
            </div>
          </div>

          {error && <div className="error">{error}</div>}
          {loading && <div className="loading">Generating your daily plan...</div>}

          <div style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
              <input
                type="text"
                className="form-input"
                placeholder="Add a custom task..."
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addCustomTask()}
                style={{ flex: 1 }}
              />
              <select
                className="form-input"
                value={newTaskCategory}
                onChange={(e) => setNewTaskCategory(e.target.value)}
                style={{ width: 'auto' }}
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              <button
                className="btn btn-secondary"
                onClick={addCustomTask}
                aria-label="Add custom task"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          <div className="tasks-list">
            {tasks.map(task => (
              <div key={task.id} className="task-item">
                <input
                  type="checkbox"
                  className="task-checkbox"
                  checked={task.status === 'done'}
                  onChange={() => updateTaskStatus(
                    task.id,
                    task.status === 'done' ? 'pending' : 'done'
                  )}
                  aria-label={`Mark task as ${task.status === 'done' ? 'pending' : 'complete'}`}
                />
                
                <div className="task-content">
                  <div className="task-title">{task.title}</div>
                  <div className="task-category">
                    {task.category}
                    {task.isCustom && ' (custom)'}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  {task.status !== 'pending' && (
                    <span className={`task-status ${task.status}`}>
                      {getStatusIcon(task.status)}
                      {task.status}
                    </span>
                  )}
                  
                  {task.status === 'pending' && (
                    <button
                      className="btn btn-warning btn-sm"
                      onClick={() => updateTaskStatus(task.id, 'skip')}
                      aria-label="Skip task"
                    >
                      Skip
                    </button>
                  )}
                  
                  {task.isCustom && (
                    <button
                      className="btn btn-error btn-sm"
                      onClick={() => deleteTask(task.id)}
                      aria-label="Delete task"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {tasks.length === 0 && !loading && (
            <div style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '2rem' }}>
              No tasks for today. Click "Generate Plan" to get started!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DailyPlan;
