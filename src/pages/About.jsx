import './About.css'

export default function About() {
  return (
    <section className="about container container--prose">
      <h1>About</h1>

      <p>
        Placeholder bio paragraph. Introduce yourself, your background, and the kind of design
        problems you like to work on. Replace this with a couple of short paragraphs about your
        path into product design.
      </p>

      <p>
        Placeholder second paragraph — mention the industries or platforms you have the most
        experience with, and how you like to collaborate with product and engineering teams.
      </p>

      <h2>Skills</h2>
      <ul className="about__skills">
        <li>Placeholder skill — e.g. Product strategy</li>
        <li>Placeholder skill — e.g. User research</li>
        <li>Placeholder skill — e.g. Design systems</li>
        <li>Placeholder skill — e.g. Interaction design</li>
        <li>Placeholder skill — e.g. Prototyping</li>
      </ul>

      <h2>Contact</h2>
      <ul className="about__contact">
        <li>
          {/* Placeholder — replace with real email */}
          <a href="mailto:hello@placeholder.com">hello@placeholder.com</a>
        </li>
        <li>
          {/* Placeholder — replace with real LinkedIn URL */}
          <a href="https://www.linkedin.com/in/placeholder" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </li>
        <li>
          {/* Placeholder — replace with real path once cv.pdf is added to /public */}
          <a href="/cv.pdf" download>
            Download CV
          </a>
        </li>
      </ul>
    </section>
  )
}
