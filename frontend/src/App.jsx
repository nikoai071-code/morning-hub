import { useState, useEffect } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import DailyPlan from './components/DailyPlan'
import Habits from './components/Habits'
import Journal from './components/Journal'
import Settings from './components/Settings'

function App() {
  const [currentPage, setCurrentPage] = useState('daily-plan')
  const [theme, setTheme] = useState('light')
  const [apiKey, setApiKey] = useState('')

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light'
    setTheme(savedTheme)
    document.documentElement.setAttribute('data-theme', savedTheme)
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
    document.documentElement.setAttribute('data-theme', newTheme)
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'daily-plan':
        return <DailyPlan apiKey={apiKey} />
      case 'habits':
        return <Habits />
      case 'journal':
        return <Journal />
      case 'settings':
        return <Settings apiKey={apiKey} setApiKey={setApiKey} />
      default:
        return <DailyPlan apiKey={apiKey} />
    }
  }

  return (
    <div className="app">
      <Navbar 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage}
        theme={theme}
        toggleTheme={toggleTheme}
      />
      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  )
}

export default App
