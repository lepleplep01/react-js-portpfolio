import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiArrowUpRight } from 'react-icons/hi2';
import { PortfolioList, PortfolioCategories } from '../data/DataPortfolio';
import '../styles/Portfolio.css';

function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleProjects =
    activeFilter === 'all'
      ? PortfolioList
      : PortfolioList.filter((item) => item.filterGroup === activeFilter);

  return (
    <section id="projects" className="section-block projects-section">
      <div className="container">
        <div className="projects-top-bar">
          <div className="section-head projects-head-inline">
            <div className="section-index">
              <span className="section-index-dot" />
              <span>03 / Selected Work</span>
            </div>
            <div className="section-title-group">
              <h2 className="section-title">Selected storefronts, web &amp; field projects.</h2>
              <p className="section-subtitle">
                Production Shopify storefronts at Boleh Dicoba Digital, mining safety telemetry
                deployments (DMS/ADAS &amp; GPS) at PT Sapta Indra Sejati, and web engineering works.
              </p>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="projects-filter-tabs" role="tablist" aria-label="Filter projects">
            {PortfolioCategories.map((cat) => {
              const active = activeFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(cat.id)}
                  className={`proj-filter-btn ${active ? 'is-active' : ''}`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      className="proj-filter-bg"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    />
                  )}
                  <span className="proj-filter-txt">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Modern Asymmetrical Gallery Grid */}
        <motion.div layout className="work-bento-grid">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className={`work-card span-${project.featuredSpan || 'normal'}`}
              >
                {/* Visual Canvas */}
                <Link
                  to={`/portfolio/${project.id}`}
                  className={`work-card-visual ${project.secondaryImage ? 'is-dual-visual' : ''}`}
                  aria-label={`Open ${project.title} details`}
                >
                  {project.secondaryImage ? (
                    <div className="work-dual-media">
                      <div className="work-dual-pane">
                        <img
                          src={project.Image}
                          alt={`${project.title} — Hauling Unit (HT)`}
                          loading="lazy"
                          className="work-card-img is-ht-photo"
                        />
                        <span className="dual-unit-tag">HT Hauling Unit</span>
                      </div>
                      <div className="work-dual-pane">
                        <img
                          src={project.secondaryImage}
                          alt={`${project.title} — Heavy Dump Unit (HD)`}
                          loading="lazy"
                          className="work-card-img is-hd-photo"
                        />
                        <span className="dual-unit-tag">HD Mining Unit</span>
                      </div>
                    </div>
                  ) : (
                    <img
                      src={project.Image}
                      alt={project.title}
                      loading="lazy"
                      className="work-card-img"
                    />
                  )}

                  <div className="work-card-overlay">
                    <div className="work-overlay-top">
                      <span className="work-index-pill">{project.number}</span>
                      <span className="work-year-pill">{project.year}</span>
                    </div>

                    <div className="work-overlay-cta">
                      <span>View Case Study</span>
                      <span className="work-cta-circle">
                        <HiArrowUpRight size={16} />
                      </span>
                    </div>
                  </div>
                </Link>

                {/* Clean Editorial Footer Below Image */}
                <div className="work-card-body">
                  <div className="work-card-header">
                    <div>
                      <span className="work-category mono-label">{project.category}</span>
                      <h3 className="work-title">
                        <Link to={`/portfolio/${project.id}`}>{project.title}</Link>
                      </h3>
                    </div>

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="work-live-pill"
                        title={`Visit ${project.domainLabel}`}
                      >
                        <span>{project.domainLabel}</span>
                        <HiArrowUpRight size={14} />
                      </a>
                    ) : (
                      <Link to={`/portfolio/${project.id}`} className="work-live-pill">
                        <span>Details</span>
                        <HiArrowUpRight size={14} />
                      </Link>
                    )}
                  </div>

                  <p className="work-summary">{project.summary}</p>

                  <ul className="work-tags" aria-label="Tech stack">
                    {project.technologies.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

export default Portfolio;
