import React, { useEffect, useState } from 'react'
import storage from '../utils/storage'
import TaskCard from './TaskCard'
import UserCard from './UserCard'

const AdminDashboard = ({ currentUser, onLogout }) => {
  const [users, setUsers] = useState([])
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [assignedTo, setAssignedTo] = useState('')

  useEffect(() => {
    setUsers(storage.getUsers())
    setTasks(storage.getTasks())
  }, [])

  const refresh = () => {
    setUsers(storage.getUsers())
    setTasks(storage.getTasks())
  }

  const createTask = () => {
    if (!title.trim()) return
    storage.createTask({ title: title.trim(), description, assignedTo: assignedTo || null })
    setTitle(''); setDescription(''); setAssignedTo('')
    refresh()
  }

  const [newUserName, setNewUserName] = useState('')
  const [newUserRole, setNewUserRole] = useState('user')

  const createUser = () => {
    if (!newUserName.trim()) return
    storage.createUser({ name: newUserName.trim(), role: newUserRole })
    setNewUserName('')
    refresh()
  }

  const handleDragStart = (e, taskId) => {
    e.dataTransfer.setData('text/taskId', taskId)
  }

  const handleDropOnUser = (taskId, userId) => {
    const t = storage.getTasks().find(x => x.id === taskId)
    if (!t) return
    t.assignedTo = userId
    storage.updateTask(t)
    refresh()
  }

  return (
    <div className="app-container">
      <div className="panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Admin Dashboard</h2>
        <div>
          <span className="muted">{currentUser.name} ({currentUser.role})</span>
          <button className="btn" onClick={onLogout} style={{ marginLeft: 8 }}>Logout</button>
        </div>
      </div>

      <div className="admin-layout spaced">
        <div className="left-column panel">
          <h3>Create Task</h3>
          <input className="input" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} style={{ width: '100%' }} />
          <textarea className="input spaced" placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} style={{ width: '100%', minHeight: 80 }} />
          <div className="form-row spaced">
            <select className="input" value={assignedTo} onChange={e => setAssignedTo(e.target.value)}>
              <option value="">-- assign to (optional) --</option>
              {users.filter(u => u.role === 'user').map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
            </select>
            <button className="btn" onClick={createTask} style={{ marginLeft: 8 }}>Create</button>
          </div>

          <h3 className="spaced">All Tasks (drag to user to assign)</h3>
          <div>
            {tasks.map(t => (
              <div key={t.id} draggable className="spaced" onDragStart={(e) => handleDragStart(e, t.id)}>
                <TaskCard task={t} />
              </div>
            ))}
          </div>
        </div>

        <div className="right-column">
          <div className="panel">
            <h3>Users</h3>
            <div className="form-row spaced">
              <input className="input" placeholder="New user name" value={newUserName} onChange={e => setNewUserName(e.target.value)} />
              <select className="input" value={newUserRole} onChange={e => setNewUserRole(e.target.value)} style={{ marginLeft: 8 }}>
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
              <button className="btn" onClick={createUser} style={{ marginLeft: 8 }}>Create User</button>
            </div>

            <div className="users-grid spaced">
              {users.map(u => (
                <UserCard key={u.id} user={u} tasks={tasks.filter(t => t.assignedTo === u.id)} onDropTask={handleDropOnUser} onDragStart={(e, id) => handleDragStart(e, id)} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
