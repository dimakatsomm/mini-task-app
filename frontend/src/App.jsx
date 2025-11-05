import { useEffect, useState } from 'react'
import axios from 'axios'

const API_URL = 'http://localhost:5000/tasks'

export default function App() {
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editingText, setEditingText] = useState('')
  const [saving, setSaving] = useState(false)

  const refreshTasks = async () => {
    try {
      const res = await axios.get(API_URL)
      setTasks(res.data)
    } catch (e) {
      console.error('Refresh tasks failed:', e?.response?.data || e.message)
    }
  }

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axios.get(API_URL)
        setTasks(res.data)
      } catch (e) {
        setError('Failed to load tasks')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const addTask = async (e) => {
    e.preventDefault()
    setError('')
    if (!newTask.trim()) return
    try {
      const res = await axios.post(API_URL, { task: newTask.trim() })
      setTasks([...tasks, res.data])
      setNewTask('')
    } catch (e) {
      console.error('Add task failed:', e?.response?.data || e.message)
      setError(e?.response?.data?.error || 'Failed to add task')
    }
  }

  const deleteTask = async (id) => {
    setError('')
    try {
      await axios.delete(`${API_URL}/${id}`)
      setTasks(tasks.filter(t => t.id !== id))
    } catch (e) {
      console.error('Delete task failed:', e?.response?.data || e.message)
      if (e?.response?.status === 404) {
        // Task likely no longer exists (server restart or already removed)
        await refreshTasks()
        setError('Task not found. List refreshed.')
      } else {
        setError(e?.response?.data?.error || 'Failed to delete task')
      }
    }
  }

  const startEdit = (task) => {
    setEditingId(task.id)
    setEditingText(task.task)
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditingText('')
  }

  const updateTask = async (id) => {
    setError('')
    if (!editingText.trim()) return
    try {
      setSaving(true)
      const res = await axios.put(`${API_URL}/${id}`, { task: editingText.trim() })
      setTasks(tasks.map(t => t.id === id ? res.data : t))
      setEditingId(null)
      setEditingText('')
    } catch (e) {
      console.error('Update task failed:', e?.response?.data || e.message)
      if (e?.response?.status === 404) {
        // In-memory server likely restarted; task no longer exists
        await refreshTasks()
        setEditingId(null)
        setEditingText('')
        setError('Task not found (it may have been removed or the server restarted).')
      } else {
        setError(e?.response?.data?.error || 'Failed to update task')
      }
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div style={styles.container}>Loading...</div>

  return (
    <div style={styles.container}>
      <div style={{display:'flex', alignItems:'center', justifyContent:'space-between'}}>
        <h2 style={{margin:0}}>Mini Task Manager</h2>
        <button onClick={refreshTasks} style={styles.button}>Refresh</button>
      </div>
      <br />
      <form onSubmit={addTask} style={styles.form}>
        <input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Enter a task"
          style={styles.input}
        />
        <button type="submit" style={styles.button}>Add</button>
      </form>

      {error && <p style={styles.error}>{error}</p>}

      <ul style={styles.list}>
        {tasks.map(t => (
          <li key={t.id} style={styles.item}>
            {editingId === t.id ? (
              <>
                <input
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && editingText.trim() && !saving) {
                      e.preventDefault()
                      updateTask(t.id)
                    }
                  }}
                  style={styles.editInput}
                  autoFocus
                />
                <div style={styles.editButtons}>
                  <button onClick={() => updateTask(t.id)} disabled={!editingText.trim() || saving} style={{...styles.saveBtn, opacity: (!editingText.trim() || saving) ? 0.7 : 1}}>
                    {saving && editingId === t.id ? 'Saving...' : 'Save'}
                  </button>
                  <button onClick={cancelEdit} style={styles.cancelBtn}>Cancel</button>
                </div>
              </>
            ) : (
              <>
                <span>{t.task}</span>
                <div style={styles.taskButtons}>
                  <button onClick={() => startEdit(t)} style={styles.editBtn}>Edit</button>
                  <button onClick={() => deleteTask(t.id)} style={styles.deleteBtn}>Delete</button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

const styles = {
  container: { maxWidth: 480, margin: '40px auto', fontFamily: 'system-ui, sans-serif' },
  form: { display: 'flex', gap: 8, marginBottom: 16 },
  input: { flex: 1, padding: '8px 10px', border: '1px solid #ddd', borderRadius: 6 },
  button: { padding: '8px 14px', borderRadius: 6, border: '1px solid #ddd', cursor: 'pointer' },
  list: { listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 8 },
  item: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 10px', border: '1px solid #eee', borderRadius: 6 },
  taskButtons: { display: 'flex', gap: 4 },
  editInput: { flex: 1, padding: '6px 8px', border: '1px solid #ddd', borderRadius: 4 },
  editButtons: { display: 'flex', gap: 4 },
  editBtn: { padding: '4px 8px', borderRadius: 4, border: '1px solid #0a84ff', backgroundColor: '#0a84ff', color: 'white', cursor: 'pointer' },
  saveBtn: { padding: '4px 8px', borderRadius: 4, border: '1px solid #28a745', backgroundColor: '#28a745', color: 'white', cursor: 'pointer' },
  cancelBtn: { padding: '4px 8px', borderRadius: 4, border: '1px solid #6c757d', backgroundColor: '#6c757d', color: 'white', cursor: 'pointer' },
  deleteBtn: { padding: '4px 8px', borderRadius: 4, border: '1px solid #dc3545', backgroundColor: '#dc3545', color: 'white', cursor: 'pointer' },
  error: { color: 'crimson' }
}
