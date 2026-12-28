import { site } from '../content'

export function FeatureGrid() {
  return (
    <section className="section" id="features" aria-labelledby="features-heading">
      <div className="container">
        <h2 id="features-heading">Features</h2>
        <div className="feature-grid">
          {site.features.map((feature) => (
            <article key={feature.title} className="feature-card">
              <h3>{feature.title}</h3>
              <p>{feature.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}