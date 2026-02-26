import { useState, useEffect } from 'react';
import { Plus, Target, TrendingUp, Calendar } from 'lucide-react';

const Habits = () => {
  const [habits, setHabits] = useState([]);
  const [newHabitName, setNewHabitName] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    loadHabits();
  }, []);

  const loadHabits = () => {
    const savedHabits = localStorage.getItem('habits');
    if (savedHabits) {
      setHabits(JSON.parse(savedHabits));
    }
  };

  const saveHabits = (habitsToSave) => {
    localStorage.setItem('habits', JSON.stringify(habitsToSave));
  };

  const addHabit = () => {
    if (!newHabitName.trim()) return;

    const newHabit = {
      id: Date.now(),
      name: newHabitName,
      createdAt: new Date().toISOString(),
      completions: {}
    };

    const updatedHabits = [...habits, newHabit];
    setHabits(updatedHabits);
    saveHabits(updatedHabits);
    setNewHabitName('');
  };

  const toggleHabitCompletion = (habitId) => {
    const today = new Date().toDateString();
    const updatedHabits = habits.map(habit => {
      if (habit.id === habitId) {
        const completions = { ...habit.completions };
        if (completions[today]) {
          delete completions[today];
        } else {
          completions[today] = true;
        }
        return { ...habit, completions };
      }
      return habit;
    });

    setHabits(updatedHabits);
    saveHabits(updatedHabits);
  };

  const deleteHabit = (habitId) => {
    const updatedHabits = habits.filter(habit => habit.id !== habitId);
    setHabits(updatedHabits);
    saveHabits(updatedHabits);
  };

  const calculateStreak = (habit) => {
    const completions = Object.keys(habit.completions)
      .map(date => new Date(date))
      .sort((a, b) => b - a);

    if (completions.length === 0) return 0;

    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < completions.length; i++) {
      const completionDate = new Date(completions[i]);
      completionDate.setHours(0, 0, 0, 0);

      const expectedDate = new Date(today);
      expectedDate.setDate(today.getDate() - i);

      if (completionDate.getTime() === expectedDate.getTime()) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  };

  const calculateWeeklyCompletion = (habit) => {
    const today = new Date();
    const weekAgo = new Date(today);
    weekAgo.setDate(today.getDate() - 7);

    const completionsInWeek = Object.keys(habit.completions)
      .filter(date => new Date(date) >= weekAgo)
      .length;

    return Math.round((completionsInWeek / 7) * 100);
  };

  const isCompletedToday = (habit) => {
    const today = new Date().toDateString();
    return habit.completions[today] === true;
  };

  const isToday = (date) => {
    const today = new Date().toDateString();
    return new Date(date).toDateString() === today;
  };

  return (
    <div className="page active">
      <div className="container">
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">
              <Target size={24} style={{ marginRight: '0.5rem' }} />
              Habits
            </h2>
          </div>

          {error && <div className="error">{error}</div>}

          <div style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input
                type="text"
                className="form-input"
                placeholder="Add a new habit..."
                value={newHabitName}
                onChange={(e) => setNewHabitName(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addHabit()}
                style={{ flex: 1 }}
              />
              <button
                className="btn btn-secondary"
                onClick={addHabit}
                aria-label="Add new habit"
              >
                <Plus size={16} />
                Add Habit
              </button>
            </div>
          </div>

          <div className="habits-list">
            {habits.map(habit => {
              const streak = calculateStreak(habit);
              const weeklyCompletion = calculateWeeklyCompletion(habit);
              const completedToday = isCompletedToday(habit);

              return (
                <div key={habit.id} className="habit-item">
                  <div className="habit-info">
                    <div className="habit-name">
                      {habit.name}
                      {isToday(habit.createdAt) && (
                        <span style={{ 
                          marginLeft: '0.5rem', 
                          fontSize: '0.75rem', 
                          color: 'var(--accent)' 
                        }}>
                          <Calendar size={12} style={{ marginRight: '0.25rem' }} />
                          New
                        </span>
                      )}
                    </div>
                    <div className="habit-stats">
                      <TrendingUp size={12} style={{ marginRight: '0.25rem' }} />
                      {streak} day streak • {weeklyCompletion}% this week
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <button
                      className={`habit-toggle ${completedToday ? 'completed' : ''}`}
                      onClick={() => toggleHabitCompletion(habit.id)}
                      aria-label={`Mark habit as ${completedToday ? 'incomplete' : 'complete'}`}
                    >
                      {completedToday ? '✓ Done' : 'Mark Done'}
                    </button>
                    
                    <button
                      className="btn btn-error btn-sm"
                      onClick={() => deleteHabit(habit.id)}
                      aria-label="Delete habit"
                    >
                      ×
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {habits.length === 0 && (
            <div style={{ 
              textAlign: 'center', 
              color: 'var(--text-secondary)', 
              padding: '2rem' 
            }}>
              <Target size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
              <p>No habits yet. Start building your daily routines!</p>
            </div>
          )}

          {habits.length > 0 && (
            <div style={{ 
              marginTop: '2rem', 
              padding: '1rem', 
              backgroundColor: 'var(--bg-tertiary)', 
              borderRadius: '0.5rem' 
            }}>
              <h3 style={{ 
                fontSize: '1rem', 
                fontWeight: '600', 
                marginBottom: '0.5rem',
                color: 'var(--text-primary)'
              }}>
                Summary
              </h3>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                Total habits: {habits.length} • 
                Completed today: {habits.filter(h => isCompletedToday(h)).length}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Habits;
