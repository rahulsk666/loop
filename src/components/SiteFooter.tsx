import { LOOP_BE_GITHUB, LOOP_GITHUB, site } from '../content'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p>
          © {site.footer.year} {site.name}. {site.footer.license} License.
        </p>
        <div className="site-footer__links">
          <a href={LOOP_BE_GITHUB} target="_blank" rel="noreferrer">
            loop-be on GitHub
          </a>
          <a href={LOOP_GITHUB} target="_blank" rel="noreferrer">
            loop on GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}