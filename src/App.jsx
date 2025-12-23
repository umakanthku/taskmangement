
import React, { useState } from 'react'
import './App.css'
import LoginPage from './Components/LoginPage'
import AdminDashboard from './Components/AdminDashboard'
import UserDashboard from './Components/UserDashboard'

const App = () => {
  const [currentUser, setCurrentUser] = useState(null)

  const handleLogout = () => setCurrentUser(null)

  return (
    <div>
      {!currentUser ? (
        <LoginPage onLogin={setCurrentUser} />
      ) : currentUser.role === 'admin' ? (
        <AdminDashboard currentUser={currentUser} onLogout={handleLogout} />
      ) : (
        <UserDashboard currentUser={currentUser} onLogout={handleLogout} />
      )}
    </div>
  )
}

export default App
