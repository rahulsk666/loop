import { LOOP_BE_GITHUB, site } from '../content'

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="container">
        <h1 id="hero-heading">{site.tagline}</h1>
        <p className="hero__lead">{site.description}</p>
        <p className="hero__sub">{site.heroSubtext}</p>
        <div className="hero__actions">
          <a className="btn btn--primary" href={LOOP_BE_GITHUB} target="_blank" rel="noreferrer">
            {site.cta.primaryLabel}
          </a>
          <a className="btn btn--secondary" href="#features">
            {site.cta.secondaryLabel}
          </a>
        </div>
      </div>
    </section>
  )
}