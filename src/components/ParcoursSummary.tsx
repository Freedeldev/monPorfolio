import { FaIcon } from './FaIcon'
import { portfolio } from '../data/portfolio'

export function ParcoursSummary() {
  return (
    <aside className="parcours-summary">
      <div className="parcours-summary-top">
        <FaIcon name="graduation" />
        <h3>Profil</h3>
      </div>
      <dl className="parcours-summary-list">
        {portfolio.profile.map((row) => (
          <div key={row.label}>
            <dt>{row.label}</dt>
            <dd>{row.value}</dd>
          </div>
        ))}
      </dl>
      <a className="text-link parcours-summary-link" href="#contact">
        Me contacter
        <FaIcon name="arrow-right" />
      </a>
    </aside>
  )
}
