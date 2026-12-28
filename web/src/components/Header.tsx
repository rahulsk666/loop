import { LOOP_BE_GITHUB, LOOP_GITHUB, site } from '../content'

export function Header() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a className="wordmark" href="#top">
          {site.name}
        </a>
        <nav className="site-nav" aria-label="Main">
          <a href="#features">Features</a>
          <span className="nav-github">
            <a href={LOOP_BE_GITHUB} target="_blank" rel="noreferrer">
              API repo
            </a>
            <span className="nav-github__sep" aria-hidden="true">
              ·
            </span>
            <a href={LOOP_GITHUB} target="_blank" rel="noreferrer">
              Frontend repo
            </a>
          </span>
        </nav>
      </div>
    </header>
  )
}