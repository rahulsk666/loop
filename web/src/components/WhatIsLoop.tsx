import { site } from '../content'

export function WhatIsLoop() {
  return (
    <section className="section section--surface what-loop" aria-labelledby="what-loop-heading">
      <div className="container">
        <h2 id="what-loop-heading">What Loop does</h2>
        {site.whatLoopDoes.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  )
}