import React, { useEffect, useState } from 'react'
import storage from '../utils/storage'
import TaskCard from './TaskCard'

const UserDashboard = ({ currentUser, onLogout }) => {
  const [tasks, setTasks] = useState([])

  useEffect(() => {
    setTasks(storage.getTasks().filter(t => t.assignedTo === currentUser.id))
  }, [currentUser])

  const refresh = () => setTasks(storage.getTasks().filter(t => t.assignedTo === currentUser.id))

  const markComplete = (task) => {
    storage.updateTask({ ...task, status: 'completed' })
    refresh()
  }

  return (
    <div className="app-container">
      <div className="panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>User Dashboard</h2>
        <div>
          <span className="muted">{currentUser.name} ({currentUser.role})</span>
          <button className="btn" onClick={onLogout} style={{ marginLeft: 8 }}>Logout</button>
        </div>
      </div>

      <div className="panel spaced">
        <h3>My Tasks</h3>
        <div>
          {tasks.length === 0 ? <div>No tasks assigned to you.</div> : null}
          {tasks.map(t => (
            <TaskCard key={t.id} task={t} onToggleComplete={markComplete} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default UserDashboard
