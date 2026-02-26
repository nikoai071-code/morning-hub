import { useState, useEffect } from 'react';
import { BookOpen, Calendar, Save, Download, Upload } from 'lucide-react';

const Journal = () => {
  const [entries, setEntries] = useState({});
  const [currentEntry, setCurrentEntry] = useState({
    blocked: '',
    tomorrow: ''
  });
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const prompts = {
    blocked: "What blocked me today?",
    tomorrow: "What is one small step for tomorrow?"
  };

  useEffect(() => {
    loadEntries();
    loadEntryForDate(selectedDate);
  }, [selectedDate]);

  const loadEntries = () => {
    const savedEntries = localStorage.getItem('journal_entries');
    if (savedEntries) {
      setEntries(JSON.parse(savedEntries));
    }
  };

  const saveEntries = (entriesToSave) => {
    localStorage.setItem('journal_entries', JSON.stringify(entriesToSave));
  };

  const loadEntryForDate = (date) => {
    const entry = entries[date];
    if (entry) {
      setCurrentEntry({
        blocked: entry.blocked || '',
        tomorrow: entry.tomorrow || ''
      });
    } else {
      setCurrentEntry({
        blocked: '',
        tomorrow: ''
      });
    }
  };

  const saveCurrentEntry = () => {
    if (!currentEntry.blocked.trim() && !currentEntry.tomorrow.trim()) {
      setError('Please write at least one response');
      return;
    }

    const updatedEntries = {
      ...entries,
      [selectedDate]: {
        blocked: currentEntry.blocked,
        tomorrow: currentEntry.tomorrow,
        savedAt: new Date().toISOString()
      }
    };

    setEntries(updatedEntries);
    saveEntries(updatedEntries);
    setSuccess('Journal entry saved successfully!');
    setError('');
    
    setTimeout(() => setSuccess(''), 3000);
  };

  const deleteEntry = (date) => {
    if (confirm('Are you sure you want to delete this entry?')) {
      const updatedEntries = { ...entries };
      delete updatedEntries[date];
      setEntries(updatedEntries);
      saveEntries(updatedEntries);
      
      if (date === selectedDate) {
        setCurrentEntry({ blocked: '', tomorrow: '' });
      }
    }
  };

  const exportData = () => {
    const dataStr = JSON.stringify(entries, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `journal_export_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const importData = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedEntries = JSON.parse(e.target.result);
        setEntries(importedEntries);
        saveEntries(importedEntries);
        setSuccess('Journal entries imported successfully!');
        setError('');
        loadEntryForDate(selectedDate);
        setTimeout(() => setSuccess(''), 3000);
      } catch (err) {
        setError('Failed to import journal entries. Please check the file format.');
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getSortedDates = () => {
    return Object.keys(entries)
      .sort((a, b) => new Date(b) - new Date(a))
      .slice(0, 30); // Show last 30 entries
  };

  const isToday = (dateString) => {
    const today = new Date().toDateString();
    return new Date(dateString).toDateString() === today;
  };

  return (
    <div className="page active">
      <div className="container">
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">
              <BookOpen size={24} style={{ marginRight: '0.5rem' }} />
              Journal
            </h2>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                className="btn btn-secondary btn-sm"
                onClick={exportData}
                aria-label="Export journal entries"
              >
                <Download size={16} />
                Export
              </button>
              <label className="btn btn-secondary btn-sm" style={{ margin: 0 }}>
                <Upload size={16} />
                Import
                <input
                  type="file"
                  accept=".json"
                  onChange={importData}
                  style={{ display: 'none' }}
                  aria-label="Import journal entries"
                />
              </label>
            </div>
          </div>

          {error && <div className="error">{error}</div>}
          {success && <div className="success">{success}</div>}

          <div style={{ marginBottom: '1.5rem' }}>
            <label className="form-label">Select Date</label>
            <input
              type="date"
              className="form-input"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              max={new Date().toISOString().split('T')[0]}
            />
            {isToday(selectedDate) && (
              <span style={{ 
                marginLeft: '0.5rem', 
                fontSize: '0.875rem', 
                color: 'var(--accent)' 
              }}>
                Today
              </span>
            )}
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>
              {formatDate(selectedDate)}
            </h3>

            <div className="form-group">
              <label className="form-label">{prompts.blocked}</label>
              <textarea
                className="form-input form-textarea"
                value={currentEntry.blocked}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, blocked: e.target.value }))}
                placeholder="What challenges or obstacles did you face today?"
                rows={4}
              />
            </div>

            <div className="form-group">
              <label className="form-label">{prompts.tomorrow}</label>
              <textarea
                className="form-input form-textarea"
                value={currentEntry.tomorrow}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, tomorrow: e.target.value }))}
                placeholder="What's one small, actionable step you can take tomorrow?"
                rows={4}
              />
            </div>

            <button
              className="btn"
              onClick={saveCurrentEntry}
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            >
              <Save size={16} />
              Save Entry
            </button>
          </div>

          <div>
            <h3 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>
              Previous Entries
            </h3>
            
            <div className="journal-entries">
              {getSortedDates().map(date => (
                <div key={date} className="journal-entry">
                  <div className="journal-date">
                    <Calendar size={16} style={{ marginRight: '0.5rem' }} />
                    {formatDate(date)}
                    {isToday(date) && (
                      <span style={{ 
                        marginLeft: '0.5rem', 
                        fontSize: '0.75rem', 
                        color: 'var(--accent)' 
                      }}>
                        Today
                      </span>
                    )}
                    <button
                      className="btn btn-error btn-sm"
                      onClick={() => deleteEntry(date)}
                      style={{ float: 'right' }}
                      aria-label="Delete entry"
                    >
                      Delete
                    </button>
                  </div>
                  
                  <div className="journal-prompt">{prompts.blocked}</div>
                  <div className="journal-response">
                    {entries[date].blocked || 'No response'}
                  </div>
                  
                  <div className="journal-prompt" style={{ marginTop: '1rem' }}>
                    {prompts.tomorrow}
                  </div>
                  <div className="journal-response">
                    {entries[date].tomorrow || 'No response'}
                  </div>
                </div>
              ))}
            </div>

            {Object.keys(entries).length === 0 && (
              <div style={{ 
                textAlign: 'center', 
                color: 'var(--text-secondary)', 
                padding: '2rem' 
              }}>
                <BookOpen size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                <p>No journal entries yet. Start reflecting on your day!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Journal;
