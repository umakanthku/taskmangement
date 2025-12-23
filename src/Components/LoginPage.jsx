
import React, { useEffect, useState } from 'react'
import storage from '../utils/storage'

const LoginPage = ({ onLogin }) => {
  const [users, setUsers] = useState([])
  const [selectedId, setSelectedId] = useState('')
  const [newName, setNewName] = useState('')
  const [newRole, setNewRole] = useState('user')

  useEffect(() => {
    storage.initSeed()
    setUsers(storage.getUsers())
  }, [])

  const login = () => {
    const u = users.find(x => x.id === selectedId)
    if (u) onLogin(u)
  }

  const create = () => {
    if (!newName.trim()) return
    const user = storage.createUser({ name: newName.trim(), role: newRole })
    setUsers(storage.getUsers())
    setSelectedId(user.id)
    setNewName('')
  }

  return (
    <div className="login panel">
      <div className="form-row spaced">
        <label>Select user:</label>
        <div>
          <select className="input" value={selectedId} onChange={e => setSelectedId(e.target.value)}>
            <option value="">-- choose --</option>
            {users.map(u => (
              <option value={u.id} key={u.id}>{u.name} ({u.role})</option>
            ))}
          </select>
          <button className="btn" onClick={login} style={{ marginLeft: 8 }} disabled={!selectedId}>Login</button>
        </div>
      </div>

      <hr />
      <h3>Create new user</h3>
      <div className="form-row spaced">
        <input className="input" placeholder="Name" value={newName} onChange={e => setNewName(e.target.value)} />
        <select className="input" value={newRole} onChange={e => setNewRole(e.target.value)} style={{ marginLeft: 8 }}>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
        <button className="btn" onClick={create} style={{ marginLeft: 8 }}>Create</button>
      </div>
    </div>
  )
}

export default LoginPage
