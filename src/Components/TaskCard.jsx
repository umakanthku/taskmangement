import React from 'react'

const TaskCard = ({ task, onToggleComplete, draggableProps = {} }) => {
  return (
    <div {...draggableProps} className={`task-card ${task.status === 'completed' ? 'completed' : ''}`}>
      <div className="meta">
        <div className="task-title">{task.title}</div>
        <div className="muted">{task.status}</div>
      </div>
      {task.description ? <div className="muted" style={{ fontSize: 12 }}>{task.description}</div> : null}
      {typeof onToggleComplete === 'function' ? (
        <div className="spaced">
          <button className="btn" onClick={() => onToggleComplete(task)} disabled={task.status === 'completed'}>
            Mark Completed
          </button>
        </div>
      ) : null}
    </div>
  )
}

export default TaskCard
