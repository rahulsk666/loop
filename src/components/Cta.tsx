import { LOOP_BE_GITHUB, site } from '../content'

export function Cta() {
  return (
    <section className="section section--surface cta-block" aria-labelledby="cta-heading">
      <div className="container">
        <h2 id="cta-heading">Get started</h2>
        <a className="btn btn--primary" href={LOOP_BE_GITHUB} target="_blank" rel="noreferrer">
          {site.cta.primaryLabel}
        </a>
        <p className="cta-block__note">{site.cta.footnote}</p>
      </div>
    </section>
  )
}