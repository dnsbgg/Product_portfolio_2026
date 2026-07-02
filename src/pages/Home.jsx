import { caseStudies } from '../data/caseStudies'
import CaseStudyCard from '../components/CaseStudyCard'
import HeroVisual from '../components/HeroVisual'
import './Home.css'

export default function Home() {
  return (
    <>
      <section className="hero container">
        <h1 className="hero__name">Jane Doe</h1>
        <p className="hero__title">Product Designer</p>
        <p className="hero__intro">
          Placeholder intro line — a short sentence about the kind of design work you do and
          who you do it for.
        </p>
        <HeroVisual />
      </section>

      <section className="work container" aria-labelledby="work-heading">
        <h2 id="work-heading" className="visually-hidden">
          Case studies
        </h2>
        <ul className="work__grid">
          {caseStudies.map((caseStudy) => (
            <CaseStudyCard key={caseStudy.slug} caseStudy={caseStudy} />
          ))}
        </ul>
      </section>
    </>
  )
}
