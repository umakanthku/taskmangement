const USERS_KEY = 'tasker_users'
const TASKS_KEY = 'tasker_tasks'

const uid = () => Math.random().toString(36).slice(2, 9)

export function getUsers() {
  const raw = localStorage.getItem(USERS_KEY)
  return raw ? JSON.parse(raw) : []
}

export function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function getTasks() {
  const raw = localStorage.getItem(TASKS_KEY)
  return raw ? JSON.parse(raw) : []
}

export function saveTasks(tasks) {
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks))
}

export function createUser({ name, role = 'user' }) {
  const users = getUsers()
  const newUser = { id: uid(), name, role }
  users.push(newUser)
  saveUsers(users)
  return newUser
}

export function createTask({ title, description = '', assignedTo = null }) {
  const tasks = getTasks()
  const newTask = {
    id: uid(),
    title,
    description,
    assignedTo,
    status: 'todo',
    createdAt: Date.now()
  }
  tasks.push(newTask)
  saveTasks(tasks)
  return newTask
}

export function updateTask(updated) {
  const tasks = getTasks().map(t => (t.id === updated.id ? { ...t, ...updated } : t))
  saveTasks(tasks)
  return updated
}

export function deleteUser(userId) {
  const users = getUsers().filter(u => u.id !== userId)
  saveUsers(users)

  // Unassign any tasks that belonged to this user
  const tasks = getTasks().map(t => (t.assignedTo === userId ? { ...t, assignedTo: null } : t))
  saveTasks(tasks)
}

export function initSeed() {
  // only initialize if empty
  if (getUsers().length > 0 || getTasks().length > 0) return

  const admin = { id: 'u_admin', name: 'Admin', role: 'admin' }
  const user1 = { id: 'u_alice', name: 'Alice', role: 'user' }
  const user2 = { id: 'u_bob', name: 'Bob', role: 'user' }
  saveUsers([admin, user1, user2])

  const tasks = [
    { id: 't1', title: 'Setup project', description: 'Initialize repo and scaffold', assignedTo: 'u_alice', status: 'todo', createdAt: Date.now() - 10000 },
    { id: 't2', title: 'Design DB', description: 'Sketch data model', assignedTo: 'u_bob', status: 'todo', createdAt: Date.now() - 5000 },
    { id: 't3', title: 'Create docs', description: 'Write README', assignedTo: null, status: 'todo', createdAt: Date.now() }
  ]
  saveTasks(tasks)
}

export default {
  getUsers,
  getTasks,
  saveUsers,
  saveTasks,
  createUser,
  createTask,
  updateTask,
  deleteUser,
  initSeed
}
