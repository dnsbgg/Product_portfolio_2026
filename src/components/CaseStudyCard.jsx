import { Link } from 'react-router-dom'
import './CaseStudyCard.css'

export default function CaseStudyCard({ caseStudy }) {
  const { slug, title, subtitle, coverImage, accentColor } = caseStudy

  return (
    <li className="case-study-card" data-accent={accentColor}>
      <Link to={`/work/${slug}`} className="case-study-card__link">
        <img
          className="case-study-card__image"
          src={coverImage}
          alt={`Cover image for ${title}`}
        />
        <h3 className="case-study-card__title">{title}</h3>
        <p className="case-study-card__subtitle">{subtitle}</p>
      </Link>
    </li>
  )
}
