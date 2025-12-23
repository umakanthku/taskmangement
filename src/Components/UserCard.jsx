import React, { useState } from 'react'
import TaskCard from './TaskCard'

const UserCard = ({ user, tasks = [], onDropTask, onDragStart }) => {
  const [dragOver, setDragOver] = useState(false)

  const allowDrop = (e) => {
    e.preventDefault()
    setDragOver(true)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    const taskId = e.dataTransfer.getData('text/taskId')
    // Only allow assigning to non-admin users
    if (!taskId) return
    if (user.role === 'admin') {
      alert('Cannot assign tasks to admin')
      return
    }
    if (onDropTask) onDropTask(taskId, user.id)
  }

  const handleDragLeave = () => setDragOver(false)

  return (
    <div className={`user-card ${dragOver ? 'drag-over' : ''}`} onDragOver={allowDrop} onDrop={handleDrop} onDragLeave={handleDragLeave}>
      <div style={{ fontWeight: 'bold' }}>{user.name} ({user.role})</div>
      <div style={{ marginTop: 8 }}>
        {tasks.length === 0 ? <div className="muted">No tasks</div> : null}
        {tasks.map(t => (
          <div key={t.id} draggable onDragStart={(e) => onDragStart && onDragStart(e, t.id)}>
            <TaskCard task={t} />
          </div>
        ))}
      </div>
    </div>
  )
}

export default UserCard
