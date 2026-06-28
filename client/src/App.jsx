import { useState, useEffect } from 'react'
import PlanForm from './components/PlanForm'
import PlanFeed from './components/PlanFeed'

export default function App() {
  const [plans, setPlans] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => { fetchPlans() }, [])

  async function fetchPlans() {
    try {
      const res = await fetch('/api/plans')
      setPlans(await res.json())
    } catch {
      setError('Could not reach the server.')
    } finally {
      setLoading(false)
    }
  }

  async function addPlan(plan) {
    const res = await fetch('/api/plans', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(plan),
    })
    if (!res.ok) return
    const newPlan = await res.json()
    setPlans(prev =>
      [...prev, newPlan].sort((a, b) => a.date.localeCompare(b.date) || a.created_at.localeCompare(b.created_at))
    )
    setShowForm(false)
  }

  async function deletePlan(id) {
    await fetch(`/api/plans/${id}`, { method: 'DELETE' })
    setPlans(prev => prev.filter(p => p.id !== id))
  }

  return (
    <div className="app">
      <header>
        <div className="header-inner">
          <div className="header-text">
            <h1>Climbing Meetup</h1>
            <p>Share where you're heading</p>
          </div>
          <button className="btn-primary" onClick={() => setShowForm(s => !s)}>
            {showForm ? 'Cancel' : '+ Add Plan'}
          </button>
        </div>
      </header>

      <main>
        {showForm && <PlanForm onSubmit={addPlan} />}
        {loading ? (
          <p className="status-msg">Loading...</p>
        ) : error ? (
          <p className="status-msg error">{error}</p>
        ) : (
          <PlanFeed plans={plans} onDelete={deletePlan} />
        )}
      </main>
    </div>
  )
}
