import { Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Landing from './Landing'
import Login from './Login'
import Signup from './Signup'
import ForgotPassword from './ForgotPassword'
import Editor from './Editor'

function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <Routes>
      <Route path="/" element={<Landing theme={theme} toggleTheme={toggleTheme} />} />
      <Route path="/login" element={<Login theme={theme} />} />
      <Route path="/signup" element={<Signup theme={theme} />} />
      <Route path="/forgot-password" element={<ForgotPassword theme={theme} />} />
      <Route path="/editor" element={<Editor theme={theme} toggleTheme={toggleTheme} />} />
    </Routes>
  )
}

export default App
