import { FaStar, FaRegStar } from 'react-icons/fa'

// 5 stelle, piene fino al voto
const Stars = ({ rate }) => (
  <span className="text-warning" aria-label={`Voto ${Math.round(rate * 10) / 10} su 5`}>
    {[1, 2, 3, 4, 5].map((n) => (n <= Math.round(rate) ? <FaStar key={n} /> : <FaRegStar key={n} />))}
  </span>
)

export default Stars
