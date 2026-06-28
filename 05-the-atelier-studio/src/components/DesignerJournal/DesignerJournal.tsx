import { JOURNAL_ARTICLES, JOURNAL_IMAGES } from '../../utils/constants';
import './DesignerJournal.scss';

export default function DesignerJournal() {
  return (
    <section id="journal" className="journal section">
      <div className="container">
        <div className="journal__header">
          <span className="section-label">06 — Designer Journal</span>
          <h2 className="journal__heading">
            Notes from the<br />
            <em>studio floor</em>.
          </h2>
        </div>

        <div className="journal__grid">
          {/* Featured article */}
          <article className="journal__article journal__article--featured">
            <div className="journal__article-image">
              <img
                src={JOURNAL_IMAGES[0]}
                alt={JOURNAL_ARTICLES[0].title}
                className="journal__article-img"
                loading="lazy"
              />
              <span className="journal__article-category">{JOURNAL_ARTICLES[0].category}</span>
            </div>
            <div className="journal__article-content">
              <time className="journal__article-date">{JOURNAL_ARTICLES[0].date}</time>
              <h3 className="journal__article-title">{JOURNAL_ARTICLES[0].title}</h3>
              <p className="journal__article-excerpt">{JOURNAL_ARTICLES[0].excerpt}</p>
              <a href="#" className="journal__article-link hover-target">
                Read Article
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
            </div>
          </article>

          {/* Other articles */}
          {JOURNAL_ARTICLES.slice(1).map((article, index) => (
            <article key={article.title} className="journal__article">
              <div className="journal__article-image">
                <img
                  src={JOURNAL_IMAGES[index + 1]}
                  alt={article.title}
                  className="journal__article-img"
                  loading="lazy"
                />
                <span className="journal__article-category">{article.category}</span>
              </div>
              <div className="journal__article-content">
                <time className="journal__article-date">{article.date}</time>
                <h3 className="journal__article-title">{article.title}</h3>
                <p className="journal__article-excerpt">{article.excerpt}</p>
                <a href="#" className="journal__article-link hover-target">
                  Read
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Magazine page turn indicator */}
        <div className="journal__page-indicator">
          <span className="journal__page-number">Page 01</span>
          <div className="journal__page-line" />
          <span className="journal__page-total">of 12</span>
        </div>
      </div>
    </section>
  );
}
