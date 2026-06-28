import { useState } from 'react'

const todayStr = () => new Date().toISOString().split('T')[0]

export default function PlanForm({ onSubmit }) {
  const [form, setForm] = useState({ name: '', area: '', date: todayStr(), note: '' })
  const [submitting, setSubmitting] = useState(false)

  function set(field) {
    return e => setForm(prev => ({ ...prev, [field]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    await onSubmit(form)
    setSubmitting(false)
  }

  return (
    <form className="plan-form" onSubmit={handleSubmit}>
      <h2>Add your plan</h2>
      <div className="form-row">
        <label>
          Your name
          <input value={form.name} onChange={set('name')} placeholder="e.g. Alex" required />
        </label>
        <label>
          Date
          <input type="date" value={form.date} onChange={set('date')} min={todayStr()} required />
        </label>
      </div>
      <label>
        Area / boulder
        <input value={form.area} onChange={set('area')} placeholder="e.g. Bishop Buttermilks, V6 arete" required />
      </label>
      <label>
        Note <span className="optional">(optional)</span>
        <input value={form.note} onChange={set('note')} placeholder="e.g. Heading up around 8am, meeting at the parking lot" />
      </label>
      <button type="submit" className="btn-primary" disabled={submitting}>
        {submitting ? 'Posting...' : 'Post plan'}
      </button>
    </form>
  )
}
