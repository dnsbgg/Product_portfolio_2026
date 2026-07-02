import { useParams, Navigate, Link } from 'react-router-dom'
import { getCaseStudyBySlug } from '../data/caseStudies'
import { blockComponents } from '../components/blocks'
import './CaseStudy.css'

export default function CaseStudy() {
  const { slug } = useParams()
  const caseStudy = getCaseStudyBySlug(slug)

  if (!caseStudy) {
    return <Navigate to="/404" replace />
  }

  const { title, subtitle, accentColor, coverImage, meta, sections } = caseStudy

  return (
    <article className="case-study" data-accent={accentColor}>
      <header className="case-study__header container container--prose">
        <p className="case-study__back">
          <Link to="/">&larr; Back to work</Link>
        </p>
        <h1>{title}</h1>
        <p className="case-study__subtitle">{subtitle}</p>

        <dl className="case-study__meta">
          <div>
            <dt>Role</dt>
            <dd>{meta.role}</dd>
          </div>
          <div>
            <dt>Timeline</dt>
            <dd>{meta.timeline}</dd>
          </div>
          <div>
            <dt>Team</dt>
            <dd>{meta.team}</dd>
          </div>
          <div>
            <dt>Tools</dt>
            <dd>{meta.tools}</dd>
          </div>
        </dl>
      </header>

      <img className="case-study__cover container" src={coverImage} alt={`Cover image for ${title}`} />

      <div className="case-study__body container container--prose">
        {sections.map((section, index) => {
          const BlockComponent = blockComponents[section.type]

          if (!BlockComponent) {
            return null
          }

          return <BlockComponent key={index} {...section} />
        })}
      </div>
    </article>
  )
}
