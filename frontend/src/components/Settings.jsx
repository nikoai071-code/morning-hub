import { useState, useEffect } from 'react';
import { Key, Download, Upload, Trash2, Settings as SettingsIcon } from 'lucide-react';

const Settings = ({ apiKey, setApiKey }) => {
  const [localApiKey, setLocalApiKey] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const savedApiKey = localStorage.getItem('ai_api_key');
    if (savedApiKey) {
      setApiKey(savedApiKey);
      setLocalApiKey(savedApiKey);
    }
  }, [setApiKey]);

  const saveApiKey = () => {
    if (localApiKey.trim()) {
      localStorage.setItem('ai_api_key', localApiKey.trim());
      setApiKey(localApiKey.trim());
      setSuccess('API key saved successfully!');
      setError('');
    } else {
      localStorage.removeItem('ai_api_key');
      setApiKey('');
      setSuccess('API key removed');
      setError('');
    }
    setTimeout(() => setSuccess(''), 3000);
  };

  const exportAllData = () => {
    const allData = {
      habits: localStorage.getItem('habits') ? JSON.parse(localStorage.getItem('habits')) : [],
      journal: localStorage.getItem('journal_entries') ? JSON.parse(localStorage.getItem('journal_entries')) : {},
      tasks: {},
      settings: {
        apiKey: localStorage.getItem('ai_api_key') || '',
        theme: localStorage.getItem('theme') || 'light'
      },
      exportDate: new Date().toISOString()
    };

    // Get all tasks data
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key.startsWith('tasks_')) {
        allData.tasks[key] = JSON.parse(localStorage.getItem(key));
      }
    }

    const dataStr = JSON.stringify(allData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `morning_growth_hub_backup_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    setSuccess('All data exported successfully!');
    setTimeout(() => setSuccess(''), 3000);
  };

  const importAllData = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedData = JSON.parse(e.target.result);
        
        // Import habits
        if (importedData.habits) {
          localStorage.setItem('habits', JSON.stringify(importedData.habits));
        }
        
        // Import journal entries
        if (importedData.journal) {
          localStorage.setItem('journal_entries', JSON.stringify(importedData.journal));
        }
        
        // Import tasks
        if (importedData.tasks) {
          Object.keys(importedData.tasks).forEach(key => {
            localStorage.setItem(key, JSON.stringify(importedData.tasks[key]));
          });
        }
        
        // Import settings
        if (importedData.settings) {
          if (importedData.settings.apiKey) {
            localStorage.setItem('ai_api_key', importedData.settings.apiKey);
            setApiKey(importedData.settings.apiKey);
            setLocalApiKey(importedData.settings.apiKey);
          }
          if (importedData.settings.theme) {
            localStorage.setItem('theme', importedData.settings.theme);
            document.documentElement.setAttribute('data-theme', importedData.settings.theme);
          }
        }
        
        setSuccess('All data imported successfully! Refresh the page to see changes.');
        setError('');
        setTimeout(() => setSuccess(''), 5000);
      } catch (err) {
        setError('Failed to import data. Please check the file format.');
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const clearAllData = () => {
    if (confirm('Are you sure you want to clear all data? This action cannot be undone.')) {
      if (confirm('This will delete all your habits, journal entries, tasks, and settings. Are you absolutely sure?')) {
        // Clear all localStorage items related to the app
        const keysToRemove = [];
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key === 'habits' || 
              key === 'journal_entries' || 
              key === 'ai_api_key' || 
              key === 'theme' ||
              key.startsWith('tasks_')) {
            keysToRemove.push(key);
          }
        }
        
        keysToRemove.forEach(key => localStorage.removeItem(key));
        
        setApiKey('');
        setLocalApiKey('');
        setSuccess('All data cleared successfully!');
        setError('');
        setTimeout(() => setSuccess(''), 3000);
      }
    }
  };

  const getStorageInfo = () => {
    let totalSize = 0;
    let itemCount = 0;
    
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key === 'habits' || 
          key === 'journal_entries' || 
          key === 'ai_api_key' || 
          key === 'theme' ||
          key.startsWith('tasks_')) {
        const value = localStorage.getItem(key);
        totalSize += new Blob([value]).size;
        itemCount++;
      }
    }
    
    return {
      size: (totalSize / 1024).toFixed(2) + ' KB',
      items: itemCount
    };
  };

  const storageInfo = getStorageInfo();

  return (
    <div className="page active">
      <div className="container">
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">
              <SettingsIcon size={24} style={{ marginRight: '0.5rem' }} />
              Settings
            </h2>
          </div>

          {error && <div className="error">{error}</div>}
          {success && <div className="success">{success}</div>}

          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>
              <Key size={20} style={{ marginRight: '0.5rem' }} />
              AI Integration
            </h3>
            <p style={{ 
              marginBottom: '1rem', 
              color: 'var(--text-secondary)', 
              fontSize: '0.875rem' 
            }}>
              Add an API key to enable AI-generated daily plans and exercises. 
              Without an API key, the app will use local templates.
            </p>
            <div className="form-group">
              <label className="form-label">AI API Key</label>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                  type="password"
                  className="form-input"
                  placeholder="Enter your API key (optional)"
                  value={localApiKey}
                  onChange={(e) => setLocalApiKey(e.target.value)}
                  style={{ flex: 1 }}
                />
                <button
                  className="btn"
                  onClick={saveApiKey}
                >
                  Save
                </button>
              </div>
            </div>
            {apiKey && (
              <div style={{ 
                padding: '0.5rem', 
                backgroundColor: 'color-mix(in srgb, var(--success) 20%, transparent)', 
                borderRadius: '0.25rem',
                fontSize: '0.875rem',
                color: 'var(--success)'
              }}>
                ✓ API key is configured
              </div>
            )}
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>
              <Download size={20} style={{ marginRight: '0.5rem' }} />
              Data Management
            </h3>
            
            <div style={{ 
              padding: '1rem', 
              backgroundColor: 'var(--bg-tertiary)', 
              borderRadius: '0.5rem',
              marginBottom: '1rem'
            }}>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                Storage used: {storageInfo.size} ({storageInfo.items} items)
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <button
                className="btn btn-secondary"
                onClick={exportAllData}
              >
                <Download size={16} />
                Export All Data
              </button>
              
              <label className="btn btn-secondary" style={{ margin: 0 }}>
                <Upload size={16} />
                Import All Data
                <input
                  type="file"
                  accept=".json"
                  onChange={importAllData}
                  style={{ display: 'none' }}
                />
              </label>
              
              <button
                className="btn btn-error"
                onClick={clearAllData}
              >
                <Trash2 size={16} />
                Clear All Data
              </button>
            </div>
          </div>

          <div>
            <h3 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>
              About
            </h3>
            <div style={{ 
              padding: '1rem', 
              backgroundColor: 'var(--bg-tertiary)', 
              borderRadius: '0.5rem',
              fontSize: '0.875rem',
              lineHeight: '1.6'
            }}>
              <p><strong>Morning Growth Hub</strong></p>
              <p>Version: 1.0.0</p>
              <p>A minimal productivity app for daily planning, habit tracking, and journaling.</p>
              <p style={{ marginTop: '0.5rem' }}>
                <strong>Features:</strong>
              </p>
              <ul style={{ marginLeft: '1rem', marginTop: '0.25rem' }}>
                <li>Daily task generation with AI support</li>
                <li>Habit tracking with streaks</li>
                <li>Daily journal with prompts</li>
                <li>Dark mode support</li>
                <li>Data export/import</li>
                <li>Mobile responsive design</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
