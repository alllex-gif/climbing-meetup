export default function PlanCard({ plan, onDelete }) {
  return (
    <div className="card">
      <div className="card-header">
        <span className="climber-name">{plan.name}</span>
        <button className="delete-btn" onClick={() => onDelete(plan.id)} title="Remove plan" aria-label="Remove plan">
          ×
        </button>
      </div>
      <div className="card-area">{plan.area}</div>
      {plan.note && <div className="card-note">{plan.note}</div>}
    </div>
  )
}
