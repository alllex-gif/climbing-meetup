import PlanCard from './PlanCard'

function groupByDate(plans) {
  return plans.reduce((acc, plan) => {
    if (!acc[plan.date]) acc[plan.date] = []
    acc[plan.date].push(plan)
    return acc
  }, {})
}

function dateLabel(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  const diff = Math.round((date - now) / 86400000)
  if (diff === 0) return 'Today'
  if (diff === 1) return 'Tomorrow'
  return date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })
}

export default function PlanFeed({ plans, onDelete }) {
  if (plans.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">🧗</div>
        <p>No plans yet — be the first to share where you're heading!</p>
      </div>
    )
  }

  const grouped = groupByDate(plans)

  return (
    <div className="feed">
      {Object.entries(grouped).map(([date, datePlans]) => (
        <section key={date} className="date-group">
          <h2 className="date-label">{dateLabel(date)}</h2>
          <div className="cards">
            {datePlans.map(plan => (
              <PlanCard key={plan.id} plan={plan} onDelete={onDelete} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
