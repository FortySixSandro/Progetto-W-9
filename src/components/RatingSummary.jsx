import { ProgressBar } from 'react-bootstrap'
import Stars from './Stars'

// Media dei voti e quante recensioni per ogni stella
const RatingSummary = ({ comments }) => {
  // solo i voti validi, da 1 a 5
  const rates = comments.map((c) => Number(c.rate)).filter((r) => r >= 1 && r <= 5)
  if (rates.length === 0) return null

  const average = rates.reduce((sum, r) => sum + r, 0) / rates.length

  return (
    <div className="rating-summary mb-3">
      <div className="text-center mb-2">
        <div className="fs-4 fw-bold">{average.toFixed(1)}</div>
        <Stars rate={average} />
        <div className="small text-secondary">
          {rates.length} {rates.length === 1 ? 'recensione' : 'recensioni'}
        </div>
      </div>

      {[5, 4, 3, 2, 1].map((star) => {
        const count = rates.filter((r) => r === star).length
        return (
          <div key={star} className="d-flex align-items-center gap-2 small">
            <span className="rating-label">{star} ★</span>
            <ProgressBar now={(count / rates.length) * 100} variant="warning" className="flex-grow-1" />
            <span className="rating-count">{count}</span>
          </div>
        )
      })}
    </div>
  )
}

export default RatingSummary
